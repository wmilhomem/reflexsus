import {
  boolean,
  date,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  time,
  timestamp,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';
import {tenants, users} from './core';
import {contacts} from './crm';

export const appointmentStatusEnum = pgEnum('appointment_status', [
  'pending',
  'confirmed',
  'completed',
  'cancelled',
  'no_show',
]);

export const appointmentSourceEnum = pgEnum('appointment_source', [
  'manual',
  'bot',
  'public',
  'api',
]);

export const calendars = pgTable(
  'calendars',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    tenantId: uuid('tenant_id')
      .notNull()
      .references(() => tenants.id, {onDelete: 'cascade'}),
    ownerUserId: uuid('owner_user_id').references(() => users.id, {onDelete: 'set null'}),
    name: text('name').notNull(),
    color: text('color').notNull().default('#2563eb'),
    timezone: text('timezone').notNull().default('America/Sao_Paulo'),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at', {withTimezone: true}).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', {withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [index('calendars_tenant_idx').on(t.tenantId)],
);

export const services = pgTable(
  'services',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    tenantId: uuid('tenant_id')
      .notNull()
      .references(() => tenants.id, {onDelete: 'cascade'}),
    name: text('name').notNull(),
    description: text('description'),
    durationMinutes: integer('duration_minutes').notNull().default(30),
    bufferBeforeMinutes: integer('buffer_before_minutes').notNull().default(0),
    bufferAfterMinutes: integer('buffer_after_minutes').notNull().default(0),
    priceCents: integer('price_cents').notNull().default(0),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at', {withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [index('services_tenant_idx').on(t.tenantId)],
);

export const availabilityRules = pgTable(
  'availability_rules',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    tenantId: uuid('tenant_id')
      .notNull()
      .references(() => tenants.id, {onDelete: 'cascade'}),
    calendarId: uuid('calendar_id')
      .notNull()
      .references(() => calendars.id, {onDelete: 'cascade'}),
    weekday: integer('weekday').notNull(), // 0 = Domingo .. 6 = Sábado
    startTime: time('start_time').notNull(),
    endTime: time('end_time').notNull(),
    isActive: boolean('is_active').notNull().default(true),
  },
  (t) => [index('availability_rules_calendar_idx').on(t.tenantId, t.calendarId, t.weekday)],
);

export const availabilityExceptions = pgTable(
  'availability_exceptions',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    tenantId: uuid('tenant_id')
      .notNull()
      .references(() => tenants.id, {onDelete: 'cascade'}),
    calendarId: uuid('calendar_id')
      .notNull()
      .references(() => calendars.id, {onDelete: 'cascade'}),
    exceptionDate: date('exception_date').notNull(),
    isClosed: boolean('is_closed').notNull().default(true),
    startTime: time('start_time'),
    endTime: time('end_time'),
    reason: text('reason'),
  },
  (t) => [index('availability_exceptions_cal_date_idx').on(t.tenantId, t.calendarId, t.exceptionDate)],
);

export const appointments = pgTable(
  'appointments',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    tenantId: uuid('tenant_id')
      .notNull()
      .references(() => tenants.id, {onDelete: 'cascade'}),
    calendarId: uuid('calendar_id')
      .notNull()
      .references(() => calendars.id, {onDelete: 'restrict'}),
    serviceId: uuid('service_id').references(() => services.id, {onDelete: 'set null'}),
    contactId: uuid('contact_id')
      .notNull()
      .references(() => contacts.id, {onDelete: 'restrict'}),
    startsAt: timestamp('starts_at', {withTimezone: true}).notNull(),
    endsAt: timestamp('ends_at', {withTimezone: true}).notNull(),
    status: appointmentStatusEnum('status').notNull().default('confirmed'),
    source: appointmentSourceEnum('source').notNull().default('manual'),
    externalRef: text('external_ref'), // idempotência para Typebot/Evolution
    notes: text('notes'),
    createdAt: timestamp('created_at', {withTimezone: true}).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', {withTimezone: true}).notNull().defaultNow(),
  },
  (t) => [
    index('appointments_tenant_starts_idx').on(t.tenantId, t.startsAt),
    index('appointments_calendar_starts_idx').on(t.calendarId, t.startsAt),
    uniqueIndex('appointments_tenant_ext_ref_uidx').on(t.tenantId, t.externalRef),
  ],
);
