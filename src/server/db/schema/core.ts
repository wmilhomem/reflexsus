import {
boolean,
index,
jsonb,
pgEnum,
pgTable,
text,
timestamp,
uniqueIndex,
uuid,
} from 'drizzle-orm/pg-core';

export const tenantStatusEnum = pgEnum('tenant_status', [
'trialing',
'active',
'past_due',
'suspended',
'cancelled',
]);

export const userRoleEnum = pgEnum('user_role', [
'owner',
'admin',
'manager',
'agent',
'professional',
'receptionist',
]);

export const tenants = pgTable(
'tenants',
{
id: uuid('id').defaultRandom().primaryKey(),
name: text('name').notNull(),
slug: text('slug').notNull(),
timezone: text('timezone').notNull().default('America/Sao_Paulo'),
status: tenantStatusEnum('status').notNull().default('trialing'),
settings: jsonb('settings').$type<Record<string, unknown>>().notNull().default({}),
createdAt: timestamp('created_at', {withTimezone: true}).notNull().defaultNow(),
updatedAt: timestamp('updated_at', {withTimezone: true}).notNull().defaultNow(),
},
(t) => [uniqueIndex('tenants_slug_uidx').on(t.slug)],
);

export const users = pgTable(
'users',
{
id: uuid('id').defaultRandom().primaryKey(),
tenantId: uuid('tenant_id')
.notNull()
.references(() => tenants.id, {onDelete: 'cascade'}),
name: text('name').notNull(),
email: text('email').notNull(),
passwordHash: text('password_hash').notNull(),
role: userRoleEnum('role').notNull().default('agent'),
isActive: boolean('is_active').notNull().default(true),
lastLoginAt: timestamp('last_login_at', {withTimezone: true}),
createdAt: timestamp('created_at', {withTimezone: true}).notNull().defaultNow(),
updatedAt: timestamp('updated_at', {withTimezone: true}).notNull().defaultNow(),
},
(t) => [
uniqueIndex('users_tenant_email_uidx').on(t.tenantId, t.email),
index('users_tenant_idx').on(t.tenantId),
],
);

export const sessions = pgTable(
'sessions',
{
id: uuid('id').defaultRandom().primaryKey(),
tenantId: uuid('tenant_id')
.notNull()
.references(() => tenants.id, {onDelete: 'cascade'}),
userId: uuid('user_id')
.notNull()
.references(() => users.id, {onDelete: 'cascade'}),
tokenHash: text('token_hash').notNull(),
ip: text('ip'),
userAgent: text('user_agent'),
expiresAt: timestamp('expires_at', {withTimezone: true}).notNull(),
createdAt: timestamp('created_at', {withTimezone: true}).notNull().defaultNow(),
},
(t) => [
uniqueIndex('sessions_token_hash_uidx').on(t.tokenHash),
index('sessions_user_idx').on(t.userId),
index('sessions_expires_idx').on(t.expiresAt),
],
);

export const tenantApiKeys = pgTable(
'tenant_api_keys',
{
id: uuid('id').defaultRandom().primaryKey(),
tenantId: uuid('tenant_id')
.notNull()
.references(() => tenants.id, {onDelete: 'cascade'}),
name: text('name').notNull(),
keyPrefix: text('key_prefix').notNull(),
keyHash: text('key_hash').notNull(),
scopes: jsonb('scopes').$type<string[]>().notNull().default([]),
isActive: boolean('is_active').notNull().default(true),
lastUsedAt: timestamp('last_used_at', {withTimezone: true}),
expiresAt: timestamp('expires_at', {withTimezone: true}),
createdAt: timestamp('created_at', {withTimezone: true}).notNull().defaultNow(),
},
(t) => [
uniqueIndex('tenant_api_keys_hash_uidx').on(t.keyHash),
index('tenant_api_keys_tenant_idx').on(t.tenantId),
],
);

export const auditLog = pgTable(
'audit_log',
{
id: uuid('id').defaultRandom().primaryKey(),
tenantId: uuid('tenant_id')
.notNull()
.references(() => tenants.id, {onDelete: 'cascade'}),
actorUserId: uuid('actor_user_id').references(() => users.id, {onDelete: 'set null'}),
action: text('action').notNull(),
entityType: text('entity_type').notNull(),
entityId: text('entity_id'),
metadata: jsonb('metadata').$type<Record<string, unknown>>().notNull().default({}),
ip: text('ip'),
createdAt: timestamp('created_at', {withTimezone: true}).notNull().defaultNow(),
},
(t) => [index('audit_log_tenant_created_idx').on(t.tenantId, t.createdAt)],
);
