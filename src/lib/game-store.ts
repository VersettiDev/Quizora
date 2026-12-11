"use client";

import { useMemo, useSyncExternalStore } from "react";
import { createBrowserStore } from "./browser-store.ts";
import { advanceSession, answerSession, createSession, finishGame, parseGameData } from "./game.ts";
import type { GameData, QuizPreferences } from "../types/quiz.ts";

const store = createBrowserStore("quizora:game:v1");
const serverSnapshot = () => null;
const serverReady = () => false;
const clientReady = () => true;

function mutate(update: (data: GameData) => GameData) {
  const current = parseGameData(store.getSnapshot());
  const next = update(current);
  if (next !== current) store.write(JSON.stringify(next));
}

export function startGame(preferences: QuizPreferences) {
  const id =
    typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : Array.from(crypto.getRandomValues(new Uint32Array(4)), (value) => value.toString(16)).join(
          "-",
        );
  mutate((data) => ({
    ...data,
    active: createSession(preferences, id, Date.now()),
  }));
}

export function submitAnswer(sessionId: string, index: number, selected: number | null) {
  mutate((data) => {
    const active = data.active;
    if (!active || active.id !== sessionId || active.currentIndex !== index) return data;
    const answered = answerSession(active, selected, Date.now());
    return answered === active ? data : { ...data, active: answered };
  });
}

export function nextQuestion(sessionId: string, index: number) {
  mutate((data) => {
    const active = data.active;
    if (!active || active.id !== sessionId || active.currentIndex !== index) return data;
    const next = advanceSession(active, Date.now());
    return next === active ? data : finishGame(data, next);
  });
}

export function selectResult(id: string) {
  mutate((data) =>
    data.history.some((item) => item.id === id) ? { ...data, resultId: id } : data,
  );
}

export function useGameData() {
  const raw = useSyncExternalStore(store.subscribe, store.getSnapshot, serverSnapshot);
  const ready = useSyncExternalStore(store.subscribe, clientReady, serverReady);
  const persistent = useSyncExternalStore(store.subscribe, store.isPersistent, () => true);
  const data = useMemo(() => parseGameData(raw), [raw]);
  return { ...data, ready, persistent };
}
