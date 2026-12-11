"use client";

import {
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Flame,
  Layers3,
  Leaf,
  Play,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { startGame } from "@/lib/game-store";
import { QuizArtwork } from "@/components/brand";
import { CategoryIcon, PageHeading, PageTransition } from "@/components/ui";
import { categories, difficulties } from "@/data/quiz";
import { useQuizPreferences } from "@/lib/preferences";

export function ExploreScreen() {
  const router = useRouter();
  const { preferences, updatePreferences } = useQuizPreferences();
  const category = categories.find((item) => item.id === preferences.category)!;
  const difficulty = difficulties.find((item) => item.id === preferences.difficulty)!;

  return (
    <PageTransition>
      <PageHeading
        eyebrow="BEM-VINDO AO QUIZORA"
        title="A curiosidade é o seu superpoder."
        description="Escolha um assunto, desafie sua mente e descubra algo novo."
        aside={
          <span className="welcome-note">
            <Sparkles size={16} /> Sempre há algo para aprender
          </span>
        }
      />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="hero-kicker">
            <span /> PARA MENTES QUE NÃO PARAM
          </span>
          <h2 id="hero-title">
            Pequenas perguntas.
            <br />
            <span>Grandes descobertas.</span>
          </h2>
          <p>
            Do “eu já sabia” ao “não fazia ideia”.
            <br />
            Seu próximo conhecimento começa com uma pergunta.
          </p>
          <a href="#categorias" className="hero-link">
            <span className="hero-link-icon">
              <Play size={13} fill="currentColor" />
            </span>
            Encontre seu próximo desafio
            <ChevronDown size={16} />
          </a>
        </div>
        <QuizArtwork />
        <div className="hero-bottom-label">
          UM UNIVERSO INTEIRO PARA EXPLORAR <span>✦</span>
        </div>
      </section>
      <div className="explore-layout">
        <section id="categorias" className="categories-section" aria-labelledby="categories-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow">SIGA SUA CURIOSIDADE</span>
              <h2 id="categories-title">Qual é a sua vibe hoje?</h2>
            </div>
            <span className="count-label">6 universos</span>
          </div>
          <div className="categories-grid" role="group" aria-label="Selecione uma categoria">
            {categories.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => updatePreferences({ category: item.id })}
                aria-pressed={preferences.category === item.id}
                className={`category-card tone-${item.color} ${preferences.category === item.id ? "selected" : ""}`}
              >
                <div className="category-card-top">
                  <span className="category-icon">
                    <CategoryIcon id={item.id} />
                  </span>
                  <span
                    className={`category-check ${preferences.category === item.id ? "checked" : ""}`}
                  >
                    {preferences.category === item.id && <Check size={12} />}
                  </span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="category-meta">
                  <Layers3 size={12} />
                  <span>{item.count} perguntas</span>
                </div>
              </button>
            ))}
          </div>
          <div className="discovery-note">
            <div className="discovery-note-icon">
              <Leaf size={20} />
            </div>
            <div>
              <strong>Um pouquinho melhor a cada pergunta.</strong>
              <p>Aqui, o mais importante é o que você descobre pelo caminho.</p>
            </div>
            <span aria-hidden="true">✦</span>
          </div>
        </section>
        <aside className="setup-card" aria-labelledby="setup-title">
          <div className="setup-heading">
            <span className="setup-icon">
              <SlidersHorizontal size={19} />
            </span>
            <div>
              <span className="eyebrow">DO SEU JEITO</span>
              <h2 id="setup-title">Prepare seu desafio</h2>
            </div>
          </div>
          <div className={`selected-category tone-${category.color}`}>
            <span className="category-icon">
              <CategoryIcon id={category.id} size={21} />
            </span>
            <div>
              <span>Categoria selecionada</span>
              <strong>{category.name}</strong>
            </div>
            <Check size={16} className="selected-category-check" />
          </div>
          <fieldset className="difficulty-fieldset">
            <legend>Nível de dificuldade</legend>
            <div className="difficulty-options">
              {difficulties.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={preferences.difficulty === item.id}
                  className={preferences.difficulty === item.id ? "selected" : ""}
                  onClick={() => updatePreferences({ difficulty: item.id })}
                >
                  {index === 0 ? (
                    <Leaf size={14} />
                  ) : index === 1 ? (
                    <Zap size={14} />
                  ) : (
                    <Flame size={14} />
                  )}{" "}
                  {item.name}
                </button>
              ))}
            </div>
            <p className="difficulty-description">{difficulty.detail}</p>
          </fieldset>
          <div className="session-details">
            <div>
              <CircleHelp size={17} />
              <span>Perguntas</span>
              <strong>5</strong>
            </div>
            <div>
              <Clock3 size={17} />
              <span>Tempo por pergunta</span>
              <strong>30 s</strong>
            </div>
            <div>
              <Trophy size={17} />
              <span>Seu objetivo</span>
              <strong>Aprender!</strong>
            </div>
          </div>
          <button
            type="button"
            className="button-primary start-button"
            onClick={() => {
              startGame(preferences);
              router.push("/partida/");
            }}
          >
            <Play size={17} fill="currentColor" />
            Iniciar partida
          </button>
          <p className="setup-caption">Cinco perguntas. Uma nova descoberta.</p>
          <div className="local-storage-note">
            <ShieldCheck size={15} />
            <span>Preferências salvas neste navegador</span>
          </div>
        </aside>
      </div>
      <div className="bottom-note">
        <span>QUANDO A CURIOSIDADE ENCONTRA A DIVERSÃO.</span>
        <span>
          Esse é o jeito Quizora de aprender. <Sparkles size={13} />
        </span>
      </div>
    </PageTransition>
  );
}
