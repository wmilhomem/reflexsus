import { useEffect, useRef } from "react";
import { CheckCheck, MessageCircle, Pause, Play, RotateCcw } from "lucide-react";
import { SITE_CONFIG } from "@/src/config/site";
import { trackEvent } from "@/src/lib/analytics";
import { useReducedMotion } from "@/src/hooks/useReducedMotion";
import { useVideoSimulation } from "@/src/hooks/useVideoSimulation";
import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import { cn } from "@/src/lib/utils";

export function VideoSimSection() {
  const { videoSim, whatsapp } = SITE_CONFIG;
  const {
    isOpen,
    elapsed,
    duration,
    isPlaying,
    isFinished,
    progressPercent,
    visibleMessages,
    openModal,
    handleOpenChange,
    togglePlay,
    restart,
  } = useVideoSimulation();

  const prefersReducedMotion = useReducedMotion();
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const container = chatScrollRef.current;
    if (!container) return;

    const frameId = window.requestAnimationFrame(() => {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [visibleMessages.length, isOpen, prefersReducedMotion]);

  const whatsappUrl = whatsapp.buildUrl(
    "Olá! Assisti à simulação de atendimento de domingo à noite da Reflexsus e quero no meu WhatsApp."
  );

  return (
    <section aria-label="Simulação de atendimento em 40 segundos" className="py-4 sm:py-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-card flex flex-col items-start justify-between gap-5 rounded-[24px] p-5 sm:flex-row sm:items-center sm:p-7">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#D4AF6A]">{videoSim.stripEyebrow}</p>
            <h2 className="font-display text-lg font-bold text-white/95 sm:text-xl text-balance">
              {videoSim.stripTitle}
            </h2>
            <p className="text-sm text-white/65">{videoSim.stripSubtitle}</p>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={openModal}
            className="w-full sm:w-auto border-[#25D366]/35 bg-[#25D366]/10 text-white hover:bg-[#25D366]/20"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-[#04140B]">
              <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
            </span>
            <span>{videoSim.triggerLabel}</span>
          </Button>
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{videoSim.dialogTitle}</DialogTitle>
            <DialogDescription>{videoSim.dialogDescription}</DialogDescription>
          </DialogHeader>

          {/* Progress Bar & Controls */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-white/65 tabular-nums">
              <span>{videoSim.contactHeader}</span>
              <span>
                {elapsed}s / {duration}s
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={duration}
              aria-valuenow={elapsed}
              aria-label="Progresso da simulação de 40 segundos"
              className="h-2 w-full overflow-hidden rounded-full bg-white/10"
            >
              <div
                className="h-full rounded-full bg-[#25D366] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Animated Chat Area */}
          <div
            ref={chatScrollRef}
            role="log"
            aria-live="polite"
            className="max-h-[340px] min-h-[260px] space-y-2.5 overflow-y-auto rounded-2xl border border-white/10 bg-[#0B141A] p-4 text-xs sm:text-sm"
          >
            {visibleMessages.map((msg) => {
              const isBot = msg.sender === "bot";
              return (
                <div
                  key={msg.id}
                  className={cn("flex flex-col", isBot ? "items-start" : "items-end")}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-snug",
                      isBot
                        ? "rounded-tl-sm bg-[#1F2C33] text-white/90"
                        : "rounded-tr-sm bg-[#005C4B] text-white/95"
                    )}
                  >
                    <p>{msg.text}</p>
                    <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/50 tabular-nums">
                      <span>{msg.time}</span>
                      {!isBot && <CheckCheck className="h-3 w-3 text-[#53BDEB]" aria-hidden="true" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Player Actions + Final CTA */}
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Button type="button" variant="secondary" size="sm" onClick={togglePlay}>
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pausar</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isFinished ? "Rever" : "Continuar"}</span>
                  </>
                )}
              </Button>
              <Button type="button" variant="ghost" size="sm" onClick={restart}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reiniciar</span>
              </Button>
            </div>

            <Button asChild size="default" className="w-full sm:w-auto">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("cta_click", {
                    label: videoSim.finalCtaLabel,
                    location: "video_sim_modal",
                  })
                }
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{videoSim.finalCtaLabel}</span>
              </a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
