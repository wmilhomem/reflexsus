import { ArrowRight, CalendarCheck2, MessageSquareText, Wrench } from "lucide-react";
import { SITE_CONFIG } from "@/src/config/site";
import { trackEvent } from "@/src/lib/analytics";
import { Button } from "@/src/components/ui/button";

const STEP_ICONS = [Wrench, MessageSquareText, CalendarCheck2] as const;

export function HowItWorksSection() {
  const { howItWorks, whatsapp } = SITE_CONFIG;
  const whatsappUrl = whatsapp.buildUrl(
    "Olá! Quero entender os 7 dias de configuração da Reflexsus para a minha empresa."
  );

  return (
    <section id="como-funciona" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#25D366]">{howItWorks.eyebrow}</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white/95 sm:text-4xl text-balance">
            {howItWorks.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/65">
            {howItWorks.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {howItWorks.steps.map((item, idx) => {
            const Icon = STEP_ICONS[idx] ?? Wrench;
            return (
              <article
                key={item.step}
                className="glass-card flex flex-col justify-between rounded-[24px] p-6 transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-[#D4AF6A] tabular-nums">
                      {item.step}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#25D366]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white/95">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-9 flex justify-start">
          <Button asChild size="lg">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("cta_click", {
                  label: howItWorks.ctaLabel,
                  location: "how_it_works",
                })
              }
            >
              <span>{howItWorks.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
