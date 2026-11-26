import {parseCookie, serializeCookie} from '../../auth/cookie';
import {and, eq} from 'drizzle-orm';
import {Router} from 'express';
import {z} from 'zod';
import {requireAuth} from '../../auth/middleware';
import {verifyPassword} from '../../auth/password';
import {SESSION_COOKIE_NAME, createSession, revokeSession} from '../../auth/session';
import {db} from '../../db/client';
import {auditLog, tenants, users} from '../../db/schema';
import {env} from '../../env';
import {HttpError, asyncHandler} from '../../lib/http';
import {rateLimit} from '../../lib/security';

export const authRouter = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
  tenantSlug: z.string().min(1).optional(),
});

// Hash fixo usado apenas para equalizar o tempo de resposta quando não existe
// usuário ativo, evitando enumeração de contas por timing.
const DUMMY_PASSWORD_HASH =
  'scrypt:cc00b23d8cb72cb06c5a9dc15af18aa0:01c0c69a32382e417ae8dd65ece5940a85bc1c257092cf91bf16c4d5ed19dac3ad8e62d0063453918a624f926d3c05c0624419c849b1ae3bc451ba6041c4d4cb';

authRouter.post(
  '/login',
  rateLimit({windowMs: 60_000, max: 10, message: 'Muitas tentativas de login. Aguarde 1 minuto e tente novamente.'}),
  asyncHandler(async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new HttpError(400, 'VALIDATION_ERROR', 'Dados de login inválidos.', parsed.error.flatten());
    }

    const email = parsed.data.email.trim().toLowerCase();

    const rows = await db
      .select({user: users, tenant: tenants})
      .from(users)
      .innerJoin(tenants, eq(users.tenantId, tenants.id))
      .where(
        parsed.data.tenantSlug
          ? and(eq(users.email, email), eq(tenants.slug, parsed.data.tenantSlug))
          : eq(users.email, email),
      )
      .limit(10);

    // Valida a credencial ANTES de revelar qualquer informação sobre o(s)
    // tenant(s). Só após a senha correta é que o multi-tenant é exposto (409).
    const valid: Array<{user: typeof users.$inferSelect; tenant: typeof tenants.$inferSelect}> = [];
    let verifiedAny = false;
    for (const row of rows) {
      if (!row.user.isActive) {
        continue;
      }
      verifiedAny = true;
      const ok = await verifyPassword(parsed.data.password, row.user.passwordHash);
      if (ok) {
        valid.push(row);
      }
    }

    if (valid.length === 0) {
      // Sem usuário ativo: consome tempo equivalente ao scrypt antes de negar.
      if (!verifiedAny) {
        await verifyPassword(parsed.data.password, DUMMY_PASSWORD_HASH);
      }
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'E-mail ou senha inválidos.');
    }

    if (valid.length > 1) {
      throw new HttpError(
        409,
        'MULTIPLE_TENANTS',
        'E-mail vinculado a múltiplas organizações. Informe o identificador da empresa.',
      );
    }

    const match = valid[0];

    const {rawToken, expiresAt} = await createSession({
      tenantId: match.tenant.id,
      userId: match.user.id,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
    });

    await db.update(users).set({lastLoginAt: new Date()}).where(eq(users.id, match.user.id));

    await db.insert(auditLog).values({
      tenantId: match.tenant.id,
      actorUserId: match.user.id,
      action: 'auth.login',
      entityType: 'user',
      entityId: match.user.id,
      ip: req.ip,
    });

    res.setHeader(
      'Set-Cookie',
      serializeCookie(SESSION_COOKIE_NAME, rawToken, {
        httpOnly: true,
        secure: env.COOKIE_SECURE,
        sameSite: 'lax',
        path: '/',
        expires: expiresAt,
      }),
    );

    res.json({
      user: {
        id: match.user.id,
        name: match.user.name,
        email: match.user.email,
        role: match.user.role,
      },
      tenant: {
        id: match.tenant.id,
        name: match.tenant.name,
        slug: match.tenant.slug,
        timezone: match.tenant.timezone,
        status: match.tenant.status,
      },
    });
  }),
);

authRouter.post(
  '/logout',
  asyncHandler(async (req, res) => {
    const cookies = parseCookie(req.headers.cookie ?? '');
    const rawToken = cookies[SESSION_COOKIE_NAME];
    if (rawToken) {
      await revokeSession(rawToken);
    }

    res.setHeader(
      'Set-Cookie',
      serializeCookie(SESSION_COOKIE_NAME, '', {
        httpOnly: true,
        secure: env.COOKIE_SECURE,
        sameSite: 'lax',
        path: '/',
        maxAge: 0,
      }),
    );

    res.json({ok: true});
  }),
);

authRouter.get('/me', requireAuth, (req, res) => {
  res.json({
    user: req.auth!.user,
    tenant: req.auth!.tenant,
    plan: req.auth!.plan,
  });
});
