import { questions, questionById } from "../data/questions.ts";
import type { Answer, GameData, GameSession, QuizPreferences } from "../types/quiz.ts";

export const QUESTION_COUNT = 5;
export const QUESTION_TIME_MS = 30_000;
export const HISTORY_LIMIT = 100;
export const emptyGameData: GameData = { version: 1, active: null, history: [], resultId: null };
const basePoints = { facil: 100, medio: 150, dificil: 200 };

export function shuffle<T>(items: readonly T[], random = Math.random): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

export function createSession(
  preferences: QuizPreferences,
  id: string,
  now: number,
  random = Math.random,
): GameSession {
  const pool = questions.filter(
    (question) =>
      question.category === preferences.category && question.difficulty === preferences.difficulty,
  );
  if (pool.length < QUESTION_COUNT)
    throw new Error("Não há perguntas suficientes para esse desafio.");
  return {
    category: preferences.category,
    difficulty: preferences.difficulty,
    id,
    createdAt: now,
    questionIds: shuffle(pool, random)
      .slice(0, QUESTION_COUNT)
      .map((item) => item.id),
    optionOrders: Array.from({ length: QUESTION_COUNT }, () => shuffle([0, 1, 2, 3], random)),
    currentIndex: 0,
    questionStartedAt: now,
    answers: [],
    completedAt: null,
  };
}

export function secondsRemaining(session: GameSession, now: number) {
  const answer = session.answers[session.currentIndex];
  return Math.max(
    0,
    Math.min(
      30,
      Math.ceil(
        (session.questionStartedAt + QUESTION_TIME_MS - (answer?.answeredAt ?? now)) / 1000,
      ),
    ),
  );
}

export function answerSession(
  session: GameSession,
  selectedIndex: number | null,
  now: number,
): GameSession {
  if (session.completedAt !== null || session.answers.length !== session.currentIndex)
    return session;
  if (
    selectedIndex !== null &&
    (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex > 3)
  )
    return session;
  const deadline = session.questionStartedAt + QUESTION_TIME_MS;
  if (selectedIndex === null && now < deadline) return session;
  const answer: Answer = {
    questionId: session.questionIds[session.currentIndex],
    selectedIndex: now >= deadline ? null : selectedIndex,
    startedAt: session.questionStartedAt,
    answeredAt: Math.max(session.questionStartedAt, Math.min(now, deadline)),
  };
  return { ...session, answers: [...session.answers, answer] };
}

export function advanceSession(session: GameSession, now: number): GameSession {
  if (session.completedAt !== null || session.answers.length !== session.currentIndex + 1)
    return session;
  if (session.answers.length === QUESTION_COUNT)
    return { ...session, completedAt: Math.max(now, session.answers.at(-1)!.answeredAt) };
  return {
    ...session,
    currentIndex: session.currentIndex + 1,
    questionStartedAt: Math.max(now, session.answers.at(-1)!.answeredAt),
  };
}

export function getStats(session: GameSession) {
  let score = 0,
    correct = 0,
    streak = 0,
    bestStreak = 0,
    timeMs = 0,
    timeouts = 0;
  const outcomes = session.answers.map((answer) => {
    const isCorrect = answer.selectedIndex === questionById.get(answer.questionId)?.correctIndex;
    const elapsed = answer.answeredAt - answer.startedAt;
    timeMs += elapsed;
    if (answer.selectedIndex === null) timeouts++;
    if (isCorrect) {
      correct++;
      streak++;
      bestStreak = Math.max(bestStreak, streak);
      score +=
        basePoints[session.difficulty] +
        Math.ceil((QUESTION_TIME_MS - elapsed) / 1000) +
        Math.min(streak - 1, 4) * 10;
    } else streak = 0;
    return isCorrect;
  });
  return {
    score,
    correct,
    streak,
    bestStreak,
    timeMs,
    timeouts,
    outcomes,
    total: QUESTION_COUNT,
    accuracy: Math.round((correct / QUESTION_COUNT) * 100),
  };
}

export function finishGame(data: GameData, session: GameSession): GameData {
  if (session.completedAt === null) return { ...data, active: session };
  return {
    ...data,
    active: null,
    resultId: session.id,
    history: [session, ...data.history.filter((item) => item.id !== session.id)].slice(
      0,
      HISTORY_LIMIT,
    ),
  };
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function timestamp(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}
function option(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value < 4;
}

export function isSession(value: unknown, completed: boolean, now: number): value is GameSession {
  if (
    !record(value) ||
    typeof value.id !== "string" ||
    value.id.length < 1 ||
    value.id.length > 80 ||
    !timestamp(value.createdAt) ||
    value.createdAt > now ||
    !timestamp(value.questionStartedAt) ||
    value.questionStartedAt < value.createdAt ||
    value.questionStartedAt > now ||
    !Array.isArray(value.questionIds) ||
    value.questionIds.length !== QUESTION_COUNT ||
    new Set(value.questionIds).size !== QUESTION_COUNT ||
    !value.questionIds.every((id) => {
      if (typeof id !== "string") return false;
      const question = questionById.get(id);
      return (
        question !== undefined &&
        question.category === value.category &&
        question.difficulty === value.difficulty
      );
    }) ||
    !Array.isArray(value.optionOrders) ||
    value.optionOrders.length !== QUESTION_COUNT ||
    !value.optionOrders.every(
      (order) =>
        Array.isArray(order) &&
        order.length === 4 &&
        new Set(order).size === 4 &&
        order.every(option),
    ) ||
    !Number.isInteger(value.currentIndex) ||
    (value.currentIndex as number) < 0 ||
    (value.currentIndex as number) >= QUESTION_COUNT ||
    !Array.isArray(value.answers)
  )
    return false;
  const index = value.currentIndex as number;
  if (
    completed
      ? index !== QUESTION_COUNT - 1 ||
        value.answers.length !== QUESTION_COUNT ||
        !timestamp(value.completedAt) ||
        value.completedAt > now
      : value.completedAt !== null ||
        (value.answers.length !== index && value.answers.length !== index + 1)
  )
    return false;
  let previousEnd = value.createdAt;
  for (let i = 0; i < value.answers.length; i++) {
    const answer = value.answers[i];
    if (
      !record(answer) ||
      answer.questionId !== value.questionIds[i] ||
      !timestamp(answer.startedAt) ||
      !timestamp(answer.answeredAt) ||
      answer.startedAt < previousEnd ||
      answer.answeredAt < answer.startedAt ||
      answer.answeredAt > now ||
      answer.answeredAt - answer.startedAt > QUESTION_TIME_MS ||
      (answer.selectedIndex === null
        ? answer.answeredAt - answer.startedAt !== QUESTION_TIME_MS
        : !option(answer.selectedIndex) || answer.answeredAt - answer.startedAt >= QUESTION_TIME_MS)
    )
      return false;
    previousEnd = answer.answeredAt;
  }
  const currentAnswer = value.answers[index];
  if (
    currentAnswer
      ? currentAnswer.startedAt !== value.questionStartedAt
      : value.questionStartedAt < previousEnd
  )
    return false;
  return !completed || (value.completedAt as number) >= previousEnd;
}

export function parseGameData(raw: string | null, now = Date.now()): GameData {
  if (!raw) return emptyGameData;
  try {
    const value: unknown = JSON.parse(raw);
    if (!record(value) || value.version !== 1) return emptyGameData;
    const ids = new Set<string>();
    const history = (Array.isArray(value.history) ? value.history : [])
      .filter((item): item is GameSession => {
        if (!isSession(item, true, now) || ids.has(item.id)) return false;
        ids.add(item.id);
        return true;
      })
      .sort((a, b) => b.completedAt! - a.completedAt!)
      .slice(0, HISTORY_LIMIT);
    const active =
      isSession(value.active, false, now) && !ids.has(value.active.id) ? value.active : null;
    return {
      version: 1,
      active,
      history,
      resultId: history.some((item) => item.id === value.resultId)
        ? (value.resultId as string)
        : (history[0]?.id ?? null),
    };
  } catch {
    return emptyGameData;
  }
}

export function filterHistory(
  history: readonly GameSession[],
  period: "all" | "week",
  now: number,
) {
  const date = new Date(now);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return history.filter((item) => period === "all" || item.completedAt! >= date.getTime());
}

export function rankHistory(history: readonly GameSession[]) {
  return [...history].sort(
    (a, b) =>
      getStats(b).score - getStats(a).score ||
      getStats(b).correct - getStats(a).correct ||
      getStats(a).timeMs - getStats(b).timeMs ||
      a.completedAt! - b.completedAt!,
  );
}

export function formatTime(milliseconds: number) {
  const seconds = Math.ceil(milliseconds / 1000);
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}
