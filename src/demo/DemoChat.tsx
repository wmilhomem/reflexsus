import { useEffect, useReducer, useRef, useState } from "react";
import {
  CalendarCheck2,
  CheckCheck,
  RotateCcw,
  Send,
  Snowflake,
  Sparkles,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { FLOWS } from "./flows";
import {
  createInitialState,
  demoReducer,
  getFlowByKey,
  getProgressIndicator,
  getRandomTypingDelay,
  getStageOptions,
  MIN_NAME_LENGTH,
  type Option,
} from "./machine";
import { useReducedMotion } from "@/src/hooks/useReducedMotion";
import { trackEvent } from "@/src/lib/analytics";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { cn } from "@/src/lib/utils";

interface DemoChatProps {
  onNicheChange?: (nicheKey: string) => void;
}

function formatOrFallback(value?: string): string {
  return value && value.trim().length > 0 ? value : "Não informado";
}

export function DemoChat({ onNicheChange }: DemoChatProps) {
  const prefersReducedMotion = useReducedMotion();
  const [state, dispatch] = useReducer(
    demoReducer,
    FLOWS[0].key,
    (initialKey) => createInitialState(initialKey)
  );

  const [nameInput, setNameInput] = useState("");
  const [nameError, setNameError] = useState("");

  const selectorRef = useRef<HTMLDivElement | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const trackedDoneRef = useRef<boolean>(false);

  const activeFlow = getFlowByKey(state.niche);
  const stageOptions = getStageOptions(state);
  const progressText = getProgressIndicator(state);

  // Typing timer with automatic cleanup on niche switch, reset, or unmount
  useEffect(() => {
    if (!state.typing) {
      return;
    }

    const delay = prefersReducedMotion ? 120 : getRandomTypingDelay();
    const timerId = window.setTimeout(() => {
      dispatch({ type: "BOT_RESPOND" });
    }, delay);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [state.typing, state.niche, state.messages.length, prefersReducedMotion]);

  // Smooth auto-scroll to latest message
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [state.messages.length, state.typing, state.stage, prefersReducedMotion]);

  // Analytics stub when reaching done stage
  useEffect(() => {
    if (state.stage === "done" && !trackedDoneRef.current) {
      trackedDoneRef.current = true;
      trackEvent("demo_completed", {
        niche: state.niche,
        outcome: state.answers.isCold ? "cold" : "qualified",
      });
    } else if (state.stage !== "done") {
      trackedDoneRef.current = false;
    }
  }, [state.stage, state.niche, state.answers.isCold]);

  const handleSelectNiche = (nicheKey: string) => {
    setNameInput("");
    setNameError("");
    dispatch({ type: "CHANGE_NICHE", niche: nicheKey });
    onNicheChange?.(nicheKey);
  };

  const handleReset = () => {
    setNameInput("");
    setNameError("");
    dispatch({ type: "RESET" });
  };

  const handleScrollToSelector = () => {
    selectorRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
    const activeButton = selectorRef.current?.querySelector<HTMLButtonElement>(
      'button[aria-pressed="true"]'
    );
    activeButton?.focus();
  };

  const handleOptionClick = (option: Option) => {
    if (state.typing) return;
    dispatch({ type: "SELECT_OPTION", option });
  };

  const handleNameSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state.typing) return;

    const trimmed = nameInput.trim();
    if (trimmed.length < MIN_NAME_LENGTH) {
      setNameError("Digite pelo menos 2 caracteres para continuar.");
      return;
    }

    setNameError("");
    setNameInput("");
    dispatch({ type: "SUBMIT_NAME", name: trimmed });
  };

  return (
    <div className="space-y-5">
      {/* Niche Selector Pills */}
      <div
        ref={selectorRef}
        role="group"
        aria-label="Selecione o nicho da simulação"
        className="flex flex-wrap gap-2"
      >
        {FLOWS.map((flow) => {
          const isActive = flow.key === state.niche;
          return (
            <button
              key={flow.key}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleSelectNiche(flow.key)}
              className={cn(
                "min-h-[42px] rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07100C]",
                isActive
                  ? "bg-[#25D366] text-[#04140B] font-semibold shadow-[0_6px_20px_-4px_rgba(37,211,102,0.45)]"
                  : "border border-white/12 bg-white/[0.04] text-white/75 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
              )}
            >
              {flow.label}
            </button>
          );
        })}
      </div>

      {/* WhatsApp Dark Chat Window */}
      <div className="glass-card overflow-hidden rounded-[26px]">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#111B21] px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-3 min-w-0">
            <div
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#25D366]/40 bg-[#25D366]/15 text-[#25D366]"
            >
              <Zap className="h-4 w-4 fill-current" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white/95">
                Reflexsus • {activeFlow.business}
              </p>
              <p className="text-xs text-[#25D366]">
                {state.typing ? "digitando…" : "online • responde em 3s"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="rounded-md border border-[#25D366]/35 bg-[#25D366]/12 px-2 py-1 text-[10px] font-bold tracking-wider text-[#25D366]">
              DEMO AO VIVO
            </span>
          </div>
        </div>

        {/* Discreet Progress Indicator */}
        <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#0E181E] px-4 py-2 text-xs text-white/60 sm:px-5">
          <span
            className={cn(
              "font-medium",
              state.answers.isCold ? "text-[#D4AF6A]" : "text-white/75"
            )}
          >
            {progressText}
          </span>
          <span className="text-white/45">{activeFlow.label}</span>
        </div>

        {/* Messages Log (fixed height 360px, internal scroll) */}
        <div
          ref={messagesContainerRef}
          role="log"
          aria-live="polite"
          aria-label="Histórico da conversa simulada"
          className="h-[360px] space-y-3 overflow-y-auto bg-[#0B141A] p-4 sm:p-5 text-sm"
        >
          {state.messages.map((message) => {
            const isUser = message.sender === "user";
            return (
              <motion.div
                key={message.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className={cn("flex flex-col", isUser ? "items-end" : "items-start")}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed shadow-sm [overflow-wrap:anywhere]",
                    isUser
                      ? "rounded-tr-sm bg-[#005c4b] text-white/95"
                      : "rounded-tl-sm bg-[#1e2b23] text-white/90"
                  )}
                >
                  <p>{message.text}</p>
                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/50 tabular-nums">
                    <span>{message.time}</span>
                    {isUser && (
                      <CheckCheck className="h-3 w-3 text-[#53BDEB]" aria-hidden="true" />
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {state.typing && (
            <div className="inline-flex items-center rounded-2xl rounded-tl-sm bg-[#1e2b23] px-3.5 py-2 text-xs text-white/70">
              digitando…
            </div>
          )}

          {/* Done Summary Card */}
          {state.stage === "done" && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className={cn(
                "mt-3 rounded-2xl border p-4",
                state.answers.isCold
                  ? "border-[#D4AF6A]/40 bg-[#18150D]"
                  : "border-[#25D366]/40 bg-[#0D2118]"
              )}
            >
              {/* Animated Card Header + Green Badge */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3"
              >
                <div className="flex items-center gap-2">
                  {state.answers.isCold ? (
                    <Snowflake className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
                  ) : (
                    <CalendarCheck2 className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  )}
                  <h3 className="font-display text-sm font-bold text-white/95 sm:text-base">
                    {state.answers.isCold
                      ? "Lead Frio, sem agendamento"
                      : "Lead qualificado + agendado!"}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#25D366]/20 border border-[#25D366]/45 px-2.5 py-0.5 text-[11px] font-semibold text-[#25D366]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>{state.answers.isCold ? "Filtrado" : "Confirmado"}</span>
                </span>
              </motion.div>

              <dl className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2.5 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-white/50">Nicho</dt>
                  <dd className="font-medium text-white/90">{activeFlow.label}</dd>
                </div>
                <div>
                  <dt className="text-white/50">Interesse</dt>
                  <dd className="font-medium text-white/90">
                    {formatOrFallback(state.answers.interest)}
                  </dd>
                </div>
                <div>
                  <dt className="text-white/50">Urgência</dt>
                  <dd className="font-medium text-white/90">
                    {formatOrFallback(state.answers.urgency)}
                  </dd>
                </div>
                <div>
                  <dt className="text-white/50">Orçamento/Contexto</dt>
                  <dd className="font-medium text-white/90">
                    {formatOrFallback(state.answers.context)}
                  </dd>
                </div>
                <div>
                  <dt className="text-white/50">Nome</dt>
                  <dd className="font-medium text-white/90">
                    {formatOrFallback(state.answers.name)}
                  </dd>
                </div>
                <div>
                  <dt className="text-white/50">Horário</dt>
                  <dd
                    className={cn(
                      "font-medium",
                      state.answers.schedule ? "text-[#25D366]" : "text-white/75"
                    )}
                  >
                    {formatOrFallback(state.answers.schedule)}
                  </dd>
                </div>
                {state.answers.isCold && (
                  <div className="sm:col-span-2">
                    <dt className="text-white/50">Aviso de promoção</dt>
                    <dd className="font-medium text-[#D4AF6A]">
                      {formatOrFallback(state.answers.promo)}
                    </dd>
                  </div>
                )}
              </dl>

              <p className="mt-3 border-t border-white/10 pt-2.5 text-xs text-white/65">
                {state.answers.isCold
                  ? "O bot enviou a tabela de valores e não agendou, como você pediu."
                  : "Essas foram exatamente as escolhas feitas nesta simulação."}
              </p>
            </motion.div>
          )}
        </div>

        {/* Interactive Response Area */}
        <div className="border-t border-white/10 bg-[#111B21] p-4 sm:px-5">
          {stageOptions.length > 0 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Opções de resposta">
              {stageOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  disabled={state.typing}
                  onClick={() => handleOptionClick(option)}
                  className={cn(
                    "min-h-[42px] rounded-full border border-[#25D366]/55 bg-[#25D366]/10 px-4 py-2 text-xs sm:text-sm font-medium text-[#25D366] transition-all duration-150 cursor-pointer",
                    "hover:bg-[#25D366] hover:text-[#04140B] hover:border-[#25D366]",
                    "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111B21]"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}

          {state.stage === "name" && (
            <form onSubmit={handleNameSubmit} noValidate className="space-y-2">
              <div className="flex gap-2">
                <label htmlFor="demo-chat-name" className="sr-only">
                  Seu nome para registrar na simulação
                </label>
                <Input
                  id="demo-chat-name"
                  type="text"
                  value={nameInput}
                  disabled={state.typing}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    if (nameError) setNameError("");
                  }}
                  placeholder="Digite seu nome (mín. 2 letras) e aperte Enter…"
                  aria-invalid={Boolean(nameError)}
                  className="bg-[#0B141A]"
                />
                <Button
                  type="submit"
                  disabled={state.typing}
                  aria-label="Enviar nome"
                  className="px-4"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
              {nameError && (
                <p role="alert" className="text-xs text-rose-400">
                  {nameError}
                </p>
              )}
            </form>
          )}

          {/* Persistent Actions Footer */}
          <div
            className={cn(
              "flex flex-wrap items-center justify-between gap-2",
              state.stage !== "done" ? "mt-3 border-t border-white/[0.07] pt-3" : ""
            )}
          >
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="secondary" size="sm" onClick={handleReset}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reiniciar simulação</span>
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleScrollToSelector}
              >
                <span>Trocar de nicho</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
