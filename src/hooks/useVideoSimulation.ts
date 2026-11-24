import { useCallback, useEffect, useState } from "react";
import { SITE_CONFIG } from "@/src/config/site";
import { trackEvent } from "@/src/lib/analytics";
import { useReducedMotion } from "./useReducedMotion";

export function useVideoSimulation() {
  const prefersReducedMotion = useReducedMotion();
  const duration = SITE_CONFIG.videoSim.durationSeconds;
  const allMessages = SITE_CONFIG.videoSim.messages;

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [elapsed, setElapsed] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const openModal = useCallback(() => {
    setIsOpen(true);
    if (prefersReducedMotion) {
      setElapsed(duration);
      setIsPlaying(false);
    } else {
      setElapsed(1);
      setIsPlaying(true);
    }
    trackEvent("video_sim_open", { location: "video_sim_strip" });
  }, [duration, prefersReducedMotion]);

  const handleOpenChange = useCallback((nextOpen: boolean) => {
    setIsOpen(nextOpen);
    if (!nextOpen) {
      setIsPlaying(false);
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (elapsed >= duration) {
      setElapsed(1);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  }, [duration, elapsed]);

  const restart = useCallback(() => {
    setElapsed(1);
    setIsPlaying(true);
  }, []);

  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev >= duration) {
          setIsPlaying(false);
          return duration;
        }
        return prev + 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, [duration, isOpen, isPlaying]);

  const visibleMessages = allMessages.filter((msg) => msg.atSecond <= elapsed);
  const progressPercent = Math.min(100, Math.round((elapsed / duration) * 100));
  const isFinished = elapsed >= duration;

  return {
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
  };
}
