import { ArrowDown, Check, CheckCheck, Clock, MessageCircle, ShieldCheck, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SITE_CONFIG } from "@/src/config/site";
import { trackEvent } from "@/src/lib/analytics";
import { useHeroShowcase } from "@/src/hooks/useHeroShowcase";
import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";

export function HeroSection() {
  const { hero, whatsapp } = SITE_CONFIG;
  const {
    showcases,
    activeShowcase,
    visibleMessages,
    isTyping,
    showFinalBadge,
    prefersReducedMotion,
    selectNiche,
    pauseTemporarily,
  } = useHeroShowcase();

  const whatsappUrl = whatsapp.buildUrl();

  return (
    <section
      id="topo"
      className="relative overflow-x-clip pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Value Proposition */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/80">
            {hero.badge}
          </div>

          <h1
            className="mt-5 font-display font-extrabold text-white/95 text-balance"
            style={{
              fontSize: "clamp(2rem, 6vw, 3.75rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            {hero.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            {hero.subheadline}
          </p>

          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/55">
            {hero.clarification}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("cta_click", {
                    label: hero.primaryCta,
                    location: "hero_primary",
                  })
                }
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>{hero.primaryCta}</span>
              </a>
            </Button>

            <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
              <a
                href="#demo"
                onClick={() =>
                  trackEvent("cta_click", {
                    label: hero.secondaryCta,
                    location: "hero_secondary",
                  })
                }
              >
                <span>{hero.secondaryCta}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>

          {/* Trust markers */}
          <ul
            aria-label="Diferenciais de confiança"
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm text-white/65"
          >
            {hero.trustChips.map((chip) => (
              <li key={chip} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                <span>{chip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right column: iPhone WhatsApp Mockup */}
        <div
          className="relative lg:col-span-5"
          onMouseEnter={pauseTemporarily}
          onTouchStart={pauseTemporarily}
        >
          {/* Niche pill selector above phone */}
          <div
            role="tablist"
            aria-label="Exemplos por nicho no WhatsApp"
            className="mb-4 flex flex-wrap justify-center gap-1.5 lg:justify-start"
          >
            {showcases.map((item) => {
              const active = item.id === activeShowcase.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectNiche(item.id)}
                  className={cn(
                    "min-h-[36px] rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer whitespace-nowrap shrink-0",
                    active
                      ? "bg-[#25D366] text-[#04140B] font-semibold shadow-sm"
                      : "border border-white/10 bg-white/[0.04] text-white/70 hover:bg-white/[0.08] hover:text-white"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="relative mx-auto max-w-[360px]">
            {/* Floating Card 1: 3s resposta */}
            <div className="glass-card absolute -left-3 top-14 z-20 hidden rounded-2xl px-3.5 py-2.5 sm:flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                <Zap className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold leading-none text-white tabular-nums">
                  {hero.floatingCards.responseSpeed.value}
                </p>
                <p className="mt-0.5 text-[11px] text-white/60">
                  {hero.floatingCards.responseSpeed.label}
                </p>
              </div>
            </div>

            {/* Floating Card 2: 24h atendendo */}
            <div className="glass-card absolute -right-3 bottom-20 z-20 hidden rounded-2xl px-3.5 py-2.5 sm:flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#D4AF6A]/15 text-[#D4AF6A]">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold leading-none text-white tabular-nums">
                  {hero.floatingCards.availability.value}
                </p>
                <p className="mt-0.5 text-[11px] text-white/60">
                  {hero.floatingCards.availability.label}
                </p>
              </div>
            </div>

            {/* iPhone Shell */}
            <div className="rounded-[34px] border border-white/15 bg-[#09120E] p-2.5 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)]">
              <div className="overflow-hidden rounded-[26px] border border-white/[0.06] bg-[#0B141A]">
                {/* Dynamic Island + WhatsApp Top Header */}
                <div className="border-b border-white/[0.07] bg-[#111B21] px-4 pt-2.5 pb-3">
                  <div className="mx-auto mb-2.5 h-4 w-24 rounded-full bg-black/80" aria-hidden="true" />
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#25D366]/20 text-xs font-bold text-[#25D366]">
                        R
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-white/95">
                          {activeShowcase.contactTitle}
                        </p>
                        <p className="text-[11px] text-[#25D366]">
                          {isTyping ? "digitando…" : "atendimento 24h"}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-white/45 shrink-0">
                      {activeShowcase.label}
                    </span>
                  </div>
                </div>

                {/* Chat Body */}
                <div className="min-h-[365px] space-y-2.5 bg-[#0B141A] p-3.5 text-[12px] leading-snug">
                  <AnimatePresence initial={false} mode="popLayout">
                    {visibleMessages.map((msg) => {
                      const isBot = msg.sender === "bot";
                      return (
                        <motion.div
                          key={`${activeShowcase.id}_${msg.id}`}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className={cn("flex flex-col", isBot ? "items-start" : "items-end")}
                        >
                          <div
                            className={cn(
                              "max-w-[86%] rounded-2xl px-3 py-2 shadow-sm",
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

                          {isBot && msg.chips && msg.chips.length > 0 && (
                            <div className="mt-1.5 flex flex-wrap gap-1">
                              {msg.chips.map((chip) => (
                                <span
                                  key={chip}
                                  className="rounded-lg border border-[#25D366]/30 bg-[#25D366]/10 px-2 py-0.5 text-[10px] font-medium text-[#25D366]"
                                >
                                  {chip}
                                </span>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>

                  {/* Typing indicator */}
                  {isTyping && (
                    <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-[#1F2C33] px-3 py-2 text-[11px] text-white/65">
                      <span>digitando…</span>
                    </div>
                  )}

                  {/* Final Qualification Seal */}
                  {showFinalBadge && (
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mt-2 flex items-center justify-center gap-1.5 rounded-xl border border-[#D4AF6A]/40 bg-[#D4AF6A]/12 px-3 py-2 text-[11px] font-semibold text-[#D4AF6A]"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{activeShowcase.finalBadge}</span>
                    </motion.div>
                  )}
                </div>

                {/* Compact mobile stat bar inside phone footer */}
                <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#111B21] px-3.5 py-2 text-[11px] text-white/60 sm:hidden">
                  <span>3s resposta</span>
                  <span aria-hidden="true">·</span>
                  <span>24h atendendo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
