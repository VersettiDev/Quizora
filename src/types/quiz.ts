export type CategoryId =
  "gerais" | "ciencia" | "historia" | "geografia" | "tecnologia" | "entretenimento";
export type DifficultyId = "facil" | "medio" | "dificil";

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  count: number;
  color: string;
}

export interface QuizPreferences {
  category: CategoryId;
  difficulty: DifficultyId;
}

export interface Question {
  id: string;
  category: CategoryId;
  difficulty: DifficultyId;
  prompt: string;
  answers: readonly [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface Answer {
  questionId: string;
  selectedIndex: number | null;
  startedAt: number;
  answeredAt: number;
}

export interface GameSession extends QuizPreferences {
  id: string;
  createdAt: number;
  questionIds: string[];
  optionOrders: number[][];
  currentIndex: number;
  questionStartedAt: number;
  answers: Answer[];
  completedAt: number | null;
}

export interface GameData {
  version: 1;
  active: GameSession | null;
  history: GameSession[];
  resultId: string | null;
}
