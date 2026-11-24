import { FLOWS, PROMO_OPTIONS, URGENCY_OPTIONS, type Flow, type Option } from "./flows";

export type { Option, Flow };

export const TYPING_MIN_MS = 700;
export const TYPING_MAX_MS = 900;
export const MIN_NAME_LENGTH = 2;
export const COLD_URGENCY_VALUE = "so_pesquisando";

export type Stage =
  | "interest"
  | "urgency"
  | "context"
  | "name"
  | "schedule"
  | "promo"
  | "done";

export type Answers = {
  interest?: string;
  urgency?: string;
  context?: string;
  name?: string;
  schedule?: string;
  promo?: string;
  isCold: boolean;
};

export type Message = {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
};

export type State = {
  niche: string;
  stage: Stage;
  answers: Answers;
  messages: Message[];
  typing: boolean;
};

export type DemoAction =
  | { type: "SELECT_OPTION"; option: Option; time?: string }
  | { type: "SUBMIT_NAME"; name: string; time?: string }
  | { type: "BOT_RESPOND"; time?: string }
  | { type: "CHANGE_NICHE"; niche: string; time?: string }
  | { type: "RESET"; time?: string };

const DEFAULT_TIME = "22:04";

export function getFlowByKey(nicheKey: string): Flow {
  return FLOWS.find((flow) => flow.key === nicheKey) ?? FLOWS[0];
}

export function getRandomTypingDelay(): number {
  return (
    TYPING_MIN_MS +
    Math.floor(Math.random() * (TYPING_MAX_MS - TYPING_MIN_MS + 1))
  );
}

function createMessage(
  sender: "bot" | "user",
  text: string,
  indexSeed: number,
  time: string = DEFAULT_TIME
): Message {
  return {
    id: `${sender}_${indexSeed}_${text.slice(0, 12).replace(/\s+/g, "_")}`,
    sender,
    text,
    time,
  };
}

export function createInitialState(
  nicheKey: string = FLOWS[0].key,
  time: string = DEFAULT_TIME
): State {
  const flow = getFlowByKey(nicheKey);
  return {
    niche: flow.key,
    stage: "interest",
    answers: {
      isCold: false,
    },
    messages: [createMessage("bot", flow.intro, 0, time)],
    typing: false,
  };
}

export function demoReducer(state: State, action: DemoAction): State {
  switch (action.type) {
    case "CHANGE_NICHE": {
      return createInitialState(action.niche, action.time ?? DEFAULT_TIME);
    }

    case "RESET": {
      return createInitialState(state.niche, action.time ?? DEFAULT_TIME);
    }

    case "SELECT_OPTION": {
      if (
        state.typing ||
        state.stage === "done" ||
        state.stage === "name"
      ) {
        return state;
      }

      const time = action.time ?? DEFAULT_TIME;
      const userMessage = createMessage(
        "user",
        action.option.label,
        state.messages.length,
        time
      );

      const nextAnswers: Answers = { ...state.answers };

      if (state.stage === "interest") {
        nextAnswers.interest = action.option.label;
      } else if (state.stage === "urgency") {
        nextAnswers.urgency = action.option.label;
        nextAnswers.isCold = action.option.value === COLD_URGENCY_VALUE;
      } else if (state.stage === "context") {
        nextAnswers.context = action.option.label;
      } else if (state.stage === "schedule") {
        nextAnswers.schedule = action.option.label;
      } else if (state.stage === "promo") {
        nextAnswers.promo = action.option.label;
      }

      return {
        ...state,
        answers: nextAnswers,
        messages: [...state.messages, userMessage],
        typing: true,
      };
    }

    case "SUBMIT_NAME": {
      if (state.typing || state.stage !== "name") {
        return state;
      }

      const trimmed = action.name.trim();
      if (trimmed.length < MIN_NAME_LENGTH) {
        return state;
      }

      const time = action.time ?? DEFAULT_TIME;
      const userMessage = createMessage(
        "user",
        trimmed,
        state.messages.length,
        time
      );

      return {
        ...state,
        answers: {
          ...state.answers,
          name: trimmed,
        },
        messages: [...state.messages, userMessage],
        typing: true,
      };
    }

    case "BOT_RESPOND": {
      if (!state.typing) {
        return state;
      }

      const flow = getFlowByKey(state.niche);
      const time = action.time ?? DEFAULT_TIME;
      const baseIdx = state.messages.length;

      if (state.stage === "interest") {
        return {
          ...state,
          stage: "urgency",
          typing: false,
          messages: [
            ...state.messages,
            createMessage(
              "bot",
              "Entendido! E para quando você precisa desse atendimento?",
              baseIdx,
              time
            ),
          ],
        };
      }

      if (state.stage === "urgency") {
        if (state.answers.isCold) {
          return {
            ...state,
            stage: "promo",
            typing: false,
            messages: [
              ...state.messages,
              createMessage("bot", flow.coldInfo, baseIdx, time),
              createMessage("bot", flow.coldQuestion, baseIdx + 1, time),
            ],
          };
        }

        return {
          ...state,
          stage: "context",
          typing: false,
          messages: [
            ...state.messages,
            createMessage(
              "bot",
              "Perfeito. Para agilizar o atendimento, qual opção melhor descreve o seu caso?",
              baseIdx,
              time
            ),
          ],
        };
      }

      if (state.stage === "context") {
        return {
          ...state,
          stage: "name",
          typing: false,
          messages: [
            ...state.messages,
            createMessage(
              "bot",
              "Ótimo! Qual é o seu nome para eu deixar registrado na ficha?",
              baseIdx,
              time
            ),
          ],
        };
      }

      if (state.stage === "name") {
        const firstName = state.answers.name?.split(" ")[0] ?? "";
        return {
          ...state,
          stage: "schedule",
          typing: false,
          messages: [
            ...state.messages,
            createMessage(
              "bot",
              `Prazer, ${firstName}! Escolha o melhor horário disponível para você:`,
              baseIdx,
              time
            ),
          ],
        };
      }

      if (state.stage === "schedule") {
        return {
          ...state,
          stage: "done",
          typing: false,
          messages: [
            ...state.messages,
            createMessage(
              "bot",
              `Agendamento confirmado para ${state.answers.schedule ?? "o horário escolhido"}. Já enviei seu resumo para a equipe da ${flow.business}!`,
              baseIdx,
              time
            ),
          ],
        };
      }

      if (state.stage === "promo") {
        const wantsPromo =
          state.answers.promo?.toLowerCase().startsWith("sim") ?? false;
        const closingText = wantsPromo
          ? "Combinado! Deixei seu contato salvo na lista de promoções sem ocupar nenhum horário na agenda."
          : "Tudo bem! Enviei os valores para sua consulta e não agendei horário. Quando decidir, é só chamar por aqui.";

        return {
          ...state,
          stage: "done",
          typing: false,
          messages: [
            ...state.messages,
            createMessage("bot", closingText, baseIdx, time),
          ],
        };
      }

      return {
        ...state,
        typing: false,
      };
    }

    default:
      return state;
  }
}

export function getStageOptions(state: State): Option[] {
  const flow = getFlowByKey(state.niche);
  switch (state.stage) {
    case "interest":
      return flow.interests;
    case "urgency":
      return URGENCY_OPTIONS;
    case "context":
      return flow.contexts;
    case "schedule":
      return flow.schedules;
    case "promo":
      return PROMO_OPTIONS;
    default:
      return [];
  }
}

export function getProgressIndicator(state: State): string {
  if (state.answers.isCold && (state.stage === "promo" || state.stage === "done")) {
    return "Lead Frio";
  }

  switch (state.stage) {
    case "interest":
      return "Pergunta 1 de 4 • Interesse";
    case "urgency":
      return "Pergunta 2 de 4 • Urgência";
    case "context":
      return "Pergunta 3 de 4 • Contexto";
    case "name":
      return "Pergunta 4 de 4 • Nome";
    case "schedule":
      return "Etapa final • Horário";
    case "promo":
      return "Lead Frio • Promoção";
    case "done":
      return state.answers.isCold ? "Lead Frio" : "Resumo concluído";
  }
}
