export type HeroNicheId =
  | "estetica"
  | "odonto"
  | "oficina"
  | "imobiliaria"
  | "advocacia";

export type DemoNicheId =
  | HeroNicheId
  | "salao"
  | "ecommerce";

export interface HeroChatMessage {
  id: string;
  sender: "client" | "bot";
  text: string;
  time: string;
  chips?: string[];
}

export interface HeroNicheShowcase {
  id: HeroNicheId;
  label: string;
  contactTitle: string;
  messages: HeroChatMessage[];
  finalBadge: string;
}

export interface VideoSimMessage {
  id: string;
  sender: "client" | "bot";
  text: string;
  time: string;
  atSecond: number;
}

export interface DemoPriceItem {
  service: string;
  range: string;
}

export interface DemoNicheFlow {
  id: DemoNicheId;
  label: string;
  assistantName: string;
  greeting: string;
  interestPrompt: string;
  interests: string[];
  urgencyPrompt: string;
  urgencies: {
    label: string;
    isCold?: boolean;
  }[];
  coldBranch: {
    intro: string;
    priceTable: DemoPriceItem[];
    promoOffer: string;
    promoOptions: string[];
    closingNote: string;
  };
  contextPrompt: string;
  contextOptions: string[];
  namePrompt: string;
  nameSuggestions: string[];
  schedulePrompt: string;
  scheduleOptions: string[];
  estimatedTicket: string;
}

export interface PlanItem {
  id: string;
  name: string;
  subtitle: string;
  monthlyPrice: string;
  setupPrice: string;
  featured: boolean;
  badge?: string;
  ctaLabel: string;
  features: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brand: {
    name: "Reflexsus",
    tagline: "Atendimento, qualificação e agendamento automático no WhatsApp.",
    copyrightOwner: "Reflexsus Automação Comercial",
  },

  whatsapp: {
    // Substitua pelo número com DDI + DDD (ex.: "5511999999999") antes de publicar
    number: "SEU_NUMERO_AQUI",
    displayLabel: "Falar no WhatsApp",
    defaultMessage:
      "Olá! Vi a página da Reflexsus e quero saber como funciona o bot de WhatsApp para minha empresa.",
    buildUrl(customMessage?: string): string {
      const text = encodeURIComponent(customMessage ?? this.defaultMessage);
      const cleanNumber = this.number.replace(/\D/g, "");
      const target = cleanNumber.length >= 10 ? cleanNumber : this.number;
      return `https://wa.me/${target}?text=${text}`;
    },
  },

  navLinks: [
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Demo", href: "#demo" },
    { label: "Prova", href: "#prova" },
    { label: "Planos", href: "#planos" },
    { label: "Dúvidas", href: "#duvidas" },
  ],

  hero: {
    badge: "Responde em 3s • 24h • Sem fidelidade",
    headline:
      "Cliente chamou às 22h de domingo? Atendido e agendado em 30 segundos.",
    subheadline:
      "A Reflexsus qualifica e agenda direto no WhatsApp para clínicas, consultórios e oficinas. Sem custo por conversa.",
    clarification:
      "Primeira resposta em 3 segundos. Qualificação completa e horário marcado na agenda em cerca de 30 segundos.",
    primaryCta: "Falar no WhatsApp",
    secondaryCta: "Testar o bot agora",
    trustChips: [
      "Sem custo por conversa",
      "Configuração em 7 dias",
      "Garantia de 30 dias",
    ],
    floatingCards: {
      responseSpeed: { value: "3s", label: "resposta" },
      availability: { value: "24h", label: "atendendo" },
    },
    rotationIntervalMs: 5000,
    resumeAfterInteractionMs: 12000,
    showcases: [
      {
        id: "estetica",
        label: "Estética",
        contactTitle: "Clínica Lumière Estética",
        finalBadge: "Lead qualificado + Agendado",
        messages: [
          {
            id: "e1",
            sender: "client",
            text: "Oi! Quanto está o botox e vocês têm horário essa semana?",
            time: "22:04",
          },
          {
            id: "e2",
            sender: "bot",
            text: "Olá! Tudo bem? A avaliação facial é personalizada a partir de R$ 1.190. Para agilizar, qual região você gostaria de tratar?",
            time: "22:04",
            chips: ["Terço superior", "Full face", "Preenchimento labial"],
          },
          {
            id: "e3",
            sender: "client",
            text: "Terço superior. Quero fazer ainda esta semana.",
            time: "22:04",
          },
          {
            id: "e4",
            sender: "bot",
            text: "Perfeito, Mariana! Reservei pré-agendamento para Quinta-feira às 16h30 com a Dra. Camila. Confirma?",
            time: "22:05",
          },
        ],
      },
      {
        id: "odonto",
        label: "Odonto",
        contactTitle: "OdontoPrime Especialidades",
        finalBadge: "Lead qualificado + Agendado",
        messages: [
          {
            id: "o1",
            sender: "client",
            text: "Boa noite, meu dente começou a doer agora à noite. Atendem amanhã?",
            time: "22:11",
          },
          {
            id: "o2",
            sender: "bot",
            text: "Boa noite! Temos encaixe de urgência amanhã cedo. É dor aguda ou quebra de restauração/dente?",
            time: "22:11",
            chips: ["Dor aguda", "Quebrou dente", "Avaliação geral"],
          },
          {
            id: "o3",
            sender: "client",
            text: "Dor aguda no molar, não estou conseguindo mastigar.",
            time: "22:11",
          },
          {
            id: "o4",
            sender: "bot",
            text: "Entendido, Rafael. Garanti seu encaixe de urgência amanhã (segunda) às 08h30. Nossa recepção já recebeu seu histórico.",
            time: "22:12",
          },
        ],
      },
      {
        id: "oficina",
        label: "Oficina",
        contactTitle: "AutoCenter Precision",
        finalBadge: "Lead qualificado + Agendado",
        messages: [
          {
            id: "of1",
            sender: "client",
            text: "Preciso fazer revisão de 40 mil km e freio num Corolla 2021.",
            time: "21:48",
          },
          {
            id: "of2",
            sender: "bot",
            text: "Boa noite! Fazemos revisão completa com peças originais. Você prefere deixar o carro no início da manhã ou após o almoço?",
            time: "21:48",
            chips: ["08h00 (manhã)", "13h30 (tarde)"],
          },
          {
            id: "of3",
            sender: "client",
            text: "08h00 na terça-feira. Meu nome é Eduardo.",
            time: "21:48",
          },
          {
            id: "of4",
            sender: "bot",
            text: "Agendado, Eduardo! Box reservado para Terça às 08h00 (Corolla 2021 — revisão 40k + freios). Te esperamos!",
            time: "21:49",
          },
        ],
      },
      {
        id: "imobiliaria",
        label: "Imobiliária",
        contactTitle: "Vértice Imóveis",
        finalBadge: "Lead qualificado + Agendado",
        messages: [
          {
            id: "im1",
            sender: "client",
            text: "Vi o apartamento de 3 quartos no Jardim América. Ainda está disponível?",
            time: "22:18",
          },
          {
            id: "im2",
            sender: "bot",
            text: "Sim, está disponível! Você busca para compra à vista/financiada ou locação? E qual faixa de valor considera?",
            time: "22:18",
            chips: ["Compra financiada", "À vista", "Locação"],
          },
          {
            id: "im3",
            sender: "client",
            text: "Compra financiada até R$ 850 mil. Quero visitar sábado.",
            time: "22:18",
          },
          {
            id: "im4",
            sender: "bot",
            text: "Excelente, Paula! Visita confirmada para Sábado às 10h00 com o corretor Henrique. Enviamos o endereço e ficha técnica.",
            time: "22:19",
          },
        ],
      },
      {
        id: "advocacia",
        label: "Advocacia",
        contactTitle: "Monteiro & Costa Advogados",
        finalBadge: "Lead qualificado + Agendado",
        messages: [
          {
            id: "ad1",
            sender: "client",
            text: "Fui demitido sexta sem receber minhas verbas. Vocês atendem trabalhista?",
            time: "22:27",
          },
          {
            id: "ad2",
            sender: "bot",
            text: "Boa noite! Atendemos sim. Foi demissão sem justa causa e você já tem o termo de rescisão em mãos?",
            time: "22:27",
            chips: ["Sem justa causa", "Pedido de demissão", "Tenho documentos"],
          },
          {
            id: "ad3",
            sender: "client",
            text: "Sem justa causa, tenho o termo e os holerites.",
            time: "22:27",
          },
          {
            id: "ad4",
            sender: "bot",
            text: "Certo, Lucas. Agendei sua consulta de triagem online amanhã às 14h00 com o Dr. Felipe. Pode enviar os documentos por aqui mesmo.",
            time: "22:28",
          },
        ],
      },
    ] satisfies HeroNicheShowcase[],
  },

  videoSim: {
    stripEyebrow: "Simulação em tempo real",
    stripTitle: "Veja o que acontece quando um cliente chama no domingo às 22h04",
    stripSubtitle: "40 segundos do primeiro “oi” até o agendamento confirmado na agenda.",
    triggerLabel: "Assistir simulação (40s)",
    durationSeconds: 40,
    dialogTitle: "Atendimento de domingo às 22h04 — Sem perder o cliente",
    dialogDescription:
      "Simulação em tempo real mostrando como a Reflexsus responde em 3s, qualifica e confirma o horário em 30s.",
    contactHeader: "Clínica Estética • Domingo, 22:04",
    finalCtaLabel: "Quero isso no meu WhatsApp",
    messages: [
      {
        id: "v1",
        sender: "client",
        text: "Oi, boa noite! Vocês fazem limpeza de pele com peeling? Quanto custa e tem horário essa semana?",
        time: "22:04",
        atSecond: 1,
      },
      {
        id: "v2",
        sender: "bot",
        text: "Boa noite! Fazemos sim 😊 Nossa limpeza profunda com peeling de diamante fica a partir de R$ 240. Você busca mais controle de oleosidade, manchas ou renovação geral?",
        time: "22:04",
        atSecond: 5,
      },
      {
        id: "v3",
        sender: "client",
        text: "Controle de oleosidade e algumas manchinhas. Queria ir terça ou quarta se tiver vaga.",
        time: "22:04",
        atSecond: 12,
      },
      {
        id: "v4",
        sender: "bot",
        text: "Ótimo! Esse protocolo é exatamente o que recomendamos para oleosidade e manchas. Qual é o seu nome para eu pré-reservar seu horário?",
        time: "22:04",
        atSecond: 18,
      },
      {
        id: "v5",
        sender: "client",
        text: "Juliana Ribeiro",
        time: "22:05",
        atSecond: 24,
      },
      {
        id: "v6",
        sender: "bot",
        text: "Prazer, Juliana! Tenho horário livre Terça às 15h00 ou Quarta às 18h30. Qual prefere?",
        time: "22:05",
        atSecond: 29,
      },
      {
        id: "v7",
        sender: "client",
        text: "Quarta às 18h30 fica perfeito!",
        time: "22:05",
        atSecond: 34,
      },
      {
        id: "v8",
        sender: "bot",
        text: "Confirmado, Juliana! Quarta-feira às 18h30 — Limpeza + Peeling. Nossa equipe já recebeu seu resumo na agenda. Até lá!",
        time: "22:05",
        atSecond: 37,
      },
    ] satisfies VideoSimMessage[],
  },

  howItWorks: {
    eyebrow: "Como funciona",
    title: "Do zero ao seu WhatsApp agendando sozinho em 7 dias",
    subtitle:
      "Você não precisa programar fluxos nem mexer em ferramentas complexas. Eu cuido da estrutura completa.",
    ctaLabel: "Quero configurar no meu negócio",
    steps: [
      {
        step: "01",
        title: "Eu configuro em 7 dias",
        description:
          "Mapeamos seus serviços, preços, objeções e regras de agenda em uma conversa rápida. Em até 7 dias o fluxo entra no ar no seu número.",
      },
      {
        step: "02",
        title: "Seu cliente chama e é atendido na hora",
        description:
          "Segunda às 14h ou domingo às 22h, quem chama recebe resposta em 3 segundos — com tom natural, respostas objetivas e qualificação.",
      },
      {
        step: "03",
        title: "Você recebe o lead qualificado na agenda",
        description:
          "Em cerca de 30 segundos o cliente sai com nome, interesse, faixa de orçamento e horário confirmados direto na sua agenda.",
      },
    ],
  },

  demo: {
    eyebrow: "Demo interativa",
    title: "Teste o fluxo da Reflexsus no seu segmento agora",
    subtitle:
      "Escolha um dos 7 nichos abaixo e clique nas respostas como se fosse seu cliente. Experimente também escolher “Só pesquisando” para ver o filtro de Lead Frio.",
    operationalHighlights: [
      {
        title: "Responde em 3 segundos",
        description:
          "Sem fila de espera ou mensagem genérica de “retornamos em breve”.",
      },
      {
        title: "Só responde quem chama",
        description:
          "Atendimento 100% receptivo, sem disparo em massa ou spam que queima o número.",
      },
      {
        title: "Transfere para humano quando o cliente pedir",
        description:
          "Se o cliente solicitar falar com uma pessoa ou tiver caso fora do padrão, o bot pausa e avisa sua equipe.",
      },
    ],
    niches: [
      {
        id: "estetica",
        label: "Estética",
        assistantName: "Atendimento Lumière Estética",
        greeting: "Olá! Bem-vinda à Lumière Estética. Em menos de 30s encontro o melhor protocolo e horário para você.",
        interestPrompt: "Qual procedimento você procura hoje?",
        interests: [
          "Botox / Harmonização",
          "Limpeza de pele + Peeling",
          "Depilação a laser",
          "Bioestimulador de colágeno",
        ],
        urgencyPrompt: "Para quando você gostaria de realizar o procedimento?",
        urgencies: [
          { label: "Ainda esta semana" },
          { label: "Nos próximos 15 dias" },
          { label: "Só pesquisando", isCold: true },
        ],
        coldBranch: {
          intro: "Sem problema! Como você está pesquisando valores, segue nossa tabela de referência:",
          priceTable: [
            { service: "Limpeza de pele + Peeling", range: "R$ 240 – R$ 320" },
            { service: "Toxina botulínica (região)", range: "A partir de R$ 1.190" },
            { service: "Bioestimulador de colágeno", range: "R$ 1.850 – R$ 2.400" },
          ],
          promoOffer: "Quer que eu te avise quando abrir condição especial ou pacote mensal desse serviço?",
          promoOptions: ["Sim, pode me avisar de promoções", "Não precisa, obrigado"],
          closingNote: "Perfeito! Deixei seu interesse salvo sem ocupar horário na agenda. Quando decidir, é só chamar por aqui.",
        },
        contextPrompt: "É a sua primeira vez realizando esse procedimento ou já fez antes?",
        contextOptions: [
          "Primeira vez (orçamento médio R$ 800–1.500)",
          "Já fiz antes, quero manutenção",
          "Quero avaliação completa presencial",
        ],
        namePrompt: "Qual é o seu nome completo para eu registrar na ficha?",
        nameSuggestions: ["Mariana Alves", "Camila Ferreira"],
        schedulePrompt: "Tenho esses horários disponíveis. Qual funciona melhor para você?",
        scheduleOptions: ["Quinta-feira às 16h30", "Sexta-feira às 10h00", "Sábado às 09h30"],
        estimatedTicket: "R$ 950 – R$ 1.800",
      },
      {
        id: "odonto",
        label: "Odonto",
        assistantName: "Atendimento OdontoPrime",
        greeting: "Olá! Sou a assistente da OdontoPrime. Vamos organizar sua consulta rapidinho.",
        interestPrompt: "Qual atendimento odontológico você precisa?",
        interests: [
          "Avaliação / Limpeza",
          "Dor ou urgência",
          "Implante / Prótese",
          "Ortodontia / Alinhadores",
        ],
        urgencyPrompt: "Qual a sua urgência para essa consulta?",
        urgencies: [
          { label: "Urgente (hoje ou amanhã)" },
          { label: "Ainda esta semana" },
          { label: "Só pesquisando", isCold: true },
        ],
        coldBranch: {
          intro: "Claro! Separei a faixa de valores dos atendimentos mais procurados na clínica:",
          priceTable: [
            { service: "Consulta + Profilaxia (limpeza)", range: "R$ 220 – R$ 290" },
            { service: "Clareamento consultório", range: "R$ 890 – R$ 1.250" },
            { service: "Implante unitário (avaliação)", range: "Parcelado em até 12x" },
          ],
          promoOffer: "Deseja entrar na lista de aviso para campanhas de check-up preventivo?",
          promoOptions: ["Sim, me avise quando tiver campanha", "Só queria conferir os valores"],
          closingNote: "Combinado! Seu contato ficou registrado como pesquisa. Quando quiser agendar, estou por aqui.",
        },
        contextPrompt: "Você vai utilizar atendimento particular ou algum convênio?",
        contextOptions: [
          "Particular (com parcelamento)",
          "Avaliação com raio-X panorâmico",
          "Encaixe prioritário",
        ],
        namePrompt: "Como posso te chamar para colocar na agenda?",
        nameSuggestions: ["Rafael Souza", "Beatriz Lima"],
        schedulePrompt: "Escolha o melhor horário disponível com o especialista:",
        scheduleOptions: ["Amanhã às 08h30", "Quarta-feira às 14h00", "Sexta-feira às 17h30"],
        estimatedTicket: "R$ 350 – R$ 2.400",
      },
      {
        id: "oficina",
        label: "Oficina",
        assistantName: "Atendimento AutoCenter Precision",
        greeting: "Olá! Aqui é da AutoCenter Precision. Em 30s já reservamos seu box e preparamos o atendimento.",
        interestPrompt: "O que seu veículo precisa hoje?",
        interests: [
          "Revisão preventiva / Troca de óleo",
          "Freios e suspensão",
          "Diagnóstico de luz no painel",
          "Ar-condicionado automotivo",
        ],
        urgencyPrompt: "Quando você pretende trazer o veículo?",
        urgencies: [
          { label: "O quanto antes (esta semana)" },
          { label: "Semana que vem" },
          { label: "Só pesquisando", isCold: true },
        ],
        coldBranch: {
          intro: "Tranquilo! Aqui está nossa estimativa média de mão de obra e pacotes:",
          priceTable: [
            { service: "Troca de óleo sintético + filtros", range: "R$ 320 – R$ 490" },
            { service: "Revisão completa 40 items", range: "A partir de R$ 280" },
            { service: "Diagnóstico computadorizado", range: "R$ 150 (abatido no serviço)" },
          ],
          promoOffer: "Quer receber aviso quando tivermos revisão com alinhamento bonificado?",
          promoOptions: ["Sim, quero receber aviso", "Não, só cotação mesmo"],
          closingNote: "Tudo certo! Não travamos horário na oficina. Quando precisar parar o carro, é só chamar.",
        },
        contextPrompt: "Qual o modelo/ano aproximado e sua disponibilidade para deixar o carro?",
        contextOptions: [
          "Sedã / Hatch 2018+ (deixar o dia todo)",
          "SUV / Picape (manhã)",
          "Carro com problema para rodar (urgente)",
        ],
        namePrompt: "Qual o seu nome para abrir a pré-ordem de serviço?",
        nameSuggestions: ["Eduardo Martins", "Thiago Rocha"],
        schedulePrompt: "Qual horário de entrega no box fica melhor?",
        scheduleOptions: ["Terça às 08h00", "Quinta às 08h30", "Sexta às 13h30"],
        estimatedTicket: "R$ 650 – R$ 1.900",
      },
      {
        id: "imobiliaria",
        label: "Imobiliária",
        assistantName: "Atendimento Vértice Imóveis",
        greeting: "Olá! Sou o assistente da Vértice Imóveis. Vou filtrar exatamente o imóvel ideal e agendar sua visita.",
        interestPrompt: "Qual tipo de imóvel você está buscando?",
        interests: [
          "Apartamento 2 ou 3 quartos",
          "Casa em condomínio",
          "Sala comercial / Loja",
          "Imóvel para locação",
        ],
        urgencyPrompt: "Qual o seu momento de decisão?",
        urgencies: [
          { label: "Quero visitar esta semana" },
          { label: "Mudança nos próximos 60 dias" },
          { label: "Só pesquisando", isCold: true },
        ],
        coldBranch: {
          intro: "Perfeito! Para sua pesquisa inicial, veja a faixa média da região:",
          priceTable: [
            { service: "Apartamentos 2 quartos", range: "R$ 420 mil – R$ 590 mil" },
            { service: "Apartamentos 3 quartos", range: "R$ 680 mil – R$ 950 mil" },
            { service: "Locação residencial", range: "R$ 2.600 – R$ 4.500/mês" },
          ],
          promoOffer: "Quer ser avisado em primeira mão quando entrar oportunidade abaixo do valor de mercado?",
          promoOptions: ["Sim, quero alertas de oportunidade", "Não precisa agora"],
          closingNote: "Anotado! Não agendei visita com corretor por enquanto. Se algum imóvel chamar atenção, me avise.",
        },
        contextPrompt: "Como pretende realizar a operação e qual faixa de orçamento?",
        contextOptions: [
          "Compra financiada (até R$ 850 mil)",
          "Compra à vista / permuta",
          "Locação com seguro-fiança",
        ],
        namePrompt: "Qual é o seu nome para enviar o portfólio e reservar a visita?",
        nameSuggestions: ["Paula Mendes", "Fernando Costa"],
        schedulePrompt: "Quando o corretor pode te receber no imóvel?",
        scheduleOptions: ["Quinta às 17h00", "Sábado às 10h00", "Sábado às 14h30"],
        estimatedTicket: "Comissão / Ticket alto",
      },
      {
        id: "advocacia",
        label: "Advocacia",
        assistantName: "Triagem Monteiro & Costa",
        greeting: "Boa noite! Você está no atendimento inicial do Monteiro & Costa Advogados. Vamos fazer uma triagem rápida.",
        interestPrompt: "Qual área jurídica melhor descreve sua demanda?",
        interests: [
          "Direito Trabalhista",
          "Família / Divórcio / Pensão",
          "Direito do Consumidor / Bancário",
          "Empresarial / Contratos",
        ],
        urgencyPrompt: "Há algum prazo correndo ou audiência próxima?",
        urgencies: [
          { label: "Sim, preciso resolver essa semana" },
          { label: "Quero orientação nos próximos dias" },
          { label: "Só pesquisando", isCold: true },
        ],
        coldBranch: {
          intro: "Compreendido. Para consultas informativas, trabalhamos com tabela orientativa de atendimento:",
          priceTable: [
            { service: "Consulta jurídica de diagnóstico", range: "R$ 250 – R$ 400" },
            { service: "Análise de contrato / rescisão", range: "A partir de R$ 350" },
            { service: "Acompanhamento processual", range: "Sob avaliação de complexidade" },
          ],
          promoOffer: "Posso enviar um guia rápido com os documentos necessários caso decida avançar depois?",
          promoOptions: ["Sim, quero o checklist", "Não precisa, obrigado"],
          closingNote: "Checklist registrado! Assim que decidir iniciar a consulta formal, é só responder aqui.",
        },
        contextPrompt: "Você já possui os documentos principais (contratos, prints ou notificações)?",
        contextOptions: [
          "Sim, já estou com os documentos",
          "Tenho parte deles no celular",
          "Preciso saber o que juntar",
        ],
        namePrompt: "Qual seu nome completo para abertura da ficha de triagem?",
        nameSuggestions: ["Lucas Nogueira", "Patrícia Gomes"],
        schedulePrompt: "Qual horário de atendimento (online ou presencial) prefere?",
        scheduleOptions: ["Amanhã às 11h00", "Amanhã às 15h30", "Quarta às 10h00"],
        estimatedTicket: "Honorários sob consulta",
      },
      {
        id: "salao",
        label: "Salão",
        assistantName: "Studio Belle Hair & Spa",
        greeting: "Oi! Que bom te ver por aqui no Studio Belle. Em 30s já deixamos seu horário garantido.",
        interestPrompt: "Qual serviço você deseja agendar?",
        interests: [
          "Mechas / Coloração",
          "Corte + Escova modelada",
          "Progressiva / Alinhamento",
          "Manicure + Pedicure em gel",
        ],
        urgencyPrompt: "Para quando você precisa do atendimento?",
        urgencies: [
          { label: "Esta semana (tenho evento)" },
          { label: "Próximo fim de semana" },
          { label: "Só pesquisando", isCold: true },
        ],
        coldBranch: {
          intro: "Claro! Veja os valores médios dos nossos serviços mais pedidos:",
          priceTable: [
            { service: "Corte + Tratamento + Escova", range: "R$ 190 – R$ 260" },
            { service: "Mechas / Moreno iluminado", range: "R$ 580 – R$ 920" },
            { service: "Alinhamento sem formol", range: "R$ 320 – R$ 480" },
          ],
          promoOffer: "Quer entrar na lista VIP de horários promocionais de terça e quarta?",
          promoOptions: ["Sim, quero os descontos de terça/quarta", "Agora não, obrigada"],
          closingNote: "Anotado! Quando quiser garantir sua cadeira, é só mandar um oi por aqui.",
        },
        contextPrompt: "Qual o comprimento aproximado do cabelo ou histórico químico recente?",
        contextOptions: [
          "Cabelo médio/longo sem química recente",
          "Retoque de cor/progressiva",
          "Quero avaliação rápida na hora",
        ],
        namePrompt: "Qual é o seu nome para colocarmos na agenda do salão?",
        nameSuggestions: ["Larissa Prado", "Juliana Ribeiro"],
        schedulePrompt: "Temos estes horários livres com nossos especialistas:",
        scheduleOptions: ["Quinta às 14h00", "Sexta às 16h00", "Sábado às 11h00"],
        estimatedTicket: "R$ 220 – R$ 850",
      },
      {
        id: "ecommerce",
        label: "E-commerce",
        assistantName: "Loja Casa & Linha Direta",
        greeting: "Olá! Bem-vindo ao atendimento da Casa & Linha. Vamos agilizar seu pedido ou dúvida em 30s.",
        interestPrompt: "Como posso te ajudar agora?",
        interests: [
          "Orçamento para compra em kit/atacado",
          "Dúvida de medida/compatibilidade",
          "Prazo de entrega expressa",
          "Troca ou pedido em andamento",
        ],
        urgencyPrompt: "Para quando você precisa receber o produto?",
        urgencies: [
          { label: "Compra imediata (quero link hoje)" },
          { label: "Esta semana" },
          { label: "Só pesquisando", isCold: true },
        ],
        coldBranch: {
          intro: "Sem problema! Segue nossa tabela base de kits e frete:",
          priceTable: [
            { service: "Kit Essencial (3 unidades)", range: "R$ 249 (frete grátis)" },
            { service: "Kit Profissional (6 unidades)", range: "R$ 449 (10% OFF no Pix)" },
            { service: "Pedido corporativo (15+ un.)", range: "Sob cotação com desconto" },
          ],
          promoOffer: "Quer que eu te avise quando liberar cupom de frete grátis ou queima de estoque?",
          promoOptions: ["Sim, quero receber o cupom", "Não precisa agora"],
          closingNote: "Combinado! Qualquer dúvida de especificação ou frete, é só chamar.",
        },
        contextPrompt: "Qual o volume do pedido ou CEP aproximado para calcular o envio?",
        contextOptions: [
          "Compra pessoa física (1 a 3 kits)",
          "Compra CNPJ / Lote maior",
          "Quero falar sobre envio no mesmo dia",
        ],
        namePrompt: "Qual é o seu nome para preparar o atendimento/link?",
        nameSuggestions: ["Bruno Teixeira", "Carla Dias"],
        schedulePrompt: "Qual melhor horário para o consultor confirmar o pedido/despacho?",
        scheduleOptions: ["Retorno hoje até 18h", "Amanhã às 09h30", "Amanhã às 14h00"],
        estimatedTicket: "R$ 280 – R$ 1.600",
      },
    ] satisfies DemoNicheFlow[],
  },

  proof: {
    // Troque para `false` quando inserir conversas, depoimentos e métricas reais dos seus clientes
    showExampleBadge: true,
    eyebrow: "Prova de operação",
    title: "Atendimento que responde antes do cliente fechar o WhatsApp",
    subtitle:
      "Estrutura desenhada para capturar leads fora do horário comercial e entregar contatos prontos para fechar.",
    exampleChat: {
      businessName: "Clínica Odontológica Central",
      timeLabel: "Domingo, 22h14 • Conversa completa em 34s",
      outcomeLabel: "Agendado para segunda, 09h00",
      messages: [
        {
          sender: "client" as const,
          text: "Boa noite, vocês fazem lente de contato dental? Queria saber valor e se atendem sábado.",
          time: "22:14",
        },
        {
          sender: "bot" as const,
          text: "Boa noite! Fazemos sim. O planejamento depende da quantidade de dentes, a partir de R$ 1.450 por elemento em porcelana. Você busca avaliação estética completa ou ajuste em 1–2 dentes?",
          time: "22:14",
        },
        {
          sender: "client" as const,
          text: "Seriam 6 dentes superiores. Quero passar em avaliação.",
          time: "22:14",
        },
        {
          sender: "bot" as const,
          text: "Perfeito! Tenho vaga amanhã (segunda) às 09h00 ou sábado às 10h30. Qual prefere e qual seu nome?",
          time: "22:14",
        },
        {
          sender: "client" as const,
          text: "Segunda 09h00. Rodrigo Almeida.",
          time: "22:15",
        },
        {
          sender: "bot" as const,
          text: "Confirmado, Rodrigo! Segunda às 09h00 com o Dr. Marcelo. Endereço e lembrete já enviados.",
          time: "22:15",
        },
      ],
    },
    testimonial: {
      quote:
        "Antes da Reflexsus, quem mandava mensagem depois das 19h ou no fim de semana esfriava até segunda de manhã. Hoje a recepção abre o WhatsApp na segunda com avaliações já confirmadas na agenda e histórico completo de cada paciente.",
      authorName: "Dra. Renata Vasconcelos",
      role: "Diretora Clínica",
      company: "Clínica Odonto & Estética (Operação modelo)",
      beforeAfter: "De 4h de fila no fim de semana para resposta em 3s e agenda preenchida na segunda.",
    },
    metrics: [
      {
        id: "conversations",
        value: 1420,
        suffix: "+",
        label: "Conversas atendidas no mês",
        detail: "100% respondidas em até 3 segundos, 24h por dia",
      },
      {
        id: "leads",
        value: 386,
        suffix: "",
        label: "Leads qualificados",
        detail: "Com interesse, urgência e contexto preenchidos",
      },
      {
        id: "appointments",
        value: 194,
        suffix: "",
        label: "Agendamentos confirmados",
        detail: "Direto na agenda sem intervenção manual inicial",
      },
    ],
  },

  comparison: {
    eyebrow: "Comparativo direto",
    title: "Por que a Reflexsus substitui ferramentas complicadas",
    subtitle:
      "Sem cobrança surpresa por conversa iniciada e sem meses perdidos tentando montar fluxos sozinho.",
    traditionalHeader: "Plataformas tradicionais de atendimento",
    reflexsusHeader: "Reflexsus",
    rows: [
      {
        criterion: "Preço mensal fixo",
        reflexsus: "A partir de R$ 297/mês fixos",
        traditional: "Mensalidade base + adicionais por módulo",
      },
      {
        criterion: "Custo por conversa",
        reflexsus: "Zero (atendimentos ilimitados)",
        traditional: "Cobrança extra por conversa ou sessão",
      },
      {
        criterion: "Equipe necessária",
        reflexsus: "Funciona sozinho ou apoiando 1 atendente",
        traditional: "Exige operador para configurar e manter",
      },
      {
        criterion: "Tempo de resposta",
        reflexsus: "3 segundos, 24h (inclui domingos)",
        traditional: "Depende da fila ou horário comercial",
      },
      {
        criterion: "Prazo de setup",
        reflexsus: "Entregue pronto em até 7 dias",
        traditional: "30 a 60 dias de implantação ou “faça você mesmo”",
      },
      {
        criterion: "Suporte",
        reflexsus: "Direto no WhatsApp com quem configurou",
        traditional: "Chamados por ticket e fila de atendimento",
      },
    ],
    roiCard: {
      headline: "1 cliente recuperado por mês já paga a mensalidade.",
      description:
        "Se um único paciente de clínica, revisão de oficina ou consulta agendada às 22h de domingo fechar com você, o investimento do mês inteiro já voltou.",
    },
  },

  plans: {
    eyebrow: "Planos transparentes",
    title: "Preço fixo mensal, sem taxa escondida por mensagem",
    subtitle:
      "Escolha o nível de automação ideal para o volume atual do seu negócio.",
    seal: "Sem custo por conversa • Garantia de 30 dias • Cancelamento mensal",
    items: [
      {
        id: "essencial",
        name: "Essencial",
        subtitle: "Para quem precisa parar de perder clientes fora do horário.",
        monthlyPrice: "R$ 297",
        setupPrice: "Setup único R$ 997",
        featured: false,
        ctaLabel: "Escolher Essencial",
        features: [
          "1 número de WhatsApp conectado",
          "Resposta em 3s e atendimento 24h",
          "Qualificação de interesse, urgência e nome",
          "Encaminhamento do resumo para sua equipe",
          "Filtro automático de Lead Frio (só pesquisando)",
          "Suporte direto via WhatsApp",
        ],
      },
      {
        id: "profissional",
        name: "Profissional",
        subtitle: "O equilíbrio completo entre qualificação e agenda cheia.",
        monthlyPrice: "R$ 497",
        setupPrice: "Setup único R$ 1.497",
        featured: true,
        badge: "Mais escolhido",
        ctaLabel: "Escolher Profissional",
        features: [
          "Tudo do plano Essencial incluso",
          "Agendamento automático integrado à agenda",
          "Múltiplos serviços e regras por profissional",
          "Confirmação e lembrete de horário agendado",
          "Transferência inteligente para atendente humano",
          "Ajustes mensais de script inclusos",
        ],
      },
      {
        id: "premium",
        name: "Premium",
        subtitle: "Para operações com múltiplos setores ou alto fluxo diário.",
        monthlyPrice: "R$ 797",
        setupPrice: "Setup único R$ 1.997",
        featured: false,
        ctaLabel: "Escolher Premium",
        features: [
          "Tudo do plano Profissional incluso",
          "Até 3 unidades ou setores independentes",
          "Integração com CRM ou planilha em tempo real",
          "Follow-up automático de orçamentos em aberto",
          "Suporte prioritário no mesmo dia",
          "Suporte para transição à API oficial se necessário",
        ],
      },
    ] satisfies PlanItem[],
  },

  faq: {
    eyebrow: "Dúvidas frequentes",
    title: "Respostas diretas, sem letras miúdas",
    items: [
      {
        id: "bloqueio",
        question: "Meu número pode ser bloqueado?",
        answer:
          "Usamos conexão não oficial, então o risco existe, mas é baixo quando operado do jeito certo: o bot só responde quem chama primeiro e nunca faz disparos em massa. Se o seu volume crescer muito, fazemos a migração para a API oficial do WhatsApp.",
      },
      {
        id: "atendente",
        question: "Já tenho atendente, preciso?",
        answer:
          "Sim, eles trabalham em conjunto. O bot filtra curiosos, responde em 3s e coleta nome, interesse e horário — sua equipe foca só em quem já chega qualificado para fechar, além de não perder clientes à noite e aos domingos.",
      },
      {
        id: "sumir",
        question: "E se você sumir?",
        answer:
          "Os dados dos seus leads, o seu número e a documentação dos fluxos ficam com você. Não há fidelidade: caso decida cancelar, o seu WhatsApp continua funcionando normalmente como antes.",
      },
      {
        id: "custo",
        question: "Quanto custa?",
        answer:
          "O plano mais escolhido (Profissional) custa R$ 497/mês fixos, com setup único de R$ 1.497 e zero custo por conversa. Também temos o Essencial por R$ 297/mês e o Premium por R$ 797/mês.",
      },
    ] satisfies FaqItem[],
  },

  guarantee: {
    eyebrow: "Garantia de 30 dias + Contato",
    headline: "Se no 1º mês o bot não qualificar 20 leads, devolvo sua mensalidade.",
    criterion: "Lead qualificado = contato com interesse, urgência e horário preenchidos.",
    slots: {
      remaining: 2,
      total: 4,
      label: "Vagas para implantação este mês",
      note: "Limito a 4 novos setups por mês para entregar tudo configurado em 7 dias.",
    },
    formTitle: "Agende uma conversa rápida ou peça sua implantação",
    formSubtitle: "Preencha em 20 segundos. Respondo pessoalmente no seu WhatsApp.",
    businessTypes: [
      "Clínica de Estética",
      "Odontologia / Consultório",
      "Oficina Mecânica / AutoCenter",
      "Imobiliária / Corretor",
      "Escritório de Advocacia",
      "Salão de Beleza / Barbearia",
      "E-commerce / Loja",
      "Outro segmento",
    ],
  },
} as const;
