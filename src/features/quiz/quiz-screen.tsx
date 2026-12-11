"use client";

import { Check, Clock3, Flag, Lightbulb, Maximize2, Play, Sparkles, Trophy, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CategoryIcon, DemoNotice, PageHeading, PageTransition } from "@/components/ui";
import { categories, demoQuestions, difficulties } from "@/data/quiz";
import { useQuizPreferences } from "@/lib/preferences";

export function QuizScreen() {
  const { preferences } = useQuizPreferences();
  const [selected, setSelected] = useState<number | null>(null);
  const [focusMode, setFocusMode] = useState(false);
  const category = categories.find((item) => item.id === preferences.category)!;
  const difficulty = difficulties.find((item) => item.id === preferences.difficulty)!;
  const question = demoQuestions.find((item) => item.category === preferences.category)!;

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
      <DemoNotice>
        Prévia da experiência: selecione uma alternativa para explorar o visual. O tempo e a
        pontuação são ilustrativos.
      </DemoNotice>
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
            aria-label="Voltar à seleção de categorias"
          >
            <X size={20} />
          </Link>
        </div>
        <div className="quiz-metrics">
          <div className="question-progress-label">
            <span>
              PERGUNTA <strong>03</strong>
              <span className="muted"> / 10</span>
            </span>
            <span>30% concluído</span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Progresso demonstrativo da partida"
            aria-valuenow={30}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div style={{ width: "30%" }} />
          </div>
          <div className="quiz-score-row">
            <span>
              <Trophy size={17} />
              <strong>200</strong> pontos
            </span>
            <span className="timer">
              <Clock3 size={17} />
              <strong>00:24</strong>
              <span>prévia</span>
            </span>
          </div>
        </div>
        <div className="question-content">
          <span className="question-overline">VAMOS VER O QUE VOCÊ SABE</span>
          <h2 id="question-title">{question.prompt}</h2>
          <p>{question.detail}</p>
        </div>
        <div className="answers-grid" role="group" aria-label="Alternativas da pergunta">
          {question.answers.map((answer, index) => (
            <button
              type="button"
              key={answer}
              onClick={() => setSelected(index)}
              aria-pressed={selected === index}
              className={`answer-option ${selected === index ? "selected" : ""}`}
            >
              <span className="answer-letter">{String.fromCharCode(65 + index)}</span>
              <span>{answer}</span>
              <span className="answer-indicator">{selected === index && <Check size={16} />}</span>
            </button>
          ))}
        </div>
        <div className="quiz-bottom">
          <span aria-live="polite">
            {selected === null
              ? "Selecione uma alternativa para visualizar."
              : `Alternativa ${String.fromCharCode(65 + selected)} selecionada. Sem correção nesta prévia.`}
          </span>
          <Link href="/resultados/" className="button-primary">
            <Flag size={16} />
            Ver resultado demonstrativo
          </Link>
        </div>
      </section>
      <div className="quiz-tip">
        <Lightbulb size={19} />
        <p>Não saber também é um começo. Cada pergunta abre uma nova porta.</p>
      </div>
      <div className="quiz-preview-footer">
        <Play size={13} />
        <span>Esta é uma prévia visual da partida. As mecânicas chegam na próxima etapa.</span>
      </div>
    </PageTransition>
  );
}
