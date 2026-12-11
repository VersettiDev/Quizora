"use client";

import { Crown, Medal, Sparkles, Trophy, Users } from "lucide-react";
import { useState } from "react";
import { ActionLink, DemoNotice, PageHeading, PageTransition } from "@/components/ui";
import { demoRanking } from "@/data/quiz";

const formatter = new Intl.NumberFormat("pt-BR");

export function RankingScreen() {
  const [period, setPeriod] = useState<"all" | "week">("all");
  const players = [...demoRanking].sort((a, b) =>
    period === "all" ? b.points - a.points : b.weeklyPoints - a.weeklyPoints,
  );
  const pointsOf = (player: (typeof demoRanking)[number]) =>
    period === "all" ? player.points : player.weeklyPoints;

  return (
    <PageTransition>
      <PageHeading
        eyebrow="CURIOSIDADE EM BOA COMPANHIA"
        title="Grandes mentes. Novas conquistas."
        description="Uma prévia de quem transforma perguntas em descobertas."
        aside={
          <span className="ranking-heading-icon">
            <Trophy size={27} strokeWidth={1.4} />
          </span>
        }
      />
      <DemoNotice>
        Ranking ilustrativo com participantes fictícios. Os filtros exibem exemplos; não há
        competição online ou envio de dados.
      </DemoNotice>
      <div className="ranking-toolbar">
        <div className="section-heading">
          <h2>Mentes em destaque</h2>
          <span className="count-label">
            <Users size={14} />6 participantes fictícios
          </span>
        </div>
        <div className="period-switch" role="group" aria-label="Período do ranking">
          <button
            type="button"
            aria-pressed={period === "all"}
            className={period === "all" ? "selected" : ""}
            onClick={() => setPeriod("all")}
          >
            Todos os tempos
          </button>
          <button
            type="button"
            aria-pressed={period === "week"}
            className={period === "week" ? "selected" : ""}
            onClick={() => setPeriod("week")}
          >
            Esta semana
          </button>
        </div>
      </div>
      <section className="podium" aria-label="Três primeiros colocados">
        {[1, 0, 2].map((index) => {
          const player = players[index];
          return (
            <article key={player.name} className={`podium-card podium-place-${index + 1}`}>
              <span className="podium-position">
                {index === 0 ? <Crown size={20} /> : <Medal size={18} />} {index + 1}º LUGAR
              </span>
              <div className={`player-avatar avatar-large tone-${player.color}`}>
                {player.initials}
                {index === 0 && (
                  <span className="crown-badge">
                    <Crown size={14} />
                  </span>
                )}
              </div>
              <h3>{player.name}</h3>
              <p>{player.accuracy}% de precisão demonstrativa</p>
              <strong className="podium-points">
                {formatter.format(pointsOf(player))}
                <span> pts</span>
              </strong>
              {index === 0 && (
                <span className="podium-leader-label">
                  <Sparkles size={12} />
                  Curiosidade lá no alto
                </span>
              )}
            </article>
          );
        })}
      </section>
      <section className="ranking-table-panel" aria-labelledby="ranking-table-title">
        <div className="ranking-table-heading">
          <h2 id="ranking-table-title">Cada descoberta tem seu lugar</h2>
          <span className="count-label">
            {period === "all" ? "Classificação geral" : "Classificação da semana"}
          </span>
        </div>
        <div className="table-scroll">
          <table>
            <caption className="sr-only">
              Ranking demonstrativo: {period === "all" ? "todos os tempos" : "esta semana"}
            </caption>
            <thead>
              <tr>
                <th scope="col">Posição</th>
                <th scope="col">Explorador</th>
                <th scope="col">Partidas</th>
                <th scope="col">Precisão</th>
                <th scope="col">Pontuação</th>
              </tr>
            </thead>
            <tbody>
              {players.map((player, index) => (
                <tr key={player.name}>
                  <td>
                    <span className={`table-rank rank-${index + 1}`}>
                      {index < 3 ? <Medal size={17} /> : String(index + 1).padStart(2, "0")}
                    </span>
                  </td>
                  <td>
                    <div className="table-player">
                      <div className={`player-avatar tone-${player.color}`}>{player.initials}</div>
                      <strong>{player.name}</strong>
                    </div>
                  </td>
                  <td>{player.quizzes}</td>
                  <td>
                    <span className="accuracy-cell">
                      {player.accuracy}%
                      <span className="accuracy-track">
                        <span style={{ width: `${player.accuracy}%` }} />
                      </span>
                    </span>
                  </td>
                  <td className="table-points">
                    {formatter.format(pointsOf(player))}
                    <span> pts</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
