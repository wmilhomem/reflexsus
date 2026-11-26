import {eq} from 'drizzle-orm';
import {afterAll, beforeAll, describe, expect, it} from 'vitest';
import {db} from '../db/client';
import {sessions, tenants, users} from '../db/schema';
import {hashPassword} from './password';
import {createSession, hashSessionToken, revokeSession, validateSession} from './session';

const hasDb = Boolean(process.env.TEST_DATABASE_URL);

describe('hashSessionToken', () => {
  it('é determinístico e usa HMAC (64 hex)', () => {
    const a = hashSessionToken('token-xyz');
    const b = hashSessionToken('token-xyz');
    expect(a).toBe(b);
    expect(a).toHaveLength(64);
    expect(a).toMatch(/^[0-9a-f]+$/);
  });
});

// Testes de integração: exigem TEST_DATABASE_URL apontando para um banco de
// teste já migrado (com drizzle + btree_gist + appointments_no_overlap).
describe.skipIf(!hasDb)('sessão (integração)', () => {
  let tenantId = '';
  let userId = '';

  beforeAll(async () => {
    const [tenant] = await db
      .insert(tenants)
      .values({name: 'Teste Sessão', slug: `sess-${Date.now()}`})
      .returning();
    tenantId = tenant.id;
    const [user] = await db
      .insert(users)
      .values({
        tenantId,
        name: 'Usuário Teste',
        email: `sess-${Date.now()}@test.dev`,
        passwordHash: await hashPassword('SenhaForte!123'),
        role: 'owner',
      })
      .returning();
    userId = user.id;
  });

  afterAll(async () => {
    if (tenantId) {
      await db.delete(tenants).where(eq(tenants.id, tenantId));
    }
  });

  it('cria, valida, expira e revoga uma sessão', async () => {
    const {rawToken} = await createSession({tenantId, userId, ip: '127.0.0.1'});

    const found = await validateSession(rawToken);
    expect(found?.user.id).toBe(userId);
    expect(found?.tenant.id).toBe(tenantId);

    await db
      .update(sessions)
      .set({expiresAt: new Date(Date.now() - 1000)})
      .where(eq(sessions.tokenHash, hashSessionToken(rawToken)));
    await expect(validateSession(rawToken)).resolves.toBeNull();

    const second = await createSession({tenantId, userId});
    await revokeSession(second.rawToken);
    await expect(validateSession(second.rawToken)).resolves.toBeNull();
  });
});