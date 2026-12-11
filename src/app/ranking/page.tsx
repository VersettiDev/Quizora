import type { Metadata } from "next";
import { RankingScreen } from "@/features/ranking/ranking-screen";

export const metadata: Metadata = { title: "Ranking local" };
export default function RankingPage() {
  return <RankingScreen />;
}
