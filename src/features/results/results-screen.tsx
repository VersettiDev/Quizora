"use client";

import {
  Check,
  CircleCheck,
  Clock3,
  Compass,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  X,
} from "lucide-react";
import { ActionLink, CategoryIcon, DemoNotice, PageHeading, PageTransition } from "@/components/ui";
import { categories, demoResult, difficulties } from "@/data/quiz";
import { useQuizPreferences } from "@/lib/preferences";

export function ResultsScreen() {
  const { preferences } = useQuizPreferences();
  const category = categories.find((item) => item.id === preferences.category)!;
  const difficulty = difficulties.find((item) => item.id === preferences.difficulty)!;

  return (
    <PageTransition>
      <PageHeading
        eyebrow="CADA DESCOBERTA CONTA"
        title="Olha só até onde você chegou."
        description="Conhecimento novo é sempre uma conquista. Celebre a sua."
      />
      <DemoNotice>
        Resultado ilustrativo, independente das alternativas selecionadas. Nenhuma partida ou
        pontuação foi registrada.
      </DemoNotice>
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
          <h2 id="result-title">Mandou muito bem!</h2>
          <p>
            Você tem uma mente que vai longe.
            <br />
            Que tal continuar descobrindo?
          </p>
          <div className="result-score">
            <strong>{demoResult.score}</strong>
            <span>pontos nesta prévia</span>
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
                {demoResult.correct}
                <span>/{demoResult.total}</span>
              </strong>
              <span>Acertos</span>
            </div>
            <div>
              <Target size={20} />
              <strong>
                {demoResult.accuracy}
                <span>%</span>
              </strong>
              <span>Precisão</span>
            </div>
            <div>
              <Clock3 size={20} />
              <strong>{demoResult.time}</strong>
              <span>Tempo total</span>
            </div>
          </div>
          <div className="result-actions">
            <ActionLink href="/partida/">
              <RotateCcw size={16} />
              Explorar novamente
            </ActionLink>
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
              {demoResult.answers.map((correct, index) => (
                <div
                  key={index}
                  className={`journey-item ${correct ? "correct" : "incorrect"}`}
                  aria-label={`Pergunta ${index + 1}: ${correct ? "acerto" : "erro"} demonstrativo`}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {correct ? <Check size={18} /> : <X size={18} />}
                </div>
              ))}
            </div>
            <div className="journey-legend">
              <span>
                <span className="legend-dot correct" />8 acertos
              </span>
              <span>
                <span className="legend-dot incorrect" />2 para aprender
              </span>
            </div>
          </section>
          <section className="result-insight">
            <span className="insight-icon">
              <Sparkles size={23} />
            </span>
            <span className="eyebrow">O MELHOR PRÊMIO?</span>
            <h3>
              Sair sabendo
              <br />
              um pouco mais.
            </h3>
            <p>Cada resposta é um convite para olhar o mundo com outros olhos.</p>
          </section>
          <ActionLink href="/ranking/" secondary className="ranking-result-link">
            <Trophy size={17} />
            Explorar ranking demonstrativo
          </ActionLink>
        </aside>
      </div>
    </PageTransition>
  );
}
