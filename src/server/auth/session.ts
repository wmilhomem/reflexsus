import {createHmac, randomBytes} from 'node:crypto';
import {and, eq, gt, lte} from 'drizzle-orm';
import {db} from '../db/client';
import {plans, sessions, subscriptions, tenants, users} from '../db/schema';
import {env} from '../env';

export const SESSION_COOKIE_NAME = 'rx_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 14; // 14 dias deslizante

export function hashSessionToken(rawToken: string): string {
  return createHmac('sha256', env.SESSION_SECRET).update(rawToken).digest('hex');
}

export async function createSession(params: {
  tenantId: string;
  userId: string;
  ip?: string;
  userAgent?: string;
}) {
  const rawToken = randomBytes(32).toString('hex');
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await db.insert(sessions).values({
    tenantId: params.tenantId,
    userId: params.userId,
    tokenHash,
    ip: params.ip ?? null,
    userAgent: params.userAgent ?? null,
    expiresAt,
  });

  return {rawToken, expiresAt};
}

export async function validateSession(rawToken: string) {
  const tokenHash = hashSessionToken(rawToken);
  const now = new Date();

  const rows = await db
    .select({
      session: sessions,
      user: users,
      tenant: tenants,
      subscription: subscriptions,
      plan: plans,
    })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .innerJoin(tenants, eq(sessions.tenantId, tenants.id))
    .leftJoin(subscriptions, eq(subscriptions.tenantId, tenants.id))
    .leftJoin(plans, eq(subscriptions.planId, plans.id))
    .where(and(eq(sessions.tokenHash, tokenHash), gt(sessions.expiresAt, now)))
    .limit(1);

  const row = rows[0];
  if (!row || !row.user.isActive) {
    return null;
  }

  // Renovação deslizante se restar menos da metade do TTL
  if (row.session.expiresAt.getTime() - now.getTime() < SESSION_TTL_MS / 2) {
    const nextExpiry = new Date(Date.now() + SESSION_TTL_MS);
    await db.update(sessions).set({expiresAt: nextExpiry}).where(eq(sessions.id, row.session.id));
  }

  return row;
}

export async function revokeSession(rawToken: string) {
  const tokenHash = hashSessionToken(rawToken);
  await db.delete(sessions).where(eq(sessions.tokenHash, tokenHash));
}

/**
 * Remove sessões expiradas. Chamado periodicamente pelo processo (ver index.ts)
 * e idempotente. Retorna a quantidade de registros removidos.
 */
export async function deleteExpiredSessions(): Promise<number> {
  const removed = await db
    .delete(sessions)
    .where(lte(sessions.expiresAt, new Date()))
    .returning({id: sessions.id});
  return removed.length;
}
