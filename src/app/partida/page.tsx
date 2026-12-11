import type { Metadata } from "next";
import { QuizScreen } from "@/features/quiz/quiz-screen";

export const metadata: Metadata = { title: "Partida" };
export default function QuizPage() {
  return <QuizScreen />;
}
