"use client";

import { Crown, Medal, Sparkles, Trophy, Layers3 } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ActionLink, CategoryIcon, PageHeading, PageTransition } from "@/components/ui";
import { GameEmptyState, GameLoading } from "@/components/game-empty-state";
import { categories, difficulties } from "@/data/quiz";
import { filterHistory, formatTime, getStats, rankHistory } from "@/lib/game";
import { selectResult, useGameData } from "@/lib/game-store";

const formatter = new Intl.NumberFormat("pt-BR");
const dateFormatter = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" });

export function RankingScreen() {
  const { history, ready } = useGameData();
  const router = useRouter();
  const [period, setPeriod] = useState<"all" | "week">("all");
  const [view, setView] = useState<"ranking" | "history">("ranking");
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  if (!ready) return <GameLoading />;
  if (!history.length)
    return (
      <GameEmptyState
        title="Seu ranking começa com uma descoberta."
        description="Conclua sua primeira partida. Sua pontuação e seu histórico serão salvos neste navegador."
      />
    );
  const filtered = filterHistory(history, period, now);
  const ranked = rankHistory(filtered);
  const rows = view === "ranking" ? ranked : filtered;
  function openResult(id: string) {
    selectResult(id);
    router.push("/resultados/");
  }

  return (
    <PageTransition>
      <PageHeading
        eyebrow="SUAS DESCOBERTAS, SEU RITMO"
        title="Grandes mentes. Novas conquistas."
        description="Compare suas melhores partidas e acompanhe seu histórico local."
        aside={
          <span className="ranking-heading-icon">
            <Trophy size={27} strokeWidth={1.4} />
          </span>
        }
      />
      <div className="ranking-toolbar">
        <div className="section-heading">
          <h2>Seus melhores desafios</h2>
          <span className="count-label">
            <Layers3 size={14} />
            {filtered.length} partidas
          </span>
        </div>
        <div className="period-switch" role="group" aria-label="Período do ranking">
          <button
            type="button"
            aria-pressed={period === "all"}
            className={period === "all" ? "selected" : ""}
            onClick={() => {
              setPeriod("all");
              setNow(Date.now());
            }}
          >
            Todos os tempos
          </button>
          <button
            type="button"
            aria-pressed={period === "week"}
            className={period === "week" ? "selected" : ""}
            onClick={() => {
              setPeriod("week");
              setNow(Date.now());
            }}
          >
            Esta semana
          </button>
        </div>
      </div>
      {ranked.length > 0 && (
        <section className="podium" aria-label="Três melhores partidas">
          {[1, 0, 2]
            .filter((index) => ranked[index])
            .map((index) => {
              const game = ranked[index];
              const category = categories.find((item) => item.id === game.category)!;
              const difficulty = difficulties.find((item) => item.id === game.difficulty)!;
              const stats = getStats(game);
              return (
                <article key={game.id} className={`podium-card podium-place-${index + 1}`}>
                  <span className="podium-position">
                    {index === 0 ? <Crown size={20} /> : <Medal size={18} />} {index + 1}º LUGAR
                  </span>
                  <div className={`player-avatar avatar-large tone-${category.color}`}>
                    <CategoryIcon id={category.id} size={24} />
                    {index === 0 && (
                      <span className="crown-badge">
                        <Crown size={14} />
                      </span>
                    )}
                  </div>
                  <h3>{category.name}</h3>
                  <p>
                    {difficulty.name} · {stats.accuracy}% de precisão
                  </p>
                  <strong className="podium-points">
                    {formatter.format(stats.score)}
                    <span> pts</span>
                  </strong>
                  <button
                    type="button"
                    className="podium-leader-label result-text-button"
                    onClick={() => openResult(game.id)}
                  >
                    Ver resultado
                  </button>
                </article>
              );
            })}
        </section>
      )}
      <section className="ranking-table-panel" aria-labelledby="ranking-table-title">
        <div className="ranking-table-heading">
          <h2 id="ranking-table-title">
            {view === "ranking" ? "Cada descoberta tem seu lugar" : "Sua jornada em partidas"}
          </h2>
          <div className="period-switch" role="group" aria-label="Visualização das partidas">
            <button
              type="button"
              aria-pressed={view === "ranking"}
              className={view === "ranking" ? "selected" : ""}
              onClick={() => setView("ranking")}
            >
              Ranking
            </button>
            <button
              type="button"
              aria-pressed={view === "history"}
              className={view === "history" ? "selected" : ""}
              onClick={() => setView("history")}
            >
              Histórico
            </button>
          </div>
        </div>
        {!rows.length ? (
          <p className="ranking-empty" role="status">
            Nenhuma partida concluída nesta semana. Experimente outro período ou comece um desafio.
          </p>
        ) : (
          <div className="table-scroll">
            <table>
              <caption className="sr-only">
                {view === "ranking" ? "Ranking local" : "Histórico"}:{" "}
                {period === "all" ? "todos os tempos" : "esta semana"}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{view === "ranking" ? "Posição" : "Data"}</th>
                  <th scope="col">Desafio</th>
                  <th scope="col">Tempo</th>
                  <th scope="col">Precisão</th>
                  <th scope="col">Pontuação</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((game, index) => {
                  const category = categories.find((item) => item.id === game.category)!;
                  const difficulty = difficulties.find((item) => item.id === game.difficulty)!;
                  const stats = getStats(game);
                  return (
                    <tr key={game.id}>
                      <td>
                        {view === "ranking" ? (
                          <span className={`table-rank rank-${index + 1}`}>
                            {index < 3 ? <Medal size={17} /> : String(index + 1).padStart(2, "0")}
                          </span>
                        ) : (
                          <time dateTime={new Date(game.completedAt!).toISOString()}>
                            {dateFormatter.format(game.completedAt!)}
                          </time>
                        )}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="table-player result-text-button"
                          onClick={() => openResult(game.id)}
                          aria-label={`Ver resultado de ${category.name}, ${difficulty.name}, ${dateFormatter.format(game.completedAt!)}`}
                        >
                          <span className={`player-avatar tone-${category.color}`}>
                            <CategoryIcon id={category.id} size={17} />
                          </span>
                          <span>
                            <strong>{category.name}</strong>
                            <span className="history-difficulty">{difficulty.name}</span>
                          </span>
                        </button>
                      </td>
                      <td>{formatTime(stats.timeMs)}</td>
                      <td>
                        <span className="accuracy-cell">
                          {stats.accuracy}%
                          <span className="accuracy-track">
                            <span style={{ width: `${stats.accuracy}%` }} />
                          </span>
                        </span>
                      </td>
                      <td className="table-points">
                        {formatter.format(stats.score)}
                        <span> pts</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <div className="ranking-bottom">
        <span>
          <Sparkles size={20} />
          <span>O próximo desafio começa com a sua curiosidade.</span>
        </span>
        <ActionLink href="/">Explorar categorias</ActionLink>
      </div>
    </PageTransition>
  );
}
