export interface ServiceItem {
  id: string;
  code: string;
  kanjiTag: string;
  title: string;
  audience: string;
  description: string;
  deliverables: string[];
  outcomeMetric: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: "Web" | "Apps" | "Automação";
  year: string;
  isIllustrative: boolean;
  oneLiner: string;
  impact: string;
  challenge: string;
  solution: string;
  role: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brand: "ramon.dev",
  author: "Ramon Correia",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://ramon.dev",
  title: "ramon.dev | Desenvolvimento Web, Apps e Automações Sob Medida",
  description:
    "Portfólio de Ramon (ramon.dev): desenvolvedor formado em ADS com MBA em Business Analyst. Sites de alta performance, aplicativos personalizados e automações para empresas.",
  whatsappNumber: "5511984721936",
  whatsappDisplay: "+55 (11) 98472-1936",
  whatsappMessage:
    "Olá Ramon! Vim pelo site ramon.dev e gostaria de conversar sobre um projeto ou oportunidade.",
  email: "contato@ramon.dev",
  linkedinUrl: "https://linkedin.com/in/ramon-dev",
  githubUrl: "https://github.com/ramon-dev",
  location: "Brasil · Atendimento Remoto Global",
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage || SITE_CONFIG.whatsappMessage,
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
}

export const HERO_DATA = {
  eyebrow: "Engenharia de Software & Visão de Negócios",
  headline: "Código preciso para eliminar gargalos reais.",
  aeoSummary:
    "ramon.dev é o portfólio de Ramon, desenvolvedor formado em Análise e Desenvolvimento de Sistemas com MBA em Business Analyst, especializado em sites de alta performance, aplicativos sob medida e automações inteligentes para empresas e uso pessoal.",
  primaryCta: "Falar no WhatsApp",
  secondaryCta: "Explorar Projetos",
  metrics: [
    { value: "ADS + MBA", label: "Tecnologia e Business Analyst" },
    { value: "< 1.4s", label: "Meta de carregamento LCP" },
    { value: "100%", label: "Foco em resultado mensurável" },
  ],
};

export const PAIN_POINTS = [
  {
    code: "01",
    title: "Planilhas e processos manuais drenando horas",
    detail:
      "Equipes perdem turnos inteiros copiando dados entre sistemas, gerando retrabalho e erros operacionais que travam o crescimento.",
  },
  {
    code: "02",
    title: "Sites lentos que afastam clientes qualificados",
    detail:
      "Páginas genéricas demoram para abrir no celular, falham no Google e não conduzem o visitante até o contato comercial.",
  },
  {
    code: "03",
    title: "Software desconectado da estratégia do negócio",
    detail:
      "Soluções construídas sem leitura de processos custam caro para manter e não resolvem a dor central da operação.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "web",
    code: "I",
    kanjiTag: "WEB",
    title: "Desenvolvimento Web de Alta Performance",
    audience: "Empresas, marcas pessoais e produtos digitais",
    description:
      "Landing pages, portais corporativos e aplicações web em Next.js com arquitetura limpa, SEO técnico avançado e carregamento instantâneo no celular.",
    deliverables: [
      "Arquitetura Next.js + TypeScript",
      "SEO técnico, Schema JSON-LD e Core Web Vitals",
      "Design responsivo mobile-first e acessível",
    ],
    outcomeMetric: "Mais conversão orgânica e presença digital profissional",
  },
  {
    id: "apps",
    code: "II",
    kanjiTag: "APP",
    title: "Aplicativos Personalizados",
    audience: "Operações em campo, startups e uso pessoal",
    description:
      "Aplicações móveis e web apps sob medida desenhados para o fluxo real de quem usa — sem recursos inchados, com foco em velocidade e clareza.",
    deliverables: [
      "Interfaces táteis pensadas para uso diário",
      "Integração com APIs, autenticação e bancos modernos",
      "Painéis de controle e acompanhamento em tempo real",
    ],
    outcomeMetric: "Adoção rápida pela equipe e menos fricção operacional",
  },
  {
    id: "automacoes",
    code: "III",
    kanjiTag: "AUTO",
    title: "Automações Inteligentes de Fluxos",
    audience: "Negócios com rotinas repetitivas e múltiplos canais",
    description:
      "Integração entre WhatsApp, CRMs, ERPs, planilhas e APIs para executar tarefas automaticamente com rastreabilidade e redução drástica de erro humano.",
    deliverables: [
      "Orquestração de webhooks, APIs e rotinas agendadas",
      "Robôs de triagem, relatórios e alertas automáticos",
      "Monitoramento de falhas e logs auditáveis",
    ],
    outcomeMetric: "Economia direta de horas semanais da operação",
  },
  {
    id: "solucoes",
    code: "IV",
    kanjiTag: "SOB MEDIDA",
    title: "Soluções Digitais & Business Analysis",
    audience: "Empreendedores e times técnicos",
    description:
      "Mapeamento de gargalos, definição de escopo enxuto (MVP) e construção de ferramentas internas para uso pessoal ou empresarial.",
    deliverables: [
      "Diagnóstico de processos com visão de Business Analyst",
      "Prototipagem funcional e priorização por retorno",
      "Código documentado pronto para evoluir com sua equipe",
    ],
    outcomeMetric: "Investimento direcionado ao que gera impacto real",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "vertice-logistica",
    code: "01",
    title: "Vértice Painel Logístico",
    category: "Web",
    year: "2026",
    isIllustrative: true,
    oneLiner:
      "Portal web de rastreamento de entregas e gestão de SLA para transportadora regional.",
    impact: "−38% no tempo de resposta ao cliente",
    challenge:
      "A operação consultava quatro planilhas diferentes para informar o status de cargas, gerando atrasos no atendimento.",
    solution:
      "Aplicação web em Next.js centralizando status de rotas, alertas de atraso e consulta pública por código de pedido.",
    role: "Arquitetura Full-Stack, UX e Modelagem de Processos",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    liveUrl: "https://ramon.dev/#projetos",
    repoUrl: "https://github.com/ramon-dev",
  },
  {
    id: "pulso-clinico",
    code: "02",
    title: "Pulso Agenda Clínica",
    category: "Apps",
    year: "2026",
    isIllustrative: true,
    oneLiner:
      "Aplicativo mobile-first de agendamento, triagem rápida e lembretes para clínicas odontológicas.",
    impact: "−29% de faltas em consultas confirmadas",
    challenge:
      "Pacientes esqueciam retornos e a recepção gastava mais de 3 horas por dia confirmando horários manualmente.",
    solution:
      "Web App instalável (PWA) com confirmação em um toque, fila de encaixe inteligente e visão diária simplificada.",
    role: "Product Discovery, Frontend Mobile-First e Integrações",
    stack: ["React", "Next.js", "PWA", "API WhatsApp"],
    liveUrl: "https://ramon.dev/#projetos",
    repoUrl: "https://github.com/ramon-dev",
  },
  {
    id: "fluxo-fiscal",
    code: "03",
    title: "Fluxo Conciliação Fiscal",
    category: "Automação",
    year: "2025",
    isIllustrative: true,
    oneLiner:
      "Pipeline automatizado de leitura de notas fiscais, validação de divergências e envio para ERP.",
    impact: "14h semanais economizadas no financeiro",
    challenge:
      "Conferência manual de XMLs de fornecedores causava lançamentos duplicados e atrasos no fechamento mensal.",
    solution:
      "Automação orientada a eventos que extrai dados fiscais, cruza pedidos de compra e dispara alertas no WhatsApp apenas em exceções.",
    role: "Análise de Negócios, Engenharia de Automação e Webhooks",
    stack: ["Node.js", "TypeScript", "n8n / Webhooks", "REST APIs"],
    liveUrl: "https://ramon.dev/#projetos",
    repoUrl: "https://github.com/ramon-dev",
  },
  {
    id: "atelier-kura",
    code: "04",
    title: "Kura Marcenaria & Orçamentos",
    category: "Web",
    year: "2025",
    isIllustrative: true,
    oneLiner:
      "Site institucional de alta conversão com simulador guiado de briefing para móveis planejados.",
    impact: "+46% em pedidos de orçamento qualificados",
    challenge:
      "Leads chegavam pelo WhatsApp sem medidas ou referências, exigindo longas trocas de mensagens antes da proposta.",
    solution:
      "Landing page ultrarrápida com qualificação prévia de ambiente, estilo e faixa de prazo enviada pronta para o WhatsApp.",
    role: "Design System, Copy SEO/AEO e Desenvolvimento Frontend",
    stack: ["Next.js", "Tailwind CSS", "Anime.js", "SEO/AEO"],
    liveUrl: "https://ramon.dev/#projetos",
    repoUrl: "https://github.com/ramon-dev",
  },
];

export const ABOUT_DATA = {
  heading: "Ramon Correia",
  role: "Desenvolvedor Full-Stack & Business Analyst",
  paragraphs: [
    "Olá! Meu nome é Ramon, tenho 27 anos e sou um entusiasta de tecnologia focado em transformar problemas complexos em soluções digitais eficientes.",
    "Com graduação em Análise e Desenvolvimento de Sistemas e MBA em Business Analyst, uno a capacidade técnica de construção de software à visão estratégica de negócios. Acredito que o código só tem valor real quando resolve uma dor específica, otimiza um processo ou gera resultados mensuráveis.",
    "Ajudo empresas e empreendedores a eliminarem gargalos operacionais por meio de sites de alta performance, aplicativos personalizados e automações inteligentes de fluxos de trabalho.",
  ],
  credentials: [
    {
      label: "Formação Base",
      value: "Análise e Desenvolvimento de Sistemas",
    },
    {
      label: "Especialização",
      value: "MBA em Business Analyst",
    },
    {
      label: "Atuação",
      value: "Projetos Freelance & Oportunidades Tech",
    },
  ],
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Diagnóstico",
    description:
      "Conversa direta no WhatsApp para mapear o gargalo, entender a regra de negócio e definir o objetivo mensurável.",
  },
  {
    number: "02",
    title: "Arquitetura & Escopo",
    description:
      "Desenho da solução enxuta com prazo claro, stack adequada e foco no que entrega valor mais rápido.",
  },
  {
    number: "03",
    title: "Construção Iterativa",
    description:
      "Desenvolvimento limpo com prévia navegável em ambiente de homologação para você acompanhar cada avanço.",
  },
  {
    number: "04",
    title: "Publicação & Evolução",
    description:
      "Deploy otimizado na Vercel ou infraestrutura definida, com validação de performance, SEO e suporte inicial.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Que tipo de projetos a ramon.dev desenvolve?",
    answer:
      "Desenvolvo sites de alta performance, aplicativos web e mobile personalizados, automações de fluxos de trabalho e ferramentas digitais sob medida para empresas, empreendedores ou uso pessoal.",
  },
  {
    question: "Você atende apenas empresas ou também projetos pessoais?",
    answer:
      "Atendo ambos. Desde empresas que precisam eliminar gargalos operacionais até profissionais e pessoas físicas que buscam um site, app ou automação específica para sua rotina.",
  },
  {
    question: "Você também está aberto a oportunidades para recrutadores?",
    answer:
      "Sim. Além de projetos sob demanda, avalio oportunidades em equipes de tecnologia onde eu possa unir engenharia de software e visão estratégica de Business Analyst.",
  },
  {
    question: "Como funciona o orçamento e o prazo de um projeto?",
    answer:
      "Após uma conversa inicial pelo WhatsApp, mapeio o escopo exato e envio uma proposta transparente com entregas, prazo estimado e valor fechado antes de iniciar o código.",
  },
  {
    question: "Os sites já vêm otimizados para celular e Google (SEO)?",
    answer:
      "Sim. Todos os projetos são construídos com abordagem mobile-first, HTML semântico, carregamento rápido e estrutura de SEO/AEO preparada para buscadores e mecanismos de IA.",
  },
  {
    question: "Qual é o diferencial de unir ADS com MBA em Business Analyst?",
    answer:
      "Permite traduzir problemas reais de negócio em software enxuto. Em vez de apenas programar telas, estruturo soluções que reduzem retrabalho e geram resultado mensurável.",
  },
];
