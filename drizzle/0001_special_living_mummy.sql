CREATE UNIQUE INDEX "calendars_tenant_id_uidx" ON "calendars" USING btree ("tenant_id","id");--> statement-breakpoint
CREATE UNIQUE INDEX "contacts_tenant_id_uidx" ON "contacts" USING btree ("tenant_id","id");--> statement-breakpoint
CREATE UNIQUE INDEX "services_tenant_id_uidx" ON "services" USING btree ("tenant_id","id");--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_tenant_calendar_fk" FOREIGN KEY ("tenant_id","calendar_id") REFERENCES "public"."calendars"("tenant_id","id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_tenant_contact_fk" FOREIGN KEY ("tenant_id","contact_id") REFERENCES "public"."contacts"("tenant_id","id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_tenant_service_fk" FOREIGN KEY ("tenant_id","service_id") REFERENCES "public"."services"("tenant_id","id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "availability_exceptions" ADD CONSTRAINT "availability_exceptions_tenant_calendar_fk" FOREIGN KEY ("tenant_id","calendar_id") REFERENCES "public"."calendars"("tenant_id","id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "availability_rules" ADD CONSTRAINT "availability_rules_tenant_calendar_fk" FOREIGN KEY ("tenant_id","calendar_id") REFERENCES "public"."calendars"("tenant_id","id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_time_order_chk" CHECK ("appointments"."ends_at" > "appointments"."starts_at");--> statement-breakpoint
ALTER TABLE "availability_exceptions" ADD CONSTRAINT "availability_exceptions_time_order_chk" CHECK ("availability_exceptions"."start_time" IS NULL OR "availability_exceptions"."end_time" IS NULL OR "availability_exceptions"."start_time" < "availability_exceptions"."end_time");--> statement-breakpoint
ALTER TABLE "availability_rules" ADD CONSTRAINT "availability_rules_weekday_chk" CHECK ("availability_rules"."weekday" BETWEEN 0 AND 6);--> statement-breakpoint
ALTER TABLE "availability_rules" ADD CONSTRAINT "availability_rules_time_order_chk" CHECK ("availability_rules"."start_time" < "availability_rules"."end_time");--> statement-breakpoint
ALTER TABLE "services" ADD CONSTRAINT "services_duration_positive_chk" CHECK ("services"."duration_minutes" > 0);--> statement-breakpoint
ALTER TABLE "services" ADD CONSTRAINT "services_buffers_non_negative_chk" CHECK ("services"."buffer_before_minutes" >= 0 AND "services"."buffer_after_minutes" >= 0);--> statement-breakpoint
ALTER TABLE "services" ADD CONSTRAINT "services_price_non_negative_chk" CHECK ("services"."price_cents" >= 0);
