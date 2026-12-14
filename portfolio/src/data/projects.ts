import type { Project } from "@/types/content";

/**
 * Projetos. `featured: true` vira uma "pasta" na pilha principal (ordem do array).
 * Os demais aparecem só como pasta na hero, abrindo o link do projeto. Imagens em /public/images/projects.
 *
 * Nos projetos principais, os três blocos da nota amarela são sempre
 * Problema → Arquitetura → Decisões técnicas, lidos do README de cada repositório.
 */
export const projects: Project[] = [
  {
    slug: "docanalyzer",
    name: "DocAnalyzer",
    tab: "IA aplicada",
    heading: "Análise de processos e documentos com IA, sem tirar a decisão do profissional.",
    summary:
      "Plataforma que recebe os PDFs de um processo, analisa cada documento com IA e consolida tudo em resumo, pontos de atenção e um chat com o contexto daquele processo. A revisão e a palavra final continuam com quem entende do assunto.",
    features: [
      { title: "Problema", detail: "Ler lote de PDF por PDF é lento, e uma IA que decide sozinha não serve a quem responde pelo processo." },
      { title: "Arquitetura", detail: "Monorepo Next.js + NestJS, Prisma e PostgreSQL, com upload saindo do ciclo HTTP por filas Redis/BullMQ." },
      { title: "Decisões técnicas", detail: "Gemini isolada atrás de AiService/GeminiProvider, Argon2 com JWT em cookie HttpOnly e propriedade do dado validada no backend." },
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ", "Gemini API", "Docker", "Jest"],
    links: { code: "https://github.com/AndersonMeloo/docAnalyzer" },
    featured: true,
  },
  {
    slug: "system-design",
    name: "System Design",
    tab: "System Design",
    heading: "Aulas animadas e narradas de System Design, com avanço por acerto.",
    summary:
      "Trilha com 17 módulos e 72 aulas em que cada conceito de sistema distribuído vira uma cena animada, narrada em português. Construí para acompanhar o Curso Completo de System Design, do Augusto Galego, que estou fazendo.",
    features: [
      { title: "Problema", detail: "Conceito de sistema distribuído lido no texto não gruda: falta ver o dado se movendo entre as peças." },
      { title: "Arquitetura", detail: "Cada aula é uma lista de etapas declarativas, e um motor de cenas em SVG anima nós, ligações e pacotes entre elas." },
      { title: "Decisões técnicas", detail: "Narração pela Web Speech API do próprio navegador, progresso no localStorage e exercício travando a aula seguinte." },
    ],
    tech: ["React", "TypeScript", "Vite", "Framer Motion", "Web Speech API", "SVG", "localStorage"],
    image: { src: "/images/projects/SystemDesign.png", alt: "Tela inicial do System Design: plano de voo, progresso e os módulos" },
    links: {
      code: "https://github.com/AndersonMeloo/SystemDesign",
      live: "https://systemdesign-eta.vercel.app/",
    },
    featured: true,
  },
  {
    slug: "post-automation",
    name: "Post Automation",
    tab: "Automação",
    heading: "Publicação de vídeos curtos no automático, do upload ao agendamento.",
    summary:
      "SaaS que automatiza a publicação de Shorts no YouTube: o vídeo entra, o backend cuida da fila, publica na hora certa e o painel mostra o que foi ao ar, com métricas, planos e cobrança recorrente.",
    features: [
      { title: "Problema", detail: "Publicar em escala vira trabalho manual: subir arquivo, lembrar do horário e conferir post a post." },
      { title: "Arquitetura", detail: "API NestJS com Prisma e PostgreSQL, painel Next.js e um microsserviço FastAPI que processa vídeo fora do fluxo, puxando job de fila Redis/RQ." },
      { title: "Decisões técnicas", detail: "Transcrição local com faster-whisper, sem API paga; Google APIs com Passport e JWT no canal; Stripe por webhook na cobrança." },
    ],
    tech: ["NestJS", "Prisma", "PostgreSQL", "Stripe", "Google APIs", "JWT", "FastAPI", "Python", "Redis/RQ", "faster-whisper", "Docker", "Next.js", "TypeScript", "Tailwind CSS"],
    image: { src: "/images/projects/post-automation-2026b.png", alt: "Telas do Post Automation" },
    links: {
      code: "https://github.com/AndersonMeloo/PostAutomation",
      live: "https://post-automation-psi.vercel.app/",
    },
    featured: true,
  },
  {
    slug: "webaudit",
    name: "WebAudit",
    tab: "Auditoria web",
    heading: "Auditoria técnica de páginas: SEO, HTML e CSS a partir de uma URL.",
    summary:
      "Recebe qualquer endereço, baixa a página e devolve um relatório com problemas de SEO e os erros de validação de HTML e CSS apontados pelos validadores oficiais da W3C.",
    features: [
      { title: "Problema", detail: "A saúde técnica de uma página fica espalhada entre várias ferramentas, cada uma com seu relatório." },
      { title: "Arquitetura", detail: "API NestJS com módulos separados por responsabilidade: fetcher, parser, motor de regras de SEO e validadores." },
      { title: "Decisões técnicas", detail: "Validação real na W3C em vez de heurística local, com cache em memória e deduplicação para não repetir trabalho." },
    ],
    tech: ["Next.js", "React", "TypeScript", "NestJS", "Axios", "Cheerio", "W3C APIs", "class-validator"],
    image: { src: "/images/projects/WebAudit.png", alt: "Telas do WebAudit em notebook e celulares" },
    links: { code: "https://github.com/AndersonMeloo/WebAudit" },
    featured: true,
  },
  {
    slug: "supers-esportivos",
    name: "Supers Esportivos",
    tab: "Catálogo",
    heading: "Catálogo de superesportivos com cadastro e gestão de anúncios.",
    summary:
      "O primeiro site que desenvolvi, e que fica aqui como marco de onde comecei: um catálogo de carros superesportivos onde é possível cadastrar veículos com imagem e informações detalhadas.",
    features: [
      { title: "Cadastro com imagem", detail: "Veículos com foto e informações detalhadas." },
      { title: "Controle dos dados", detail: "Adicionar, visualizar e remover registros." },
      { title: "Foco em clareza", detail: "Organização das informações e facilidade de uso." },
    ],
    tech: ["React", "TypeScript", "Node.js", "Prisma", "MongoDB", "Sass"],
    image: { src: "/images/projects/SupersEsportivos.png", alt: "Telas do Supers Esportivos" },
    links: {
      code: "https://github.com/AndersonMeloo/SupersEsportivos",
      live: "https://supers-esportivos.vercel.app/",
    },
    featured: true,
  },
  {
    slug: "e-commerce",
    name: "E-commerce",
    tab: "Loja",
    heading: "Fluxo de compra completo, do catálogo ao carrinho.",
    summary:
      "Simula um fluxo real de compra: navegação pelos produtos, carrinho com total dinâmico e áreas protegidas com histórico de compras e dados pessoais.",
    features: [
      { title: "Carrinho dinâmico", detail: "Adicionar e remover itens com total em tempo real." },
      { title: "Autenticação", detail: "Histórico de compras e dados apenas para usuários logados." },
      { title: "Catálogo", detail: "Navegação pelos produtos da loja." },
    ],
    tech: ["React", "TypeScript", "Node.js", "Prisma", "MongoDB", "JWT", "Sass"],
    image: { src: "/images/projects/E-commerce.png", alt: "Telas do E-commerce" },
    links: { code: "https://github.com/AndersonMeloo/Ecommerce" },
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
