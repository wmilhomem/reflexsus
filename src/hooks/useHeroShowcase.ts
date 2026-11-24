import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_CONFIG, type HeroNicheId, type HeroNicheShowcase } from "@/src/config/site";
import { useReducedMotion } from "./useReducedMotion";

export function useHeroShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const showcases = SITE_CONFIG.hero.showcases;

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(4);
  const [isTyping, setIsTyping] = useState<boolean>(false);

  const resumeTimerRef = useRef<number | null>(null);

  const activeShowcase: HeroNicheShowcase = showcases[activeIndex] ?? showcases[0];

  const clearResumeTimer = useCallback(() => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const pauseTemporarily = useCallback(() => {
    setIsPaused(true);
    clearResumeTimer();
    if (!prefersReducedMotion) {
      resumeTimerRef.current = window.setTimeout(() => {
        setIsPaused(false);
      }, SITE_CONFIG.hero.resumeAfterInteractionMs);
    }
  }, [clearResumeTimer, prefersReducedMotion]);

  const selectNiche = useCallback(
    (id: HeroNicheId) => {
      const idx = showcases.findIndex((item) => item.id === id);
      if (idx !== -1) {
        setActiveIndex(idx);
      }
      pauseTemporarily();
    },
    [pauseTemporarily, showcases]
  );

  // Auto-rotate niches every 5s unless paused or reduced motion
  useEffect(() => {
    if (prefersReducedMotion || isPaused) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcases.length);
    }, SITE_CONFIG.hero.rotationIntervalMs);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isPaused, prefersReducedMotion, showcases.length]);

  // Progressive message reveal + "digitando..." animation per active showcase
  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleCount(activeShowcase.messages.length);
      setIsTyping(false);
      return;
    }

    setVisibleCount(1);
    setIsTyping(true);

    const t1 = window.setTimeout(() => {
      setIsTyping(false);
      setVisibleCount(2);
    }, 650);

    const t2 = window.setTimeout(() => {
      setVisibleCount(3);
      setIsTyping(true);
    }, 1550);

    const t3 = window.setTimeout(() => {
      setIsTyping(false);
      setVisibleCount(4);
    }, 2350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [activeShowcase.id, activeShowcase.messages.length, prefersReducedMotion]);

  useEffect(() => {
    return () => clearResumeTimer();
  }, [clearResumeTimer]);

  return {
    showcases,
    activeShowcase,
    visibleMessages: activeShowcase.messages.slice(0, visibleCount),
    isTyping,
    showFinalBadge: visibleCount >= activeShowcase.messages.length && !isTyping,
    isPaused,
    prefersReducedMotion,
    selectNiche,
    pauseTemporarily,
  };
}
