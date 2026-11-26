import {
boolean,
index,
integer,
jsonb,
pgEnum,
pgTable,
text,
timestamp,
uniqueIndex,
uuid,
} from 'drizzle-orm/pg-core';
import {tenants} from './core';

export const subscriptionStatusEnum = pgEnum('subscription_status', [
'trialing',
'active',
'past_due',
'canceled',
'unpaid',
'incomplete',
]);

export interface PlanFeatures {
modules: string[];
maxUsers: number;
maxCalendars: number;
maxContacts: number;
monthlyEmails: number;
monthlySms: number;
whatsappCalls: boolean;
}

export const plans = pgTable(
'plans',
{
id: uuid('id').defaultRandom().primaryKey(),
code: text('code').notNull(),
name: text('name').notNull(),
stripeProductId: text('stripe_product_id'),
stripePriceIdMonthly: text('stripe_price_id_monthly'),
stripePriceIdYearly: text('stripe_price_id_yearly'),
priceMonthlyCents: integer('price_monthly_cents').notNull().default(0),
priceYearlyCents: integer('price_yearly_cents').notNull().default(0),
features: jsonb('features').$type<PlanFeatures>().notNull(),
isActive: boolean('is_active').notNull().default(true),
createdAt: timestamp('created_at', {withTimezone: true}).notNull().defaultNow(),
},
(t) => [uniqueIndex('plans_code_uidx').on(t.code)],
);

export const subscriptions = pgTable(
'subscriptions',
{
id: uuid('id').defaultRandom().primaryKey(),
tenantId: uuid('tenant_id')
.notNull()
.references(() => tenants.id, {onDelete: 'cascade'}),
planId: uuid('plan_id')
.notNull()
.references(() => plans.id),
stripeCustomerId: text('stripe_customer_id'),
stripeSubscriptionId: text('stripe_subscription_id'),
stripePriceId: text('stripe_price_id'),
status: subscriptionStatusEnum('status').notNull().default('trialing'),
trialEndsAt: timestamp('trial_ends_at', {withTimezone: true}),
currentPeriodStart: timestamp('current_period_start', {withTimezone: true}),
currentPeriodEnd: timestamp('current_period_end', {withTimezone: true}),
cancelAtPeriodEnd: boolean('cancel_at_period_end').notNull().default(false),
createdAt: timestamp('created_at', {withTimezone: true}).notNull().defaultNow(),
updatedAt: timestamp('updated_at', {withTimezone: true}).notNull().defaultNow(),
},
(t) => [
uniqueIndex('subscriptions_tenant_uidx').on(t.tenantId),
uniqueIndex('subscriptions_stripe_sub_uidx').on(t.stripeSubscriptionId),
index('subscriptions_stripe_cust_idx').on(t.stripeCustomerId),
],
);
