"use client";

import {
  Check,
  CircleCheck,
  Clock3,
  Compass,
  RotateCcw,
  Flame,
  Sparkles,
  Target,
  Trophy,
  X,
} from "lucide-react";
import { ActionLink, CategoryIcon, PageHeading, PageTransition } from "@/components/ui";
import { categories, difficulties } from "@/data/quiz";
import { useRouter } from "next/navigation";
import { GameEmptyState, GameLoading } from "@/components/game-empty-state";
import { formatTime, getStats } from "@/lib/game";
import { startGame, useGameData } from "@/lib/game-store";

export function ResultsScreen() {
  const { history, resultId, ready } = useGameData();
  const router = useRouter();
  if (!ready) return <GameLoading />;
  const result = history.find((item) => item.id === resultId) ?? history[0];
  if (!result)
    return (
      <GameEmptyState
        title="Sua jornada está só começando."
        description="Conclua uma partida para conferir seus acertos, sua pontuação e suas descobertas."
      />
    );
  const stats = getStats(result);
  const category = categories.find((item) => item.id === result.category)!;
  const difficulty = difficulties.find((item) => item.id === result.difficulty)!;

  return (
    <PageTransition>
      <PageHeading
        eyebrow="CADA DESCOBERTA CONTA"
        title="Olha só até onde você chegou."
        description="Conhecimento novo é sempre uma conquista. Celebre a sua."
      />
      <div className="results-layout">
        <section className="result-main" aria-labelledby="result-title">
          <div className="result-celebration" aria-hidden="true">
            <span className="confetti confetti-one">✦</span>
            <span className="confetti confetti-two">✧</span>
            <span className="confetti confetti-three">✦</span>
            <div className="trophy-orbit" />
            <div className="trophy-medallion">
              <Trophy size={48} strokeWidth={1.3} />
            </div>
          </div>
          <span className="eyebrow">CURIOSIDADE QUE VIRA CONHECIMENTO</span>
          <h2 id="result-title">
            {stats.accuracy >= 60 ? "Mandou muito bem!" : "Cada descoberta conta!"}
          </h2>
          <p>
            Você tem uma mente que vai longe.
            <br />
            Que tal continuar descobrindo?
          </p>
          <div className="result-score">
            <strong>{stats.score}</strong>
            <span>pontos nesta partida</span>
          </div>
          <span className={`category-tag tone-${category.color}`}>
            <CategoryIcon id={category.id} size={15} />
            {category.name}
            <span className="tag-divider" />
            {difficulty.name}
          </span>
          <div className="result-stats">
            <div>
              <CircleCheck size={20} />
              <strong>
                {stats.correct}
                <span>/{stats.total}</span>
              </strong>
              <span>Acertos</span>
            </div>
            <div>
              <Target size={20} />
              <strong>
                {stats.accuracy}
                <span>%</span>
              </strong>
              <span>Precisão</span>
            </div>
            <div>
              <Clock3 size={20} />
              <strong>{formatTime(stats.timeMs)}</strong>
              <span>Tempo de resposta</span>
            </div>
          </div>
          <div className="result-actions">
            <button
              type="button"
              className="button-primary"
              onClick={() => {
                startGame(result);
                router.push("/partida/");
              }}
            >
              <RotateCcw size={16} />
              Jogar novamente
            </button>
            <ActionLink href="/" secondary>
              <Compass size={16} />
              Outras categorias
            </ActionLink>
          </div>
        </section>
        <aside className="result-sidebar">
          <section className="panel result-journey">
            <div className="section-heading">
              <h3>Sua jornada em perguntas</h3>
              <Sparkles size={18} />
            </div>
            <p>Uma visão do que você descobriu.</p>
            <div className="journey-grid">
              {stats.outcomes.map((correct, index) => (
                <div
                  key={index}
                  className={`journey-item ${correct ? "correct" : "incorrect"}`}
                  aria-label={`Pergunta ${index + 1}: ${correct ? "acerto" : "erro"}`}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {correct ? <Check size={18} /> : <X size={18} />}
                </div>
              ))}
            </div>
            <div className="journey-legend">
              <span>
                <span className="legend-dot correct" />
                {stats.correct} acertos
              </span>
              <span>
                <span className="legend-dot incorrect" />
                {stats.total - stats.correct} para aprender
              </span>
            </div>
          </section>
          <section className="result-insight">
            <span className="insight-icon">
              <Sparkles size={23} />
            </span>
            <span className="eyebrow">SEU MELHOR RITMO</span>
            <h3>
              <Flame size={23} /> {stats.bestStreak} acertos
              <br />
              em sequência.
            </h3>
            <p>
              {stats.timeouts} perguntas com tempo esgotado. Continue descobrindo algo novo a cada
              partida.
            </p>
          </section>
          <ActionLink href="/ranking/" secondary className="ranking-result-link">
            <Trophy size={17} />
            Ver ranking e histórico
          </ActionLink>
        </aside>
      </div>
    </PageTransition>
  );
}
