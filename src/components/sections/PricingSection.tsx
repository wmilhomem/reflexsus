import { Check, MessageCircle, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/src/config/site";
import { trackEvent } from "@/src/lib/analytics";
import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";

export function PricingSection() {
  const { plans, whatsapp } = SITE_CONFIG;

  return (
    <section id="planos" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#25D366]">{plans.eyebrow}</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white/95 sm:text-4xl text-balance">
            {plans.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/65">{plans.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {plans.items.map((plan) => {
            const planWhatsappUrl = whatsapp.buildUrl(
              `Olá! Tenho interesse no plano ${plan.name} (${plan.monthlyPrice}/mês) da Reflexsus.`
            );

            return (
              <article
                key={plan.id}
                className={cn(
                  "flex flex-col justify-between rounded-[26px] p-6 sm:p-7 transition-transform duration-150 hover:-translate-y-0.5",
                  plan.featured ? "glass-card-highlight relative" : "glass-card"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-white/95">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="rounded-full bg-[#D4AF6A]/20 border border-[#D4AF6A]/45 px-3 py-1 text-xs font-semibold text-[#D4AF6A] whitespace-nowrap">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-white/65">{plan.subtitle}</p>

                  <div className="mt-6 border-y border-white/10 py-5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-3xl font-extrabold text-[#D4AF6A] sm:text-4xl tabular-nums">
                        {plan.monthlyPrice}
                      </span>
                      <span className="text-sm text-white/55">/mês</span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-white/65 tabular-nums">
                      + {plan.setupPrice}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-white/80">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    asChild
                    variant={plan.featured ? "primary" : "secondary"}
                    size="lg"
                    className="w-full"
                  >
                    <a
                      href={planWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("cta_click", {
                          label: plan.ctaLabel,
                          location: "pricing_card",
                          plan: plan.id,
                        })
                      }
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{plan.ctaLabel}</span>
                    </a>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Seal below pricing */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-2xl border border-[#D4AF6A]/35 bg-[#D4AF6A]/10 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#D4AF6A] text-center">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{plans.seal}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
