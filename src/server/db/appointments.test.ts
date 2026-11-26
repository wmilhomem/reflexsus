import {eq} from 'drizzle-orm';
import {afterAll, beforeAll, describe, expect, it} from 'vitest';
import {db} from '../db/client';
import {appointments, calendars, contacts, tenants} from '../db/schema';

const hasDb = Boolean(process.env.TEST_DATABASE_URL);

// Exige TEST_DATABASE_URL para um banco migrado (drizzle + btree_gist +
// appointments_no_overlap, aplicado por src/server/db/migrate.ts).
describe.skipIf(!hasDb)('appointments no_overlap (integração)', () => {
  let tenantId = '';
  let calendarId = '';
  let contactId = '';

  beforeAll(async () => {
    const [tenant] = await db
      .insert(tenants)
      .values({name: 'Teste Agenda', slug: `ag-${Date.now()}`})
      .returning();
    tenantId = tenant.id;

    const [contact] = await db
      .insert(contacts)
      .values({
        tenantId,
        fullName: 'Cliente Teste',
        phoneE164: `+5511${Date.now()}`,
      })
      .returning();
    contactId = contact.id;

    const [calendar] = await db
      .insert(calendars)
      .values({tenantId, name: 'Agenda Teste'})
      .returning();
    calendarId = calendar.id;
  });

  afterAll(async () => {
    if (tenantId) {
      await db.delete(tenants).where(eq(tenants.id, tenantId));
    }
  });

  it('bloqueia sobreposição ativa e permite sobreposição cancelada', async () => {
    const base = {
      tenantId,
      calendarId,
      contactId,
    };

    await db.insert(appointments).values({
      ...base,
      startsAt: new Date('2030-01-01T10:00:00Z'),
      endsAt: new Date('2030-01-01T11:00:00Z'),
      status: 'confirmed',
    });

    await expect(
      db.insert(appointments).values({
        ...base,
        startsAt: new Date('2030-01-01T10:30:00Z'),
        endsAt: new Date('2030-01-01T11:30:00Z'),
        status: 'confirmed',
      }),
    ).rejects.toThrow();

    await expect(
      db.insert(appointments).values({
        ...base,
        startsAt: new Date('2030-01-01T10:30:00Z'),
        endsAt: new Date('2030-01-01T11:30:00Z'),
        status: 'cancelled',
      }),
    ).resolves.toBeDefined();
  });

  it('rejeita appointment com ends_at <= starts_at (CHECK)', async () => {
    await expect(
      db.insert(appointments).values({
        tenantId,
        calendarId,
        contactId,
        startsAt: new Date('2030-02-01T11:00:00Z'),
        endsAt: new Date('2030-02-01T11:00:00Z'),
        status: 'confirmed',
      }),
    ).rejects.toThrow();
  });
});