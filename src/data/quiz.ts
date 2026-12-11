import type { Category, DemoQuestion, DifficultyId, QuizPreferences } from "@/types/quiz";

export const categories: readonly Category[] = [
  {
    id: "gerais",
    name: "Conhecimentos gerais",
    description: "Um pouco de tudo",
    count: 120,
    color: "mint",
  },
  {
    id: "ciencia",
    name: "Ciência e natureza",
    description: "Descubra o extraordinário",
    count: 80,
    color: "violet",
  },
  {
    id: "historia",
    name: "História",
    description: "Uma viagem pelo tempo",
    count: 90,
    color: "amber",
  },
  {
    id: "geografia",
    name: "Geografia",
    description: "O mundo é o seu mapa",
    count: 75,
    color: "blue",
  },
  {
    id: "tecnologia",
    name: "Tecnologia",
    description: "Conecte novas ideias",
    count: 85,
    color: "rose",
  },
  {
    id: "entretenimento",
    name: "Entretenimento",
    description: "Dê um play na diversão",
    count: 100,
    color: "orange",
  },
];

export const difficulties: readonly { id: DifficultyId; name: string; detail: string }[] = [
  { id: "facil", name: "Fácil", detail: "Para aquecer a curiosidade." },
  { id: "medio", name: "Médio", detail: "Um desafio na medida certa." },
  { id: "dificil", name: "Difícil", detail: "Para ir além do óbvio." },
];

export const defaultPreferences: QuizPreferences = { category: "gerais", difficulty: "medio" };

export const demoQuestions: readonly DemoQuestion[] = [
  {
    category: "gerais",
    prompt: "Qual destes planetas é conhecido como o Planeta Vermelho?",
    detail: "Olhe para o céu. A resposta está no nosso Sistema Solar.",
    answers: ["Vênus", "Marte", "Júpiter", "Saturno"],
  },
  {
    category: "ciencia",
    prompt: "Qual elemento químico é representado pelo símbolo O?",
    detail: "Um elemento essencial para a vida como a conhecemos.",
    answers: ["Ouro", "Ósmio", "Oxigênio", "Hidrogênio"],
  },
  {
    category: "historia",
    prompt: "Em que ano a família real portuguesa chegou ao Brasil?",
    detail: "Uma mudança que transformou a história do país.",
    answers: ["1500", "1822", "1889", "1808"],
  },
  {
    category: "geografia",
    prompt: "Qual é o maior oceano do planeta em extensão?",
    detail: "Pense na imensidão azul que conecta os continentes.",
    answers: ["Atlântico", "Índico", "Pacífico", "Ártico"],
  },
  {
    category: "tecnologia",
    prompt: "O que significa a sigla HTML no desenvolvimento web?",
    detail: "A estrutura por trás das páginas que você visita.",
    answers: [
      "HyperText Markup Language",
      "High Technology Modern Language",
      "Hyperlink Text Management Logic",
      "Home Tool Markup Language",
    ],
  },
  {
    category: "entretenimento",
    prompt: "Qual instrumento musical costuma ter 88 teclas?",
    detail: "Um clássico que atravessa estilos e gerações.",
    answers: ["Violino", "Piano", "Flauta", "Violão"],
  },
];

export const demoResult = {
  score: 850,
  correct: 8,
  total: 10,
  accuracy: 80,
  time: "02:34",
  answers: [true, true, false, true, true, true, false, true, true, true],
};

export const demoRanking = [
  {
    name: "Marina Costa",
    initials: "MC",
    points: 9850,
    quizzes: 42,
    accuracy: 96,
    color: "violet",
    weeklyPoints: 2450,
  },
  {
    name: "Lucas Almeida",
    initials: "LA",
    points: 9320,
    quizzes: 38,
    accuracy: 94,
    color: "blue",
    weeklyPoints: 2180,
  },
  {
    name: "Beatriz Santos",
    initials: "BS",
    points: 8940,
    quizzes: 36,
    accuracy: 91,
    color: "rose",
    weeklyPoints: 2310,
  },
  {
    name: "Pedro Oliveira",
    initials: "PO",
    points: 8210,
    quizzes: 34,
    accuracy: 89,
    color: "amber",
    weeklyPoints: 1920,
  },
  {
    name: "Julia Ferreira",
    initials: "JF",
    points: 7680,
    quizzes: 31,
    accuracy: 87,
    color: "mint",
    weeklyPoints: 1860,
  },
  {
    name: "Rafael Lima",
    initials: "RL",
    points: 7240,
    quizzes: 29,
    accuracy: 85,
    color: "orange",
    weeklyPoints: 1740,
  },
];
