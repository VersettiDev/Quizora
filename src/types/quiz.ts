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

export interface DemoQuestion {
  category: CategoryId;
  prompt: string;
  detail: string;
  answers: readonly string[];
}
