import {randomBytes} from 'node:crypto';
import {eq} from 'drizzle-orm';
import {hashPassword} from './auth/password';
import {db, sql} from './db/client';
import {
  availabilityRules,
  calendars,
  plans,
  services,
  subscriptions,
  tenants,
  users,
} from './db/schema';
import {env} from './env';

function resolveOwnerPassword(): string {
  if (env.SEED_OWNER_PASSWORD) {
    return env.SEED_OWNER_PASSWORD;
  }

  if (env.NODE_ENV === 'production') {
    throw new Error(
      'SEED_OWNER_PASSWORD é obrigatória em produção. Defina-a no ambiente antes de executar o seed.',
    );
  }

  const generated = randomBytes(18).toString('base64url');
  console.warn(
    `⚠️  SEED_OWNER_PASSWORD não definida. Senha temporária gerada (apenas dev): ${generated}`,
  );
  return generated;
}

async function seed() {
  console.log('🌱 Iniciando seed da plataforma Reflexsus...');

  // 1. Planos base (prontos para vincular aos Price IDs do Stripe)
  // Preços alinhados com a fonte comercial pública em src/config/site.ts.
  const defaultPlans = [
    {
      code: 'essencial',
      name: 'Essencial',
      priceMonthlyCents: 29700,
      priceYearlyCents: 297000,
      features: {
        modules: ['calendar', 'crm', 'whatsapp_bot'],
        maxUsers: 3,
        maxCalendars: 2,
        maxContacts: 2000,
        monthlyEmails: 5000,
        monthlySms: 0,
        whatsappCalls: false,
      },
    },
    {
      code: 'profissional',
      name: 'Profissional',
      priceMonthlyCents: 49700,
      priceYearlyCents: 497000,
      features: {
        modules: ['calendar', 'crm', 'omnichannel', 'campaigns', 'automation', 'whatsapp_bot'],
        maxUsers: 10,
        maxCalendars: 10,
        maxContacts: 15000,
        monthlyEmails: 30000,
        monthlySms: 500,
        whatsappCalls: false,
      },
    },
    {
      code: 'premium',
      name: 'Premium',
      priceMonthlyCents: 79700,
      priceYearlyCents: 797000,
      features: {
        modules: [
          'calendar',
          'crm',
          'omnichannel',
          'campaigns',
          'automation',
          'landing_pages',
          'ai',
          'mcp',
          'api',
          'whatsapp_bot',
        ],
        maxUsers: 50,
        maxCalendars: 50,
        maxContacts: 100000,
        monthlyEmails: 150000,
        monthlySms: 3000,
        whatsappCalls: true,
      },
    },
  ];

  for (const p of defaultPlans) {
    await db.insert(plans).values(p).onConflictDoNothing({target: plans.code});
  }

  const [premiumPlan] = await db.select().from(plans).where(eq(plans.code, 'premium')).limit(1);

  // 2. Tenant inicial
  const slug = env.SEED_TENANT_SLUG ?? 'reflexsus';
  const tenantName = env.SEED_TENANT_NAME ?? 'Reflexsus Matriz';

  await db
    .insert(tenants)
    .values({
      name: tenantName,
      slug,
      timezone: 'America/Sao_Paulo',
      status: 'active',
    })
    .onConflictDoNothing({target: tenants.slug});

  const [tenant] = await db.select().from(tenants).where(eq(tenants.slug, slug)).limit(1);

  if (tenant && premiumPlan) {
    await db
      .insert(subscriptions)
      .values({
        tenantId: tenant.id,
        planId: premiumPlan.id,
        status: 'active',
      })
      .onConflictDoNothing({target: subscriptions.tenantId});
  }

  // 3. Usuário Owner
  const ownerEmail = (env.SEED_OWNER_EMAIL ?? 'wmilhomem@reflexsus.com').toLowerCase();
  const ownerPassword = resolveOwnerPassword();
  const passwordHash = await hashPassword(ownerPassword);

  await db
    .insert(users)
    .values({
      tenantId: tenant.id,
      name: 'Wendell Milhomem',
      email: ownerEmail,
      passwordHash,
      role: 'owner',
      isActive: true,
    })
    .onConflictDoNothing();

  const [owner] = await db.select().from(users).where(eq(users.email, ownerEmail)).limit(1);

  // 4. Calendário padrão + Serviço + Horário comercial (Seg–Sex 08:00–18:00)
  const existingCals = await db
    .select()
    .from(calendars)
    .where(eq(calendars.tenantId, tenant.id))
    .limit(1);

  if (existingCals.length === 0) {
    const [cal] = await db
      .insert(calendars)
      .values({
        tenantId: tenant.id,
        ownerUserId: owner?.id ?? null,
        name: 'Agenda Principal',
        color: '#2563eb',
        timezone: 'America/Sao_Paulo',
      })
      .returning();

    await db.insert(services).values({
      tenantId: tenant.id,
      name: 'Consulta / Atendimento Padrão',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 0,
    });

    for (const weekday of [1, 2, 3, 4, 5]) {
      await db.insert(availabilityRules).values({
        tenantId: tenant.id,
        calendarId: cal.id,
        weekday,
        startTime: '08:00:00',
        endTime: '18:00:00',
      });
    }
  }

  console.log(`✅ Seed concluído! Tenant: ${slug} | Owner: ${ownerEmail}`);
}

seed()
  .catch((err) => {
    console.error('❌ Erro no seed:', err);
    process.exitCode = 1;
  })
  .finally(() => sql.end());
