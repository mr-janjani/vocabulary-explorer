"use strict";

window.VocabularyStorage = (() => {
  const STORAGE_KEY = "vocabularyExplorer";
  const STORAGE_VERSION = 3;

  function createDefaultState() {
    return {
      version: STORAGE_VERSION,
      selectedDifficulty: "Normal",
      language: "english",
      indonesianTranslations: false,
      selectedCategory: "classroom-objects",
      completedRounds: 0,
      totalQuestions: 0,
      correctAnswers: 0,
      bestScores: {
        listenChoose: 0,
        wordMatch: 0,
        spellIt: 0,
        guessPicture: 0
      },
      totalPoints: 0,
      practiceIds: [],
      recentlyPlayedModes: [],
      recentlyPlayedCategories: [],
      categoryStats: {
        "classroom-objects": {
          completedRounds: 0,
          totalQuestions: 0,
          correctAnswers: 0,
          bestScores: { listenChoose: 0, wordMatch: 0, spellIt: 0, guessPicture: 0 },
          practiceIds: []
        },
        "daily-actions": {
          completedRounds: 0,
          totalQuestions: 0,
          correctAnswers: 0,
          bestScores: { listenChoose: 0, wordMatch: 0, spellIt: 0, guessPicture: 0 },
          practiceIds: []
        },
        "animals": {
          completedRounds: 0,
          totalQuestions: 0,
          correctAnswers: 0,
          bestScores: { listenChoose: 0, wordMatch: 0, spellIt: 0, guessPicture: 0 },
          practiceIds: []
        },
        "fruits": {
          completedRounds: 0,
          totalQuestions: 0,
          correctAnswers: 0,
          bestScores: { listenChoose: 0, wordMatch: 0, spellIt: 0, guessPicture: 0 },
          practiceIds: []
        },
        "food": {
          completedRounds: 0,
          totalQuestions: 0,
          correctAnswers: 0,
          bestScores: { listenChoose: 0, wordMatch: 0, spellIt: 0, guessPicture: 0 },
          practiceIds: []
        }
      }
    };
  }

  function mergeValidState(raw) {
    const defaults = createDefaultState();
    if (!raw || typeof raw !== "object") {
      return defaults;
    }

    const state = {
      ...defaults,
      ...raw,
      bestScores: { ...defaults.bestScores, ...(raw.bestScores || {}) }
    };

    state.completedRounds = Number.isInteger(raw.completedRounds) && raw.completedRounds >= 0 ? raw.completedRounds : 0;
    state.totalQuestions = Number.isInteger(raw.totalQuestions) && raw.totalQuestions >= 0 ? raw.totalQuestions : 0;
    state.correctAnswers = Number.isInteger(raw.correctAnswers) && raw.correctAnswers >= 0 ? raw.correctAnswers : 0;
    state.totalPoints = Number.isInteger(raw.totalPoints) && raw.totalPoints >= 0 ? raw.totalPoints : 0;
    state.indonesianTranslations = typeof raw.indonesianTranslations === "boolean" ? raw.indonesianTranslations : false;
    state.selectedDifficulty = ["Easy", "Normal", "Hard"].includes(raw.selectedDifficulty) ? raw.selectedDifficulty : "Normal";
    state.language = state.indonesianTranslations ? "indonesian" : "english";
    state.practiceIds = Array.isArray(raw.practiceIds) ? raw.practiceIds.filter((id) => typeof id === "string") : [];
    state.recentlyPlayedModes = Array.isArray(raw.recentlyPlayedModes) ? raw.recentlyPlayedModes.filter((mode) => typeof mode === "string").slice(0, 5) : [];
    state.recentlyPlayedCategories = Array.isArray(raw.recentlyPlayedCategories) ? raw.recentlyPlayedCategories.filter((category) => typeof category === "string").slice(0, 5) : [];
    state.selectedCategory = ["classroom-objects", "daily-actions", "animals", "fruits", "food"].includes(raw.selectedCategory) ? raw.selectedCategory : "classroom-objects";

    ["classroom-objects", "daily-actions", "animals", "fruits", "food"].forEach((categoryId) => {
      const source = raw.categoryStats?.[categoryId] || {};
      const migrated = categoryId === "classroom-objects" && raw.version === 1
        ? {
            completedRounds: state.completedRounds,
            totalQuestions: state.totalQuestions,
            correctAnswers: state.correctAnswers,
            bestScores: state.bestScores,
            practiceIds: state.practiceIds
          }
        : source;
      const current = defaults.categoryStats[categoryId];
      const bestScores = { ...current.bestScores, ...(migrated.bestScores || {}) };
      Object.keys(bestScores).forEach((mode) => {
        bestScores[mode] = Number.isInteger(bestScores[mode]) && bestScores[mode] >= 0 ? bestScores[mode] : 0;
      });
      state.categoryStats[categoryId] = {
        completedRounds: Number.isInteger(migrated.completedRounds) && migrated.completedRounds >= 0 ? migrated.completedRounds : current.completedRounds,
        totalQuestions: Number.isInteger(migrated.totalQuestions) && migrated.totalQuestions >= 0 ? migrated.totalQuestions : current.totalQuestions,
        correctAnswers: Number.isInteger(migrated.correctAnswers) && migrated.correctAnswers >= 0 ? migrated.correctAnswers : current.correctAnswers,
        bestScores,
        practiceIds: Array.isArray(migrated.practiceIds) ? migrated.practiceIds.filter((id) => typeof id === "string") : []
      };
    });

    Object.keys(state.bestScores).forEach((mode) => {
      state.bestScores[mode] = Number.isInteger(state.bestScores[mode]) && state.bestScores[mode] >= 0 ? state.bestScores[mode] : 0;
    });

    return state;
  }

  function load() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        return createDefaultState();
      }
      const parsed = JSON.parse(stored);
      const state = mergeValidState(parsed);

      if (
        parsed.version !== STORAGE_VERSION ||
        JSON.stringify(parsed) !== JSON.stringify(state)
      ) {
        save(state);
      }
      return state;
    } catch (_error) {
      const state = createDefaultState();
      save(state);
      return state;
    }
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (_error) {
      return false;
    }
  }

  function reset() {
    const state = createDefaultState();
    save(state);
    return state;
  }

  function update(mutator) {
    const state = load();
    const nextState = typeof mutator === "function" ? mutator(state) : state;
    save(nextState);
    return nextState;
  }

  return {
    STORAGE_KEY,
    STORAGE_VERSION,
    createDefaultState,
    load,
    save,
    reset,
    update
  };
})();
