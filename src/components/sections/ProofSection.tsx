import { useEffect, useRef, useState } from "react";
import { CheckCheck, Quote, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/src/config/site";
import { useReducedMotion } from "@/src/hooks/useReducedMotion";
import { cn } from "@/src/lib/utils";

function CountUpNumber({ target, suffix }: { target: number; suffix: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(
    prefersReducedMotion ? target : 0
  );
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef<boolean>(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setDisplayValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;

        const durationMs = 1100;
        const startTime = performance.now();

        const tick = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / durationMs);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(target * eased));
          if (progress < 1) {
            window.requestAnimationFrame(tick);
          }
        };

        window.requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [prefersReducedMotion, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue.toLocaleString("pt-BR")}
      {suffix}
    </span>
  );
}

function ExampleBadge({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <span className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-white/55">
      Exemplo ilustrativo
    </span>
  );
}

export function ProofSection() {
  const { proof } = SITE_CONFIG;

  return (
    <section id="prova" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#25D366]">{proof.eyebrow}</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white/95 sm:text-4xl text-balance">
            {proof.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/65">{proof.subtitle}</p>
        </div>

        {/* Blocks A & B: Example Conversation + Testimonial */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Block A: Conversa exemplo */}
          <article className="glass-card rounded-[24px] p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <h3 className="font-display text-base font-bold text-white/95">
                  {proof.exampleChat.businessName}
                </h3>
                <p className="text-xs text-white/55">{proof.exampleChat.timeLabel}</p>
              </div>
              <ExampleBadge show={proof.showExampleBadge} />
            </div>

            <div className="mt-4 space-y-2.5 rounded-2xl bg-[#0B141A] p-3.5 sm:p-4 text-xs sm:text-sm">
              {proof.exampleChat.messages.map((msg, idx) => {
                const isBot = msg.sender === "bot";
                return (
                  <div
                    key={idx}
                    className={cn("flex flex-col", isBot ? "items-start" : "items-end")}
                  >
                    <div
                      className={cn(
                        "max-w-[88%] rounded-2xl px-3.5 py-2 leading-snug",
                        isBot
                          ? "rounded-tl-sm bg-[#1F2C33] text-white/90"
                          : "rounded-tr-sm bg-[#005C4B] text-white/95"
                      )}
                    >
                      <p>{msg.text}</p>
                      <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/50 tabular-nums">
                        <span>{msg.time}</span>
                        {!isBot && (
                          <CheckCheck className="h-3 w-3 text-[#53BDEB]" aria-hidden="true" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#25D366]">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{proof.exampleChat.outcomeLabel}</span>
            </div>
          </article>

          {/* Block B: Depoimento */}
          <article className="glass-card flex flex-col justify-between rounded-[24px] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 text-[#D4AF6A]">
                  <Quote className="h-4 w-4" aria-hidden="true" />
                </span>
                <ExampleBadge show={proof.showExampleBadge} />
              </div>

              <blockquote className="mt-5 text-base leading-relaxed text-white/90 sm:text-lg">
                “{proof.testimonial.quote}”
              </blockquote>

              <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs leading-relaxed text-white/70">
                {proof.testimonial.beforeAfter}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
              <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 font-display text-sm font-bold text-[#25D366]"
              >
                RV
              </div>
              <div>
                <p className="text-sm font-semibold text-white/95">
                  {proof.testimonial.authorName}
                </p>
                <p className="text-xs text-white/55">
                  {proof.testimonial.role} · {proof.testimonial.company}
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Block C: Contagem de conversas, leads e agendamentos */}
        <div className="mt-6 glass-card rounded-[24px] p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-white/90 sm:text-lg">
              Volume mensal acompanhado no funil
            </h3>
            <ExampleBadge show={proof.showExampleBadge} />
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {proof.metrics.map((metric) => (
              <div
                key={metric.id}
                className="border-t border-white/10 pt-4 sm:border-t-0 sm:border-l sm:pl-6 sm:pt-0 first:border-l-0 first:pl-0 first:border-t-0 first:pt-0"
              >
                <p className="font-display text-3xl font-extrabold text-[#25D366] sm:text-4xl">
                  <CountUpNumber target={metric.value} suffix={metric.suffix} />
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white/90">{metric.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/55">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
