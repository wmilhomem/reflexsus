import {
  index,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';
import {tenants} from './core';

export const channelTypeEnum = pgEnum('channel_type', [
  'whatsapp_evolution',
  'whatsapp_cloud',
  'instagram',
  'telegram',
  'tiktok',
  'facebook',
  'viber',
  'linkedin',
  'email_smtp',
  'sms',
  'web_push',
  'live_chat',
]);

export const channelStatusEnum = pgEnum('channel_status', [
  'disconnected',
  'connecting',
  'connected',
  'error',
]);

export const channelConnections = pgTable(
  'channel_connections',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    tenantId: uuid('tenant_id')
      .notNull()
      .references(() => tenants.id, {onDelete: 'cascade'}),
    type: channelTypeEnum('type').notNull(),
    name: text('name').notNull(),
    externalIdentifier: text('external_identifier'), // ex.: nome da instância Evolution ou botId Typebot
    status: channelStatusEnum('status').notNull().default('disconnected'),
    config: jsonb('config').$type<Record<string, unknown>>().notNull().default({}),
    createdAt: timestamp('created_at', {withTimezone: true}).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', {withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [
    index('channel_connections_tenant_type_idx').on(t.tenantId, t.type),
    index('channel_connections_external_idx').on(t.externalIdentifier),
  ],
);
