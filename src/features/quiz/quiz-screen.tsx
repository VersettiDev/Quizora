"use client";

import {
  Check,
  Clock3,
  Flag,
  Flame,
  Lightbulb,
  Maximize2,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CategoryIcon, PageHeading, PageTransition } from "@/components/ui";
import { GameEmptyState, GameLoading } from "@/components/game-empty-state";
import { categories, difficulties } from "@/data/quiz";
import { questionById } from "@/data/questions";
import { getStats, secondsRemaining } from "@/lib/game";
import { nextQuestion, submitAnswer, useGameData } from "@/lib/game-store";

export function QuizScreen() {
  const { active, ready } = useGameData();
  const router = useRouter();
  const [focusMode, setFocusMode] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const questionRef = useRef<HTMLHeadingElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active || active.answers[active.currentIndex]) return;
    function tick() {
      const time = Date.now();
      setNow(time);
      if (time >= active!.questionStartedAt + 30_000)
        submitAnswer(active!.id, active!.currentIndex, null);
    }
    const interval = window.setInterval(tick, 200);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [active]);

  const answered = active?.answers[active.currentIndex];
  useEffect(() => {
    if (answered) feedbackRef.current?.focus();
    else if (active) questionRef.current?.focus();
  }, [active?.id, active?.currentIndex, answered, active]);

  if (!ready) return <GameLoading />;
  if (!active)
    return (
      <GameEmptyState
        title="Seu próximo desafio está esperando."
        description="Escolha uma categoria e uma dificuldade para iniciar uma partida com cinco perguntas."
      />
    );
  const category = categories.find((item) => item.id === active.category)!;
  const difficulty = difficulties.find((item) => item.id === active.difficulty)!;
  const question = questionById.get(active.questionIds[active.currentIndex])!;
  const stats = getStats(active);
  const remaining = secondsRemaining(active, now);
  const progress = Math.round((active.answers.length / 5) * 100);
  const isCorrect = answered?.selectedIndex === question.correctIndex;
  const lastQuestion = active.currentIndex === 4;

  function continueGame() {
    nextQuestion(active!.id, active!.currentIndex);
    if (lastQuestion) router.push("/resultados/");
  }

  return (
    <PageTransition className={focusMode ? "quiz-screen focus-mode" : "quiz-screen"}>
      <div className="quiz-page-heading">
        <PageHeading
          eyebrow="UM DESAFIO DE CADA VEZ"
          title="Deixe a curiosidade guiar."
          description="Uma pergunta. Quatro possibilidades. Uma nova descoberta."
        />
        <button
          type="button"
          className="button-secondary focus-toggle"
          aria-pressed={focusMode}
          onClick={() => setFocusMode(!focusMode)}
        >
          <Maximize2 size={16} />
          {focusMode ? "Sair do foco" : "Modo foco"}
        </button>
      </div>
      <section className="quiz-panel" aria-labelledby="question-title">
        <div className="quiz-status">
          <span className={`category-tag tone-${category.color}`}>
            <CategoryIcon id={category.id} size={16} />
            {category.name}
          </span>
          <span className="difficulty-tag">
            <Sparkles size={14} />
            {difficulty.name}
          </span>
          <Link
            href="/"
            className="icon-button exit-quiz"
            aria-label="Sair e manter a partida salva"
          >
            <X size={20} />
          </Link>
        </div>
        <div className="quiz-metrics">
          <div className="question-progress-label">
            <span>
              PERGUNTA <strong>{String(active.currentIndex + 1).padStart(2, "0")}</strong>
              <span className="muted"> / 05</span>
            </span>
            <span>{progress}% concluído</span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Progresso da partida"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div style={{ width: `${progress}%` }} />
          </div>
          <div className="quiz-score-row">
            <span>
              <Trophy size={17} />
              <strong>{stats.score}</strong> pontos
            </span>
            <span className="streak-label">
              <Flame size={17} />
              <strong>{stats.streak}</strong> em sequência
            </span>
            <span
              className={`timer ${remaining <= 5 && !answered ? "timer-warning" : ""}`}
              role="timer"
              aria-label={`Tempo restante: ${remaining} segundos`}
            >
              <Clock3 size={17} />
              <strong>00:{String(remaining).padStart(2, "0")}</strong>
            </span>
          </div>
        </div>
        <div className="question-content">
          <span className="question-overline">VAMOS VER O QUE VOCÊ SABE</span>
          <h2 id="question-title" ref={questionRef} tabIndex={-1}>
            {question.prompt}
          </h2>
          <p>
            {answered
              ? "Cada resposta é uma oportunidade de aprender."
              : "Escolha uma alternativa antes que o tempo termine."}
          </p>
        </div>
        <div className="answers-grid" role="group" aria-label="Alternativas da pergunta">
          {active.optionOrders[active.currentIndex].map((answerIndex, displayIndex) => {
            const selected = answered?.selectedIndex === answerIndex;
            const correct = Boolean(answered) && answerIndex === question.correctIndex;
            const wrong = selected && !isCorrect;
            return (
              <button
                type="button"
                key={answerIndex}
                disabled={Boolean(answered)}
                onClick={() => submitAnswer(active.id, active.currentIndex, answerIndex)}
                aria-pressed={selected}
                className={`answer-option ${correct ? "answer-correct" : wrong ? "answer-wrong" : ""} ${selected ? "selected" : ""}`}
              >
                <span className="answer-letter">{String.fromCharCode(65 + displayIndex)}</span>
                <span>
                  {question.answers[answerIndex]}
                  {correct && <span className="answer-status">Resposta correta</span>}
                  {wrong && <span className="answer-status">Sua resposta</span>}
                </span>
                <span className="answer-indicator">
                  {correct ? <Check size={16} /> : wrong ? <X size={16} /> : null}
                </span>
              </button>
            );
          })}
        </div>
        {answered && (
          <div
            ref={feedbackRef}
            tabIndex={-1}
            className={`answer-feedback ${isCorrect ? "feedback-correct" : "feedback-wrong"}`}
            role="status"
          >
            <strong>
              {isCorrect
                ? "Boa! Você acertou."
                : answered.selectedIndex === null
                  ? "O tempo terminou."
                  : "Essa não era a resposta."}
            </strong>
            <p>
              <b>Resposta correta: {question.answers[question.correctIndex]}.</b>{" "}
              {question.explanation}
            </p>
          </div>
        )}
        <div className="quiz-bottom">
          <span>
            {answered
              ? "Leia a explicação e continue no seu ritmo."
              : "A alternativa escolhida será confirmada imediatamente."}
          </span>
          {answered && (
            <button type="button" onClick={continueGame} className="button-primary">
              <Flag size={16} />
              {lastQuestion ? "Ver resultado" : "Próxima pergunta"}
            </button>
          )}
        </div>
      </section>
      <div className="quiz-tip">
        <Lightbulb size={19} />
        <p>Não saber também é um começo. Cada pergunta abre uma nova porta.</p>
      </div>
    </PageTransition>
  );
}
