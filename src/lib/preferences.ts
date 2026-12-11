"use client";

import { useMemo, useSyncExternalStore } from "react";
import { categories, defaultPreferences, difficulties } from "@/data/quiz";
import type { QuizPreferences } from "@/types/quiz";

const STORAGE_KEY = "quizora:preferences:v1";
const CHANGE_EVENT = "quizora:preferences-change";
let memorySnapshot: string | null = null;
let memoryOnly = false;

function subscribe(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getSnapshot() {
  if (memoryOnly) return memorySnapshot;
  try {
    memorySnapshot = window.localStorage.getItem(STORAGE_KEY);
    return memorySnapshot;
  } catch {
    memoryOnly = true;
    return memorySnapshot;
  }
}

function parsePreferences(raw: string | null): QuizPreferences {
  if (!raw) return defaultPreferences;
  try {
    const value = JSON.parse(raw);
    if (
      value.version !== 1 ||
      !categories.some((item) => item.id === value.category) ||
      !difficulties.some((item) => item.id === value.difficulty)
    )
      return defaultPreferences;
    return { category: value.category, difficulty: value.difficulty };
  } catch {
    return defaultPreferences;
  }
}

export function useQuizPreferences() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => null);
  const preferences = useMemo(() => parsePreferences(snapshot), [snapshot]);

  function updatePreferences(patch: Partial<QuizPreferences>) {
    const next = { ...parsePreferences(getSnapshot()), ...patch, version: 1 };
    memorySnapshot = JSON.stringify(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, memorySnapshot);
      memoryOnly = false;
    } catch {
      memoryOnly = true;
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return { preferences, updatePreferences };
}
