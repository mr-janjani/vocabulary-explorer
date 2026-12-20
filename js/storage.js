"use strict";

window.VocabularyStorage = (() => {
  const STORAGE_KEY = "vocabularyExplorer";
  const STORAGE_VERSION = 1;

  function createDefaultState() {
    return {
      version: STORAGE_VERSION,
      selectedDifficulty: "Normal",
      language: "english",
      indonesianTranslations: false,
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
      recentlyPlayedModes: []
    };
  }

  function mergeValidState(raw) {
    const defaults = createDefaultState();
    if (!raw || typeof raw !== "object" || raw.version !== STORAGE_VERSION) {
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
