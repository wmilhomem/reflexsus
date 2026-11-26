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

export const authRouter = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
  tenantSlug: z.string().min(1).optional(),
});

authRouter.post(
  '/login',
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
      .limit(2);

    if (rows.length > 1) {
      throw new HttpError(
        409,
        'MULTIPLE_TENANTS',
        'E-mail vinculado a múltiplas organizações. Informe o identificador da empresa.',
      );
    }

    const match = rows[0];
    if (!match || !match.user.isActive) {
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'E-mail ou senha inválidos.');
    }

    const valid = await verifyPassword(parsed.data.password, match.user.passwordHash);
    if (!valid) {
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'E-mail ou senha inválidos.');
    }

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
