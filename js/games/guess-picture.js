"use strict";

window.GuessPictureGame = (() => {
  const QUESTION_COUNT = 10;
  let difficulty = "Easy";
  let questions = [];
  let currentIndex = 0;
  let hintCount = 0;
  let concealedTiles = [];
  let attempts = 0;
  let resolved = false;
  let score = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let practiceIds = [];

  const elements = {
    score: document.getElementById("picture-score"),
    questionCount: document.getElementById("picture-question-count"),
    difficulty: document.getElementById("picture-difficulty"),
    progressBar: document.getElementById("picture-progress-bar"),
    progressTrack: document.querySelector("#guess-picture .progress-track"),
    image: document.getElementById("picture-image"),
    concealer: document.getElementById("picture-concealer"),
    hintButton: document.getElementById("picture-hint"),
    feedback: document.getElementById("picture-feedback"),
    options: document.getElementById("picture-options"),
    next: document.getElementById("picture-next"),
    replay: document.getElementById("picture-replay")
  };

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
  }

  function initialConcealedCount() {
    if (difficulty === "Hard") {
      return 8;
    }
    if (difficulty === "Normal") {
      return 6;
    }
    return 3;
  }

  function start(selectedDifficulty) {
    difficulty = ["Easy", "Normal", "Hard"].includes(selectedDifficulty) ? selectedDifficulty : "Easy";
    const categoryId = window.VocabularyStorage.load().selectedCategory;
    questions = shuffle(window.VocabularyData.getByCategory(categoryId)).slice(0, QUESTION_COUNT);
    currentIndex = 0;
    score = 0;
    correctCount = 0;
    incorrectCount = 0;
    practiceIds = [];
    renderQuestion();
  }

  function renderConcealer() {
    elements.concealer.innerHTML = "";
    for (let index = 0; index < 9; index += 1) {
      const tile = document.createElement("span");
      tile.className = concealedTiles.includes(index) ? "concealed-tile" : "concealed-tile is-revealed";
      elements.concealer.appendChild(tile);
    }
  }

  function getOptions(target) {
    const categoryId = window.VocabularyStorage.load().selectedCategory;
    const pool = window.VocabularyData.getByCategory(categoryId);
    const distractors = shuffle(pool.filter((item) => item.id !== target.id));
    return shuffle([target, ...distractors.slice(0, 3)]);
  }

  function renderQuestion() {
    const target = questions[currentIndex];
    hintCount = 0;
    attempts = 0;
    resolved = false;
    concealedTiles = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, initialConcealedCount());

    elements.score.textContent = String(score);
    elements.questionCount.textContent = `Question ${currentIndex + 1} of ${QUESTION_COUNT}`;
    elements.difficulty.textContent = difficulty;
    elements.progressTrack.setAttribute("aria-valuenow", String(currentIndex + 1));
    elements.progressBar.style.width = `${((currentIndex + 1) / QUESTION_COUNT) * 100}%`;
    elements.image.src = target.image;
    elements.image.alt = "A partially concealed vocabulary picture";
    elements.feedback.textContent = "";
    elements.feedback.className = "picture-feedback";
    elements.next.hidden = true;
    elements.hintButton.disabled = false;
    elements.hintButton.innerHTML = `Reveal hint <span aria-hidden="true">+</span>`;
    renderConcealer();

    elements.options.innerHTML = "";
    getOptions(target).forEach((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "picture-option";
      button.textContent = item.word;
      button.dataset.answerId = item.id;
      button.addEventListener("click", () => chooseAnswer(button, item, target));
      elements.options.appendChild(button);
    });
  }

  function revealHint() {
    if (resolved || concealedTiles.length === 0) {
      return;
    }

    hintCount += 1;
    const revealCount = difficulty === "Easy" ? 2 : 3;
    const revealed = concealedTiles.slice(0, revealCount);
    concealedTiles = concealedTiles.filter((tile) => !revealed.includes(tile));
    renderConcealer();
    elements.hintButton.textContent = concealedTiles.length ? `Reveal hint (${hintCount})` : "Picture fully revealed";
    elements.hintButton.disabled = concealedTiles.length === 0;
  }

  function chooseAnswer(button, selected, target) {
    if (resolved) {
      return;
    }

    attempts += 1;
    if (selected.id === target.id) {
      resolved = true;
      const earned = window.VocabularyScoring.pictureHintScore(hintCount);
      score += earned;
      correctCount += 1;
      elements.score.textContent = String(score);
      button.classList.add("is-correct");
      Array.from(elements.options.children).forEach((option) => {
        option.disabled = true;
      });
      concealedTiles = [];
      renderConcealer();
      elements.hintButton.disabled = true;
      elements.feedback.className = "picture-feedback is-correct";
      elements.feedback.innerHTML = `<strong>Correct!</strong><span>${target.word}${window.VocabularyStorage.load().indonesianTranslations ? ` — ${target.translation}` : ""} · ${earned} points</span>`;
      elements.next.hidden = false;
      return;
    }

    button.classList.add("is-wrong");
    button.disabled = true;
    elements.feedback.className = "picture-feedback is-wrong";

    if (attempts >= 3) {
      resolved = true;
      incorrectCount += 1;
      if (!practiceIds.includes(target.id)) {
        practiceIds.push(target.id);
      }
      Array.from(elements.options.children).forEach((option) => {
        option.disabled = true;
        if (option.dataset.answerId === target.id) {
          option.classList.add("is-correct");
        }
      });
      concealedTiles = [];
      renderConcealer();
      elements.hintButton.disabled = true;
      elements.feedback.innerHTML = `<strong>The answer is ${target.word}.</strong>${window.VocabularyStorage.load().indonesianTranslations ? `<span>${target.translation}</span>` : ""}`;
      elements.next.hidden = false;
      return;
    }

    const remaining = 3 - attempts;
    elements.feedback.innerHTML = `<strong>Not quite.</strong><span>${remaining} ${remaining === 1 ? "try" : "tries"} left</span>`;
  }

  function nextQuestion() {
    if (!resolved) {
      return;
    }
    if (currentIndex + 1 >= QUESTION_COUNT) {
      finishRound();
      return;
    }
    currentIndex += 1;
    renderQuestion();
  }

  function finishRound() {
    const finalScore = score + 10;
    const percentage = Math.round((score / (QUESTION_COUNT * 30)) * 100);

    window.VocabularyStorage.update((state) => {
      const categoryId = state.selectedCategory;
      const categoryStats = state.categoryStats[categoryId];
      const categoryPractice = new Set(categoryStats.practiceIds);
      practiceIds.forEach((id) => categoryPractice.add(id));
      const practiceSet = new Set(state.practiceIds);
      practiceIds.forEach((id) => practiceSet.add(id));
      const recent = ["Guess the Picture", ...state.recentlyPlayedModes].filter((mode, index, modes) => modes.indexOf(mode) === index).slice(0, 5);
      const recentlyPlayedCategories = [categoryId, ...(state.recentlyPlayedCategories || [])].filter((id, index, ids) => ids.indexOf(id) === index).slice(0, 5);
      return {
        ...state,
        completedRounds: state.completedRounds + 1,
        totalQuestions: state.totalQuestions + QUESTION_COUNT,
        correctAnswers: state.correctAnswers + correctCount,
        totalPoints: state.totalPoints + finalScore,
        bestScores: {
          ...state.bestScores,
          guessPicture: Math.max(state.bestScores.guessPicture, finalScore)
        },
        practiceIds: [...practiceSet],
        recentlyPlayedModes: recent,
        recentlyPlayedCategories,
        categoryStats: {
          ...state.categoryStats,
          [categoryId]: {
            ...categoryStats,
            completedRounds: categoryStats.completedRounds + 1,
            totalQuestions: categoryStats.totalQuestions + QUESTION_COUNT,
            correctAnswers: categoryStats.correctAnswers + correctCount,
            bestScores: {
              ...categoryStats.bestScores,
              guessPicture: Math.max(categoryStats.bestScores.guessPicture, finalScore)
            },
            practiceIds: [...categoryPractice]
          }
        }
      };
    });

    window.VocabularyResults.render({
      prefix: "picture",
      total: QUESTION_COUNT,
      correct: correctCount,
      finalScore,
      questionPoints: score,
      maximumQuestionPoints: QUESTION_COUNT * 30,
      incorrectIds: practiceIds
    });
    document.getElementById("picture-result-message").textContent =
      percentage >= 90 ? "Fantastic guessing!" : percentage >= 70 ? "Nice work!" : "Good practice!";

    window.dispatchEvent(new CustomEvent("vocabulary:progress-updated"));
    document.querySelectorAll("[data-screen-panel]").forEach((panel) => {
      panel.hidden = true;
      panel.classList.remove("is-active");
    });
    const results = document.getElementById("picture-results");
    results.hidden = false;
    results.classList.add("is-active");
  }

  elements.hintButton.addEventListener("click", revealHint);
  elements.replay.addEventListener("click", () => {
    const target = questions[currentIndex];
    if (target) {
      window.VocabularyAudio.speakWord(target.pronunciation);
    }
  });
  elements.next.addEventListener("click", nextQuestion);
  document.getElementById("picture-play-again").addEventListener("click", () => {
    start(difficulty);
    document.querySelectorAll("[data-screen-panel]").forEach((panel) => {
      panel.hidden = true;
      panel.classList.remove("is-active");
    });
    const game = document.getElementById("guess-picture");
    game.hidden = false;
    game.classList.add("is-active");
  });

  return { start, revealHint };
})();
