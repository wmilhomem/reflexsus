// EXEMPLO: substituir por dados reais do cliente

export type Option = {
  label: string;
  value: string;
};

export type Flow = {
  key: string;
  label: string;
  business: string;
  intro: string;
  interests: Option[];
  contexts: Option[];
  schedules: Option[];
  coldInfo: string;
  coldQuestion: string;
};

export const URGENCY_OPTIONS: Option[] = [
  { label: "Essa semana", value: "essa_semana" },
  { label: "Esse mês", value: "esse_mes" },
  { label: "Só pesquisando", value: "so_pesquisando" },
];

export const PROMO_OPTIONS: Option[] = [
  { label: "Sim, me avise de promoção", value: "sim" },
  { label: "Não, obrigado", value: "nao" },
];

export const FLOWS: Flow[] = [
  {
    key: "estetica",
    label: "Estética",
    business: "Clínica Bella",
    intro:
      "Olá! Sou o Reflexsus da Clínica Bella. Em menos de 30s eu tiro sua dúvida e já reservo sua avaliação. Qual procedimento você procura?",
    interests: [
      { label: "Toxina botulínica (Botox)", value: "botox" },
      { label: "Limpeza de pele + Peeling", value: "limpeza_peeling" },
      { label: "Bioestimulador de colágeno", value: "bioestimulador" },
    ],
    contexts: [
      { label: "Primeira vez • faixa R$ 800 a R$ 1.500", value: "primeira_vez_800_1500" },
      { label: "Manutenção • já fiz antes", value: "manutencao" },
      { label: "Protocolo completo • acima de R$ 2.000", value: "protocolo_2000" },
    ],
    schedules: [
      { label: "Horário: terça às 14h", value: "terca_14h" },
      { label: "Horário: quinta às 16h30", value: "quinta_16h30" },
      { label: "Horário: sábado às 10h", value: "sabado_10h" },
    ],
    coldInfo:
      "Tabela de referência Clínica Bella: Limpeza + Peeling a partir de R$ 240 • Botox por região a partir de R$ 1.190 • Bioestimulador a partir de R$ 1.850.",
    coldQuestion: "Quer que eu te avise quando tiver promoção?",
  },
  {
    key: "odonto",
    label: "Odonto",
    business: "OdontoPrime",
    intro:
      "Olá! Sou o Reflexsus da OdontoPrime. Consigo encaixar ou agendar sua consulta direto por aqui. Qual atendimento você precisa hoje?",
    interests: [
      { label: "Dor de dente / Urgência", value: "urgencia_dor" },
      { label: "Avaliação + Limpeza completa", value: "avaliacao_limpeza" },
      { label: "Implante ou Lente dental", value: "implante_lente" },
    ],
    contexts: [
      { label: "Particular • parcelamento em até 12x", value: "particular_12x" },
      { label: "Inclui raio-X panorâmico na clínica", value: "com_raiox" },
      { label: "Plano de tratamento estético completo", value: "estetico_completo" },
    ],
    schedules: [
      { label: "Horário: segunda às 08h30", value: "segunda_08h30" },
      { label: "Horário: terça às 14h", value: "terca_14h" },
      { label: "Horário: sexta às 17h30", value: "sexta_17h30" },
    ],
    coldInfo:
      "Tabela de referência OdontoPrime: Consulta + Profilaxia R$ 220 • Clareamento em consultório R$ 950 • Avaliação para implantes com parcelamento em até 12x.",
    coldQuestion: "Quer que eu te avise quando tiver promoção?",
  },
  {
    key: "oficina",
    label: "Oficina",
    business: "AutoCenter Sul",
    intro:
      "Olá! Sou o Reflexsus da AutoCenter Sul. Já deixo seu box reservado e a pré-ordem aberta em segundos. O que seu carro precisa?",
    interests: [
      { label: "Revisão preventiva + troca de óleo", value: "revisao_oleo" },
      { label: "Freios, suspensão ou alinhamento", value: "freios_suspensao" },
      { label: "Luz no painel / Diagnóstico", value: "diagnostico" },
    ],
    contexts: [
      { label: "Hatch ou Sedã 2018+ • deixar às 08h", value: "hatch_seda" },
      { label: "SUV ou Picape • faixa R$ 900 a R$ 2.200", value: "suv_picape" },
      { label: "Veículo com barulho ou falha imediata", value: "falha_imediata" },
    ],
    schedules: [
      { label: "Horário: terça às 14h", value: "terca_14h" },
      { label: "Horário: quarta às 08h", value: "quarta_08h" },
      { label: "Horário: sexta às 09h30", value: "sexta_09h30" },
    ],
    coldInfo:
      "Tabela de referência AutoCenter Sul: Troca de óleo sintético + filtros a partir de R$ 340 • Revisão 40 itens R$ 280 • Scanner eletrônico R$ 150 (abatido no serviço).",
    coldQuestion: "Quer que eu te avise quando tiver promoção?",
  },
  {
    key: "imobiliaria",
    label: "Imobiliária",
    business: "Casa Viva",
    intro:
      "Olá! Sou o Reflexsus da Casa Viva. Vou filtrar as melhores opções no seu perfil e agendar a visita com o corretor. O que você busca?",
    interests: [
      { label: "Apartamento de 2 ou 3 quartos", value: "apartamento" },
      { label: "Casa em condomínio fechado", value: "casa_condominio" },
      { label: "Imóvel para locação residencial", value: "locacao" },
    ],
    contexts: [
      { label: "Zona Sul / Centro • até R$ 650 mil (financiado)", value: "ate_650k" },
      { label: "Bairro nobre • R$ 700 mil a R$ 1,2 mi", value: "700k_1_2m" },
      { label: "Locação • faixa R$ 2.800 a R$ 4.500/mês", value: "locacao_2800_4500" },
    ],
    schedules: [
      { label: "Horário: terça às 14h", value: "terca_14h" },
      { label: "Horário: quinta às 17h", value: "quinta_17h" },
      { label: "Horário: sábado às 10h30", value: "sabado_10h30" },
    ],
    coldInfo:
      "Faixa média Casa Viva: Aptos 2 quartos a partir de R$ 440 mil • 3 quartos entre R$ 680 mil e R$ 980 mil • Locação residencial a partir de R$ 2.600/mês.",
    coldQuestion: "Quer que eu te avise quando tiver promoção?",
  },
  {
    key: "advocacia",
    label: "Advocacia",
    business: "Advocacia Prado",
    intro:
      "Olá! Sou o Reflexsus da Advocacia Prado. Seu atendimento inicial é tratado com sigilo absoluto desde a primeira mensagem. Qual é a sua demanda?",
    interests: [
      { label: "Direito Trabalhista / Rescisão", value: "trabalhista" },
      { label: "Família / Divórcio / Pensão", value: "familia" },
      { label: "Consumidor / Bancário / Contratos", value: "consumidor" },
    ],
    contexts: [
      { label: "Já possuo documentos e quero consulta sigilosa", value: "com_documentos" },
      { label: "Tenho prazo ou notificação recente em curso", value: "prazo_em_curso" },
      { label: "Caso empresarial ou análise contratual", value: "empresarial" },
    ],
    schedules: [
      { label: "Horário: terça às 14h", value: "terca_14h" },
      { label: "Horário: quarta às 11h", value: "quarta_11h" },
      { label: "Horário: sexta às 15h30", value: "sexta_15h30" },
    ],
    coldInfo:
      "Referência Advocacia Prado (atendimento sigiloso): Consulta de diagnóstico jurídico a partir de R$ 280 • Análise contratual a partir de R$ 390 • Honorários sob avaliação.",
    coldQuestion: "Quer que eu te avise quando tiver promoção?",
  },
  {
    key: "salao",
    label: "Salão",
    business: "Studio Lume",
    intro:
      "Olá! Sou o Reflexsus do Studio Lume. Em poucos cliques garanto seu horário com nossos especialistas. Qual serviço você quer fazer?",
    interests: [
      { label: "Mechas / Morena iluminada", value: "mechas" },
      { label: "Corte + Tratamento + Escova", value: "corte_escova" },
      { label: "Alinhamento / Progressiva sem formol", value: "alinhamento" },
    ],
    contexts: [
      { label: "Cabelo médio/longo • orçamento R$ 300 a R$ 700", value: "medio_longo" },
      { label: "Retoque de raiz ou manutenção de cor", value: "retoque" },
      { label: "Preparação para evento / dia da noiva", value: "evento" },
    ],
    schedules: [
      { label: "Horário: terça às 14h", value: "terca_14h" },
      { label: "Horário: sexta às 15h", value: "sexta_15h" },
      { label: "Horário: sábado às 11h", value: "sabado_11h" },
    ],
    coldInfo:
      "Tabela de referência Studio Lume: Corte + Escova R$ 210 • Alinhamento sem formol a partir de R$ 340 • Mechas personalizadas a partir de R$ 590.",
    coldQuestion: "Quer que eu te avise quando tiver promoção?",
  },
  {
    key: "ecommerce",
    label: "E-commerce",
    business: "Loja Reflex",
    intro:
      "Olá! Sou o Reflexsus da Loja Reflex. Separo seu pedido ou orçamento com cálculo de frete em segundos. Como posso ajudar?",
    interests: [
      { label: "Compra em kit com desconto", value: "kit_desconto" },
      { label: "Pedido corporativo / Atacado", value: "atacado" },
      { label: "Envio expresso hoje mesmo", value: "envio_expresso" },
    ],
    contexts: [
      { label: "Pedido entre R$ 250 e R$ 600 (pessoa física)", value: "pf_250_600" },
      { label: "Lote CNPJ acima de R$ 1.500", value: "cnpj_1500" },
      { label: "Entrega expressa na capital / região", value: "entrega_capital" },
    ],
    schedules: [
      { label: "Horário: terça às 14h", value: "terca_14h" },
      { label: "Horário: hoje às 17h30 (retorno)", value: "hoje_17h30" },
      { label: "Horário: amanhã às 09h30", value: "amanha_09h30" },
    ],
    coldInfo:
      "Tabela de referência Loja Reflex: Kit Essencial (3 un.) R$ 249 • Kit Pro (6 un.) R$ 449 com 10% no Pix • Pedidos CNPJ a partir de 15 un. com frete bonificado.",
    coldQuestion: "Quer que eu te avise quando tiver promoção?",
  },
];
