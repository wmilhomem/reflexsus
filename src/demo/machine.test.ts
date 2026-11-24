import { describe, expect, it } from "vitest";
import { FLOWS, PROMO_OPTIONS, URGENCY_OPTIONS } from "./flows";
import {
  createInitialState,
  demoReducer,
  getProgressIndicator,
  type State,
} from "./machine";

function selectAndRespond(state: State, label: string, value: string): State {
  const afterSelect = demoReducer(state, {
    type: "SELECT_OPTION",
    option: { label, value },
  });
  expect(afterSelect.typing).toBe(true);
  const afterBot = demoReducer(afterSelect, { type: "BOT_RESPOND" });
  expect(afterBot.typing).toBe(false);
  return afterBot;
}

describe("Reflexsus demo state machine", () => {
  it("executa o fluxo completo qualificado até o resumo agendado", () => {
    const flow = FLOWS[0]; // Estética
    let state = createInitialState(flow.key);

    expect(state.stage).toBe("interest");
    expect(state.messages).toHaveLength(1);
    expect(state.messages[0].text).toContain("Clínica Bella");

    // 1. Interesse
    state = selectAndRespond(
      state,
      flow.interests[0].label,
      flow.interests[0].value
    );
    expect(state.stage).toBe("urgency");
    expect(getProgressIndicator(state)).toBe("Pergunta 2 de 4 • Urgência");

    // 2. Urgência (não fria)
    state = selectAndRespond(
      state,
      URGENCY_OPTIONS[0].label,
      URGENCY_OPTIONS[0].value
    );
    expect(state.stage).toBe("context");
    expect(state.answers.isCold).toBe(false);

    // 3. Contexto
    state = selectAndRespond(
      state,
      flow.contexts[0].label,
      flow.contexts[0].value
    );
    expect(state.stage).toBe("name");

    // 4. Nome
    const afterName = demoReducer(state, {
      type: "SUBMIT_NAME",
      name: "  Mariana Alves  ",
    });
    expect(afterName.typing).toBe(true);
    expect(afterName.answers.name).toBe("Mariana Alves");

    state = demoReducer(afterName, { type: "BOT_RESPOND" });
    expect(state.stage).toBe("schedule");
    expect(state.typing).toBe(false);

    // 5. Horário
    state = selectAndRespond(
      state,
      flow.schedules[0].label,
      flow.schedules[0].value
    );
    expect(state.stage).toBe("done");
    expect(state.answers).toEqual({
      interest: flow.interests[0].label,
      urgency: URGENCY_OPTIONS[0].label,
      context: flow.contexts[0].label,
      name: "Mariana Alves",
      schedule: flow.schedules[0].label,
      isCold: false,
    });
  });

  it("executa fluxo frio com promo 'sim' e não agenda", () => {
    const flow = FLOWS[1]; // Odonto
    let state = createInitialState(flow.key);

    state = selectAndRespond(
      state,
      flow.interests[1].label,
      flow.interests[1].value
    );

    const coldOption = URGENCY_OPTIONS.find((u) => u.value === "so_pesquisando");
    expect(coldOption).toBeDefined();

    state = selectAndRespond(state, coldOption!.label, coldOption!.value);
    expect(state.stage).toBe("promo");
    expect(state.answers.isCold).toBe(true);
    expect(getProgressIndicator(state)).toBe("Lead Frio");

    const botTexts = state.messages.map((m) => m.text).join("\n");
    expect(botTexts).toContain(flow.coldInfo);
    expect(botTexts).toContain(flow.coldQuestion);

    const simOption = PROMO_OPTIONS.find((p) => p.value === "sim")!;
    state = selectAndRespond(state, simOption.label, simOption.value);

    expect(state.stage).toBe("done");
    expect(state.answers.promo).toBe(simOption.label);
    expect(state.answers.schedule).toBeUndefined();
    expect(state.messages.at(-1)?.text).toContain("lista de promoções");
  });

  it("executa fluxo frio com promo 'não' e encerra sem agendar", () => {
    const flow = FLOWS[2]; // Oficina
    let state = createInitialState(flow.key);

    state = selectAndRespond(
      state,
      flow.interests[0].label,
      flow.interests[0].value
    );

    const coldOption = URGENCY_OPTIONS.find((u) => u.value === "so_pesquisando")!;
    state = selectAndRespond(state, coldOption.label, coldOption.value);
    expect(state.stage).toBe("promo");

    const naoOption = PROMO_OPTIONS.find((p) => p.value === "nao")!;
    state = selectAndRespond(state, naoOption.label, naoOption.value);

    expect(state.stage).toBe("done");
    expect(state.answers.isCold).toBe(true);
    expect(state.answers.promo).toBe(naoOption.label);
    expect(state.answers.schedule).toBeUndefined();
    expect(state.messages.at(-1)?.text).toContain("não agendei horário");
  });

  it("reseta o estado ao trocar de nicho no meio da conversa", () => {
    let state = createInitialState("estetica");
    state = selectAndRespond(
      state,
      FLOWS[0].interests[0].label,
      FLOWS[0].interests[0].value
    );
    expect(state.stage).toBe("urgency");

    state = demoReducer(state, { type: "CHANGE_NICHE", niche: "advocacia" });
    expect(state.niche).toBe("advocacia");
    expect(state.stage).toBe("interest");
    expect(state.typing).toBe(false);
    expect(state.answers).toEqual({ isCold: false });
    expect(state.messages).toHaveLength(1);
    expect(state.messages[0].text).toContain("sigilo");
  });

  it("rejeita nome vazio ou com menos de 2 caracteres", () => {
    const flow = FLOWS[0];
    let state = createInitialState(flow.key);
    state = selectAndRespond(state, flow.interests[0].label, flow.interests[0].value);
    state = selectAndRespond(state, URGENCY_OPTIONS[0].label, URGENCY_OPTIONS[0].value);
    state = selectAndRespond(state, flow.contexts[0].label, flow.contexts[0].value);
    expect(state.stage).toBe("name");

    const emptyAttempt = demoReducer(state, { type: "SUBMIT_NAME", name: "   " });
    expect(emptyAttempt).toBe(state);

    const oneCharAttempt = demoReducer(state, { type: "SUBMIT_NAME", name: " A " });
    expect(oneCharAttempt).toBe(state);
    expect(oneCharAttempt.typing).toBe(false);
    expect(oneCharAttempt.stage).toBe("name");
  });

  it("ignora cliques enquanto typing está ativo", () => {
    const flow = FLOWS[0];
    const initial = createInitialState(flow.key);

    const whileTyping = demoReducer(initial, {
      type: "SELECT_OPTION",
      option: flow.interests[0],
    });
    expect(whileTyping.typing).toBe(true);
    const messageCountWhileTyping = whileTyping.messages.length;

    const duplicateClick = demoReducer(whileTyping, {
      type: "SELECT_OPTION",
      option: flow.interests[1],
    });
    expect(duplicateClick).toBe(whileTyping);
    expect(duplicateClick.messages).toHaveLength(messageCountWhileTyping);
  });
});
