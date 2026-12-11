import type { Category, DifficultyId, QuizPreferences } from "@/types/quiz";

export const categories: readonly Category[] = [
  {
    id: "gerais",
    name: "Conhecimentos gerais",
    description: "Um pouco de tudo",
    count: 15,
    color: "mint",
  },
  {
    id: "ciencia",
    name: "Ciência e natureza",
    description: "Descubra o extraordinário",
    count: 15,
    color: "violet",
  },
  {
    id: "historia",
    name: "História",
    description: "Uma viagem pelo tempo",
    count: 15,
    color: "amber",
  },
  {
    id: "geografia",
    name: "Geografia",
    description: "O mundo é o seu mapa",
    count: 15,
    color: "blue",
  },
  {
    id: "tecnologia",
    name: "Tecnologia",
    description: "Conecte novas ideias",
    count: 15,
    color: "rose",
  },
  {
    id: "entretenimento",
    name: "Entretenimento",
    description: "Dê um play na diversão",
    count: 15,
    color: "orange",
  },
];

export const difficulties: readonly { id: DifficultyId; name: string; detail: string }[] = [
  { id: "facil", name: "Fácil", detail: "Para aquecer a curiosidade." },
  { id: "medio", name: "Médio", detail: "Um desafio na medida certa." },
  { id: "dificil", name: "Difícil", detail: "Para ir além do óbvio." },
];

export const defaultPreferences: QuizPreferences = { category: "gerais", difficulty: "medio" };
