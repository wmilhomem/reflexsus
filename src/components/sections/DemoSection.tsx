import { useState } from "react";
import { Check, MessageCircle, Sparkles, UserCheck } from "lucide-react";
import { SITE_CONFIG } from "@/src/config/site";
import { trackEvent } from "@/src/lib/analytics";
import { DemoChat } from "@/src/demo/DemoChat";
import { getFlowByKey } from "@/src/demo/machine";
import { Button } from "@/src/components/ui/button";

export function DemoSection() {
  const { demo, whatsapp } = SITE_CONFIG;
  const [selectedNicheKey, setSelectedNicheKey] = useState<string>("estetica");
  const activeFlow = getFlowByKey(selectedNicheKey);

  const whatsappUrl = whatsapp.buildUrl(
    `Olá! Testei a demo da Reflexsus para ${activeFlow.label} (${activeFlow.business}) e quero implementar no meu negócio.`
  );

  return (
    <section id="demo" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#25D366]">{demo.eyebrow}</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white/95 sm:text-4xl text-balance">
            {demo.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/65">{demo.subtitle}</p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Interactive DemoChat (7 cols) */}
          <div className="lg:col-span-7">
            <DemoChat onNicheChange={setSelectedNicheKey} />
          </div>

          {/* Operational Safeguards List (5 cols) */}
          <div className="space-y-4 lg:col-span-5 lg:pt-14">
            <div className="glass-card rounded-[24px] p-6">
              <h3 className="font-display text-lg font-bold text-white/95">
                Como o bot se comporta no seu número
              </h3>
              <ul className="mt-5 space-y-5">
                {demo.operationalHighlights.map((item, idx) => {
                  const Icon = idx === 0 ? Sparkles : idx === 1 ? Check : UserCheck;
                  return (
                    <li key={item.title} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 text-[#25D366]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white/95">{item.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-white/65">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="glass-card rounded-[24px] p-6">
              <p className="text-sm font-medium text-white/90">
                Quer ver o fluxo desenhado exatamente com os preços e serviços da sua empresa?
              </p>
              <Button asChild className="mt-4 w-full">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("cta_click", {
                      label: "Pedir fluxo personalizado",
                      location: "demo_sidebar",
                      niche: activeFlow.key,
                    })
                  }
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Pedir fluxo para {activeFlow.label}</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
