import test from "node:test";
import assert from "node:assert/strict";
import { questions, questionById } from "../src/data/questions.ts";
import { createBrowserStore } from "../src/lib/browser-store.ts";
import { startGame, submitAnswer, nextQuestion, selectResult } from "../src/lib/game-store.ts";
import {
  advanceSession,
  answerSession,
  createSession,
  emptyGameData,
  filterHistory,
  finishGame,
  getStats,
  parseGameData,
  rankHistory,
  secondsRemaining,
} from "../src/lib/game.ts";

const now = 1_800_000_000_000;
const preferences = { category: "gerais", difficulty: "medio" };
const session = (id = "test", category = "gerais", difficulty = "medio") =>
  createSession({ category, difficulty }, id, now, () => 0.3);

function complete(id, right = true, delay = 1000) {
  let game = session(id);
  for (let index = 0; index < 5; index++) {
    const question = questionById.get(game.questionIds[index]);
    game = answerSession(
      game,
      right ? question.correctIndex : (question.correctIndex + 1) % 4,
      game.questionStartedAt + delay,
    );
    game = advanceSession(game, game.answers[index].answeredAt + 100);
  }
  return game;
}

test("banco: 90 perguntas únicas, 5 por categoria/dificuldade e 4 alternativas", () => {
  assert.equal(questions.length, 90);
  assert.equal(new Set(questions.map((q) => q.id)).size, 90);
  assert.equal(new Set(questions.map((q) => q.prompt)).size, 90);
  const groups = new Map();
  for (const question of questions) {
    assert.equal(question.answers.length, 4);
    assert.equal(new Set(question.answers).size, 4);
    assert.ok(question.correctIndex >= 0 && question.correctIndex < 4);
    assert.ok(question.explanation.length > 20);
    const key = question.category + question.difficulty;
    groups.set(key, (groups.get(key) ?? 0) + 1);
  }
  assert.equal(groups.size, 18);
  for (const count of groups.values()) assert.equal(count, 5);
});

test("sorteio: todas as combinações têm 5 perguntas sem repetição e alternativas permutadas", () => {
  for (const category of new Set(questions.map((q) => q.category))) {
    for (const difficulty of ["facil", "medio", "dificil"]) {
      const game = session("test", category, difficulty);
      assert.equal(new Set(game.questionIds).size, 5);
      assert.ok(
        game.questionIds.every(
          (id) =>
            questionById.get(id).category === category &&
            questionById.get(id).difficulty === difficulty,
        ),
      );
      for (const order of game.optionOrders) assert.deepEqual([...order].sort(), [0, 1, 2, 3]);
    }
  }
  const first = createSession(preferences, "a", now, () => 0.1);
  const second = createSession(preferences, "b", now, () => 0.9);
  assert.notDeepEqual(first.questionIds, second.questionIds);
});

test("tempo real: limite de 30 s, atraso da aba e resposta no prazo final", () => {
  const game = session();
  assert.equal(secondsRemaining(game, now), 30);
  assert.equal(secondsRemaining(game, now + 29_999), 1);
  assert.equal(secondsRemaining(game, now + 90_000), 0);
  assert.equal(answerSession(game, null, now + 10_000), game);
  const late = answerSession(game, 1, now + 30_000);
  assert.equal(late.answers[0].selectedIndex, null);
  assert.equal(late.answers[0].answeredAt, now + 30_000);
  assert.equal(getStats(late).timeouts, 1);
  assert.equal(getStats(late).score, 0);
  assert.notEqual(answerSession(game, 1, now + 29_999).answers[0].selectedIndex, null);
});

test("resposta única, avanço protegido e prazo novo somente após continuar", () => {
  const game = session();
  assert.equal(advanceSession(game, now), game);
  assert.equal(answerSession(game, -1, now), game);
  const answered = answerSession(game, 0, now + 1000);
  assert.equal(answerSession(answered, 1, now + 2000), answered);
  const next = advanceSession(answered, now + 45_000);
  assert.equal(next.currentIndex, 1);
  assert.equal(secondsRemaining(next, now + 45_000), 30);
  const saved = parseGameData(JSON.stringify({ ...emptyGameData, active: next }), now + 45_001);
  assert.equal(saved.active.questionStartedAt, next.questionStartedAt);
  assert.deepEqual(saved.active.optionOrders, next.optionOrders);
});

test("fluxo completo: pontuação, sequência, resultados reais e conclusão idempotente", () => {
  const game = complete("finished");
  const stats = getStats(game);
  assert.equal(stats.correct, 5);
  assert.equal(stats.accuracy, 100);
  assert.equal(stats.bestStreak, 5);
  assert.equal(stats.score, 5 * (150 + 29) + 100);
  assert.equal(stats.timeMs, 5000);
  let data = finishGame(emptyGameData, game);
  data = finishGame(data, game);
  assert.equal(data.active, null);
  assert.equal(data.history.length, 1);
  assert.equal(data.resultId, game.id);
  assert.equal(parseGameData(JSON.stringify(data), now + 10_000).history.length, 1);
});

test("erro encerra sequência e não pontua", () => {
  let game = session();
  for (let i = 0; i < 3; i++) {
    const correctIndex = questionById.get(game.questionIds[i]).correctIndex;
    game = answerSession(
      game,
      i === 1 ? (correctIndex + 1) % 4 : correctIndex,
      game.questionStartedAt + 1000,
    );
    game = advanceSession(game, game.answers.at(-1).answeredAt + 100);
  }
  assert.equal(getStats(game).bestStreak, 1);
  assert.equal(getStats(game).streak, 1);
  assert.equal(getStats(game).score, 358);
});

test("JSON inválido, versões desconhecidas, perguntas e respostas adulteradas são tratados", () => {
  for (const raw of [null, "{", "null", '"texto"', '{"version":99}'])
    assert.deepEqual(parseGameData(raw, now), emptyGameData);
  const game = session();
  for (const patch of [
    { questionIds: ["inexistente"] },
    { optionOrders: [[0, 0, 1, 2]] },
    { currentIndex: 99 },
    { questionStartedAt: now + 1000 },
    { category: "invalida" },
    { questionIds: ["a", "b", "c", "d", "e"], category: undefined, difficulty: undefined },
  ]) {
    assert.equal(
      parseGameData(JSON.stringify({ ...emptyGameData, active: { ...game, ...patch } }), now)
        .active,
      null,
    );
  }
  const finished = complete("valid");
  const data = parseGameData(
    JSON.stringify({
      version: 1,
      active: {},
      history: [finished, finished, { invalid: true }],
      resultId: "missing",
    }),
    now + 10_000,
  );
  assert.equal(data.history.length, 1);
  assert.equal(data.resultId, "valid");
  const invalidAnswer = structuredClone(finished);
  invalidAnswer.answers[0].selectedIndex = 50;
  assert.equal(
    parseGameData(JSON.stringify({ ...emptyGameData, history: [invalidAnswer] }), now + 10_000)
      .history.length,
    0,
  );
});

test("ranking real: ordem, desempate por tempo e filtro da semana desde segunda-feira", () => {
  const fast = complete("fast", true, 500);
  const slow = complete("slow", true, 900);
  const wrong = complete("wrong", false);
  assert.deepEqual(
    rankHistory([wrong, slow, fast]).map((item) => item.id),
    ["fast", "slow", "wrong"],
  );
  const wednesday = new Date(2026, 11, 9, 12).getTime();
  const monday = new Date(2026, 11, 7).getTime();
  const recent = { ...fast, completedAt: monday };
  const older = { ...slow, completedAt: monday - 1 };
  assert.deepEqual(filterHistory([recent, older], "week", wednesday), [recent]);
  assert.equal(filterHistory([recent, older], "all", wednesday).length, 2);
});

test("LocalStorage: gravação, eventos, limpeza externa e fallback quando indisponível", () => {
  const target = new EventTarget();
  const values = new Map();
  let blocked = false;
  globalThis.window = {
    addEventListener: target.addEventListener.bind(target),
    removeEventListener: target.removeEventListener.bind(target),
    dispatchEvent: target.dispatchEvent.bind(target),
    localStorage: {
      getItem(key) {
        if (blocked) throw new Error("blocked");
        return values.get(key) ?? null;
      },
      setItem(key, value) {
        if (blocked) throw new Error("quota");
        values.set(key, value);
      },
    },
  };
  try {
    const store = createBrowserStore("test");
    let changes = 0;
    const unsubscribe = store.subscribe(() => changes++);
    store.write("first");
    assert.equal(store.getSnapshot(), "first");
    assert.equal(changes, 1);
    values.clear();
    const event = new Event("storage");
    Object.defineProperty(event, "key", { value: null });
    target.dispatchEvent(event);
    assert.equal(store.getSnapshot(), null);
    assert.equal(changes, 2);
    blocked = true;
    store.write("fallback");
    assert.equal(store.getSnapshot(), "fallback");
    assert.equal(store.isPersistent(), false);
    blocked = false;
    store.write("restored");
    assert.equal(store.isPersistent(), true);
    const loaded = createBrowserStore("test");
    assert.equal(loaded.getSnapshot(), "restored");
    blocked = true;
    assert.equal(loaded.getSnapshot(), "restored");
    assert.equal(loaded.isPersistent(), false);
    unsubscribe();
  } finally {
    delete globalThis.window;
  }
});

test("fluxo integrado do armazenamento: iniciar, responder, retomar, concluir, repetir e consultar histórico", (context) => {
  context.mock.timers.enable({ apis: ["Date"], now });
  const target = new EventTarget();
  const values = new Map();
  globalThis.window = {
    addEventListener: target.addEventListener.bind(target),
    removeEventListener: target.removeEventListener.bind(target),
    dispatchEvent: target.dispatchEvent.bind(target),
    localStorage: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    },
  };
  const read = () => parseGameData(values.get("quizora:game:v1"));
  try {
    assert.equal(read().active, null);
    startGame(preferences);
    const id = read().active.id;
    nextQuestion(id, 0);
    assert.equal(read().active.currentIndex, 0);
    for (let i = 0; i < 5; i++) {
      const active = read().active;
      context.mock.timers.tick(1000);
      submitAnswer(id, i, questionById.get(active.questionIds[i]).correctIndex);
      submitAnswer(id, i, null);
      assert.equal(read().active.answers.length, i + 1);
      nextQuestion(id, i);
      nextQuestion(id, i);
    }
    assert.equal(read().history.length, 1);
    assert.equal(read().active, null);
    assert.equal(getStats(read().history[0]).accuracy, 100);
    startGame(read().history[0]);
    assert.notEqual(read().active.id, id);
    assert.equal(read().active.answers.length, 0);
    assert.equal(read().history.length, 1);
    context.mock.timers.tick(60_000);
    const resumed = read().active;
    submitAnswer(resumed.id, 0, 1);
    assert.equal(read().active.answers[0].selectedIndex, null);
    selectResult(id);
    assert.equal(read().resultId, id);
    selectResult("invalid");
    assert.equal(read().resultId, id);
    values.set("quizora:game:v1", "invalid json");
    startGame(preferences);
    assert.ok(read().active);
    assert.equal(read().history.length, 0);
  } finally {
    delete globalThis.window;
  }
});
