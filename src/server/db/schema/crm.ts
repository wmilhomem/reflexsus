import {
  boolean,
  index,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';
import {tenants, users} from './core';

export interface SocialHandles {
  whatsapp?: string;
  instagram?: string;
  telegram?: string;
  facebook?: string;
  tiktok?: string;
  viber?: string;
  linkedin?: string;
}

export const contacts = pgTable(
  'contacts',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    tenantId: uuid('tenant_id')
      .notNull()
      .references(() => tenants.id, {onDelete: 'cascade'}),
    ownerUserId: uuid('owner_user_id').references(() => users.id, {onDelete: 'set null'}),
    fullName: text('full_name').notNull(),
    email: text('email'),
    phoneE164: text('phone_e164'), // ex.: +5562999999999
    socialHandles: jsonb('social_handles').$type<SocialHandles>().notNull().default({}),
    tags: jsonb('tags').$type<string[]>().notNull().default([]),
    customFields: jsonb('custom_fields').$type<Record<string, unknown>>().notNull().default({}),
    optInEmail: boolean('opt_in_email').notNull().default(true),
    optInSms: boolean('opt_in_sms').notNull().default(true),
    optInWhatsapp: boolean('opt_in_whatsapp').notNull().default(true),
    optInPush: boolean('opt_in_push').notNull().default(false),
    createdAt: timestamp('created_at', {withTimezone: true}).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', {withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [
    index('contacts_tenant_idx').on(t.tenantId),
    uniqueIndex('contacts_tenant_id_uidx').on(t.tenantId, t.id),
    uniqueIndex('contacts_tenant_phone_uidx').on(t.tenantId, t.phoneE164),
    index('contacts_tenant_email_idx').on(t.tenantId, t.email),
  ],
);
