"use strict";

window.WordMatchGame = (() => {
  let difficulty = "Easy";
  let pairs = [];
  let selectedPicture = null;
  let selectedWord = null;
  let matchedCount = 0;
  let score = 0;
  let incorrectMatches = 0;
  let pairAttempts = new Map();
  let practiceIds = [];

  const elements = {
    board: document.getElementById("match-board"),
    score: document.getElementById("match-score"),
    progressCount: document.getElementById("match-progress-count"),
    difficulty: document.getElementById("match-difficulty"),
    progressBar: document.getElementById("match-progress-bar"),
    progressTrack: document.querySelector("#word-match .progress-track")
  };

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
  }

  function pairCount() {
    if (difficulty === "Normal") {
      return 8;
    }
    if (difficulty === "Hard") {
      return 10;
    }
    return 5;
  }

  function start(selectedDifficulty) {
    difficulty = ["Easy", "Normal", "Hard"].includes(selectedDifficulty) ? selectedDifficulty : "Easy";
    const categoryId = window.VocabularyStorage.load().selectedCategory;
    pairs = shuffle(window.VocabularyData.getByCategory(categoryId)).slice(0, pairCount());
    selectedPicture = null;
    selectedWord = null;
    matchedCount = 0;
    score = 0;
    incorrectMatches = 0;
    pairAttempts = new Map(pairs.map((item) => [item.id, 0]));
    practiceIds = [];
    renderBoard();
  }

  function renderBoard() {
    elements.board.innerHTML = "";
    elements.board.className = `match-board match-board-${difficulty.toLowerCase()}`;
    elements.score.textContent = "0";
    elements.progressCount.textContent = `0 of ${pairs.length} pairs`;
    elements.difficulty.textContent = difficulty;
    elements.progressTrack.setAttribute("aria-valuemax", String(pairs.length));
    elements.progressTrack.setAttribute("aria-valuenow", "0");
    elements.progressBar.style.width = "0%";

    const pictureColumn = document.createElement("div");
    pictureColumn.className = "match-column match-picture-column";
    pictureColumn.setAttribute("aria-label", "Vocabulary pictures");

    const wordColumn = document.createElement("div");
    wordColumn.className = "match-column match-word-column";
    wordColumn.setAttribute("aria-label", "English words");

    shuffle(pairs).forEach((item) => {
      const picture = document.createElement("button");
      picture.type = "button";
      picture.className = "match-card match-picture";
      picture.dataset.id = item.id;
      picture._item = item;
      picture.setAttribute("aria-label", `Picture for vocabulary item`);
      picture.innerHTML = `<img src="${item.image}" alt="">`;
      picture.addEventListener("click", () => selectPicture(picture, item));
      pictureColumn.appendChild(picture);
    });

    shuffle(pairs).forEach((item) => {
      const word = document.createElement("button");
      word.type = "button";
      word.className = "match-card match-word";
      word.dataset.id = item.id;
      word.textContent = item.word;
      word.addEventListener("click", () => selectWord(word, item));
      wordColumn.appendChild(word);
    });

    elements.board.appendChild(pictureColumn);
    elements.board.appendChild(wordColumn);
  }

  function clearSelections() {
    if (selectedPicture) {
      selectedPicture.classList.remove("is-selected");
    }
    if (selectedWord) {
      selectedWord.classList.remove("is-selected");
    }
    selectedPicture = null;
    selectedWord = null;
  }

  function selectPicture(card, item) {
    if (card.disabled) {
      return;
    }
    card._item = item;
    if (selectedPicture) {
      selectedPicture.classList.remove("is-selected");
    }
    selectedPicture = card;
    card.classList.add("is-selected");
    if (selectedWord) {
      checkMatch(card, selectedWord, item, selectedWord._item);
    }
  }

  function selectWord(card, item) {
    if (card.disabled) {
      return;
    }
    card._item = item;
    if (selectedWord) {
      selectedWord.classList.remove("is-selected");
    }
    selectedWord = card;
    card.classList.add("is-selected");
    if (selectedPicture) {
      checkMatch(selectedPicture, card, selectedPicture._item, item);
    }
  }

  function checkMatch(pictureCard, wordCard, pictureItem, wordItem) {
    if (!pictureItem) {
      pictureCard._item = window.VocabularyData.getById(pictureCard.dataset.id);
      pictureItem = pictureCard._item;
    }

    if (pictureItem.id === wordItem.id) {
      pictureCard.disabled = true;
      wordCard.disabled = true;
      pictureCard.classList.remove("is-selected");
      wordCard.classList.remove("is-selected");
      pictureCard.classList.add("is-matched");
      wordCard.classList.add("is-matched");

      const attempts = pairAttempts.get(pictureItem.id) || 0;
      score += window.VocabularyScoring.attemptScore(attempts + 1);
      matchedCount += 1;
      elements.score.textContent = String(score);
      elements.progressCount.textContent = `${matchedCount} of ${pairs.length} pairs`;
      elements.progressTrack.setAttribute("aria-valuenow", String(matchedCount));
      elements.progressBar.style.width = `${(matchedCount / pairs.length) * 100}%`;
      clearSelections();

      if (matchedCount === pairs.length) {
        window.setTimeout(finishRound, 350);
      }
      return;
    }

    incorrectMatches += 1;
    const pictureId = pictureCard.dataset.id;
    const wordId = wordCard.dataset.id;
    pairAttempts.set(pictureId, (pairAttempts.get(pictureId) || 0) + 1);
    pairAttempts.set(wordId, (pairAttempts.get(wordId) || 0) + 1);
    if (!practiceIds.includes(pictureId)) {
      practiceIds.push(pictureId);
    }
    if (!practiceIds.includes(wordId)) {
      practiceIds.push(wordId);
    }

    pictureCard.classList.add("is-wrong");
    wordCard.classList.add("is-wrong");
    window.setTimeout(() => {
      pictureCard.classList.remove("is-wrong", "is-selected");
      wordCard.classList.remove("is-wrong", "is-selected");
    }, 420);
    clearSelections();
  }

  function finishRound() {
    const finalScore = score + 10;
    const percentage = Math.round((score / (pairs.length * 10)) * 100);
    window.VocabularyStorage.update((state) => {
      const categoryId = state.selectedCategory;
      const categoryStats = state.categoryStats[categoryId];
      const categoryPractice = new Set(categoryStats.practiceIds);
      practiceIds.forEach((id) => categoryPractice.add(id));
      const practiceSet = new Set(state.practiceIds);
      practiceIds.forEach((id) => practiceSet.add(id));
      const recent = ["Word Match", ...state.recentlyPlayedModes].filter((mode, index, modes) => modes.indexOf(mode) === index).slice(0, 5);
      const recentlyPlayedCategories = [categoryId, ...(state.recentlyPlayedCategories || [])].filter((id, index, ids) => ids.indexOf(id) === index).slice(0, 5);
      return {
        ...state,
        completedRounds: state.completedRounds + 1,
        totalQuestions: state.totalQuestions + pairs.length,
        correctAnswers: state.correctAnswers + matchedCount,
        totalPoints: state.totalPoints + finalScore,
        bestScores: {
          ...state.bestScores,
          wordMatch: Math.max(state.bestScores.wordMatch, finalScore)
        },
        practiceIds: [...practiceSet],
        recentlyPlayedModes: recent,
        recentlyPlayedCategories,
        categoryStats: {
          ...state.categoryStats,
          [categoryId]: {
            ...categoryStats,
            completedRounds: categoryStats.completedRounds + 1,
            totalQuestions: categoryStats.totalQuestions + pairs.length,
            correctAnswers: categoryStats.correctAnswers + matchedCount,
            bestScores: {
              ...categoryStats.bestScores,
              wordMatch: Math.max(categoryStats.bestScores.wordMatch, finalScore)
            },
            practiceIds: [...categoryPractice]
          }
        }
      };
    });

    window.VocabularyResults.render({
      prefix: "match",
      total: pairs.length,
      correct: matchedCount,
      finalScore,
      questionPoints: score,
      maximumQuestionPoints: pairs.length * 10,
      incorrectIds: practiceIds
    });
    document.getElementById("match-result-message").textContent =
      percentage >= 90 ? "Fantastic matching!" : percentage >= 70 ? "Nice work!" : "Good practice!";

    window.dispatchEvent(new CustomEvent("vocabulary:progress-updated"));
    document.querySelectorAll("[data-screen-panel]").forEach((panel) => {
      panel.hidden = true;
      panel.classList.remove("is-active");
    });
    const results = document.getElementById("match-results");
    results.hidden = false;
    results.classList.add("is-active");
  }

  document.getElementById("match-play-again").addEventListener("click", () => {
    start(difficulty);
    document.querySelectorAll("[data-screen-panel]").forEach((panel) => {
      panel.hidden = true;
      panel.classList.remove("is-active");
    });
    const game = document.getElementById("word-match");
    game.hidden = false;
    game.classList.add("is-active");
  });

  return { start };
})();
