import type { Metadata } from "next";
import { QuizScreen } from "@/features/quiz/quiz-screen";

export const metadata: Metadata = { title: "Prévia da partida" };
export default function QuizPage() {
  return <QuizScreen />;
}
