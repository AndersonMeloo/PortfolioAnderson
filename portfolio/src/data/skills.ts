import type { Skill } from "@/types/content";

/** Cinco competências, na ordem da grade (md:grid-cols-5 = uma fileira). */
export const skills: Skill[] = [
  {
    title: "Arquitetura",
    description: "System Design (em andamento), Design Patterns e regras de negócio",
    icon: "layers",
    color: "red",
  },
  {
    title: "IA aplicada",
    description: "LLMs em produção: Gemini pela API e Claude Code no fluxo do time",
    icon: "brain",
    color: "purple",
  },
  {
    title: "Full Stack",
    description: "React, Next.js, TypeScript, NestJS e Prisma",
    icon: "code",
    color: "blue",
  },
  {
    title: "Back-End e dados",
    description: "APIs REST, PostgreSQL, MongoDB e filas com Redis/BullMQ",
    icon: "server",
    color: "sage",
  },
  {
    title: "Liderança técnica",
    description: "Mentoria do time, requisitos com clientes, Scrum e Git",
    icon: "users",
    color: "yellow",
  },
];
