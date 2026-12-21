"use strict";

window.SpellItGame = (() => {
  const QUESTION_COUNT = 10;
  let difficulty = "Easy";
  let questions = [];
  let currentIndex = 0;
  let selectedLetters = [];
  let availableTiles = [];
  let attempts = 0;
  let resolved = false;
  let score = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let practiceIds = [];

  const elements = {
    score: document.getElementById("spell-score"),
    questionCount: document.getElementById("spell-question-count"),
    difficulty: document.getElementById("spell-difficulty"),
    progressBar: document.getElementById("spell-progress-bar"),
    progressTrack: document.querySelector("#spell-it .progress-track"),
    image: document.getElementById("spell-image"),
    hint: document.getElementById("spell-hint"),
    selected: document.getElementById("selected-letters"),
    tiles: document.getElementById("letter-tiles"),
    feedback: document.getElementById("spell-feedback"),
    replay: document.getElementById("spell-replay"),
    clear: document.getElementById("spell-clear"),
    submit: document.getElementById("spell-submit"),
    next: document.getElementById("spell-next")
  };

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
  }

  function distractorCount() {
    if (difficulty === "Hard") {
      return 4;
    }
    if (difficulty === "Normal") {
      return 2;
    }
    return 0;
  }

  function randomLetters(count) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const letters = [];
    while (letters.length < count) {
      const letter = alphabet[Math.floor(Math.random() * alphabet.length)].toUpperCase();
      if (!letters.includes(letter)) {
        letters.push(letter);
      }
    }
    return letters;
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

  function renderQuestion() {
    const target = questions[currentIndex];
    attempts = 0;
    resolved = false;
    selectedLetters = [];

    const answerLetters = target.word.replace(/[^a-z]/gi, "").toUpperCase().split("");
    const extras = randomLetters(distractorCount());
    availableTiles = shuffle(answerLetters.map((letter, index) => ({ id: `letter-${index}-${letter}`, letter })).concat(
      extras.map((letter, index) => ({ id: `extra-${index}-${letter}`, letter }))
    ));

    elements.score.textContent = String(score);
    elements.questionCount.textContent = `Question ${currentIndex + 1} of ${QUESTION_COUNT}`;
    elements.difficulty.textContent = difficulty;
    elements.progressTrack.setAttribute("aria-valuenow", String(currentIndex + 1));
    elements.progressBar.style.width = `${((currentIndex + 1) / QUESTION_COUNT) * 100}%`;
    elements.image.src = target.image;
    elements.image.alt = "";
    elements.hint.textContent = difficulty === "Easy" ? target.word : "";
    elements.hint.hidden = difficulty !== "Easy";
    elements.feedback.textContent = "";
    elements.feedback.className = "spell-feedback";
    elements.next.hidden = true;
    elements.submit.disabled = false;
    elements.clear.disabled = false;
    renderLetters();
  }

  function renderLetters() {
    elements.selected.innerHTML = "";
    elements.tiles.innerHTML = "";

    selectedLetters.forEach((tile, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "selected-letter";
      button.textContent = tile.letter;
      button.setAttribute("aria-label", `Remove ${tile.letter} from position ${index + 1}`);
      button.addEventListener("click", () => {
        if (resolved) {
          return;
        }
        selectedLetters.splice(index, 1);
        availableTiles.push(tile);
        renderLetters();
      });
      elements.selected.appendChild(button);
    });

    availableTiles.forEach((tile) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "letter-tile";
      button.textContent = tile.letter;
      button.setAttribute("aria-label", `Add letter ${tile.letter}`);
      button.addEventListener("click", () => {
        if (resolved) {
          return;
        }
        availableTiles = availableTiles.filter((candidate) => candidate.id !== tile.id);
        selectedLetters.push(tile);
        renderLetters();
      });
      elements.tiles.appendChild(button);
    });
  }

  function clearSelected() {
    if (resolved) {
      return;
    }
    availableTiles = availableTiles.concat(selectedLetters);
    selectedLetters = [];
    renderLetters();
  }

  function submitAnswer() {
    if (resolved) {
      return;
    }
    const target = questions[currentIndex];
    const answer = selectedLetters.map((tile) => tile.letter).join("");

    if (!answer) {
      elements.feedback.className = "spell-feedback is-wrong";
      elements.feedback.textContent = "Choose some letters first.";
      return;
    }

    attempts += 1;
    if (answer.toLowerCase() === target.word.replace(/[^a-z]/gi, "").toLowerCase()) {
      resolved = true;
      const earned = window.VocabularyScoring.attemptScore(attempts);
      score += earned;
      correctCount += 1;
      elements.score.textContent = String(score);
      elements.feedback.className = "spell-feedback is-correct";
      elements.feedback.innerHTML = `<strong>Correct!</strong><span>${target.word}${window.VocabularyStorage.load().indonesianTranslations ? ` — ${target.translation}` : ""}</span>`;
      elements.submit.disabled = true;
      elements.clear.disabled = true;
      elements.next.hidden = false;
      return;
    }

    if (attempts >= 3) {
      resolved = true;
      incorrectCount += 1;
      if (!practiceIds.includes(target.id)) {
        practiceIds.push(target.id);
      }
      elements.feedback.className = "spell-feedback is-wrong";
      elements.feedback.innerHTML = `<strong>Answer:</strong><span>${target.word}${window.VocabularyStorage.load().indonesianTranslations ? ` — ${target.translation}` : ""}</span>`;
      elements.submit.disabled = true;
      elements.clear.disabled = true;
      elements.next.hidden = false;
      return;
    }

    const remaining = 3 - attempts;
    elements.feedback.className = "spell-feedback is-wrong";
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
    window.VocabularyAudio.stopAudio();
    const finalScore = score + 10;
    const percentage = Math.round((score / (QUESTION_COUNT * 10)) * 100);

    window.VocabularyStorage.update((state) => {
      const categoryId = state.selectedCategory;
      const categoryStats = state.categoryStats[categoryId];
      const categoryPractice = new Set(categoryStats.practiceIds);
      practiceIds.forEach((id) => categoryPractice.add(id));
      const practiceSet = new Set(state.practiceIds);
      practiceIds.forEach((id) => practiceSet.add(id));
      const recent = ["Spell It!", ...state.recentlyPlayedModes].filter((mode, index, modes) => modes.indexOf(mode) === index).slice(0, 5);
      const recentlyPlayedCategories = [categoryId, ...(state.recentlyPlayedCategories || [])].filter((id, index, ids) => ids.indexOf(id) === index).slice(0, 5);
      return {
        ...state,
        completedRounds: state.completedRounds + 1,
        totalQuestions: state.totalQuestions + QUESTION_COUNT,
        correctAnswers: state.correctAnswers + correctCount,
        totalPoints: state.totalPoints + finalScore,
        bestScores: {
          ...state.bestScores,
          spellIt: Math.max(state.bestScores.spellIt, finalScore)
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
              spellIt: Math.max(categoryStats.bestScores.spellIt, finalScore)
            },
            practiceIds: [...categoryPractice]
          }
        }
      };
    });

    window.VocabularyResults.render({
      prefix: "spell",
      total: QUESTION_COUNT,
      correct: correctCount,
      finalScore,
      questionPoints: score,
      maximumQuestionPoints: QUESTION_COUNT * 10,
      incorrectIds: practiceIds
    });
    document.getElementById("spell-result-message").textContent =
      percentage >= 90 ? "Fantastic spelling!" : percentage >= 70 ? "Nice work!" : "Good practice!";

    window.dispatchEvent(new CustomEvent("vocabulary:progress-updated"));
    document.querySelectorAll("[data-screen-panel]").forEach((panel) => {
      panel.hidden = true;
      panel.classList.remove("is-active");
    });
    const results = document.getElementById("spell-results");
    results.hidden = false;
    results.classList.add("is-active");
  }

  function replay() {
    const target = questions[currentIndex];
    if (target) {
      window.VocabularyAudio.speakWord(target.pronunciation);
    }
  }

  elements.replay.addEventListener("click", replay);
  elements.clear.addEventListener("click", clearSelected);
  elements.submit.addEventListener("click", submitAnswer);
  elements.next.addEventListener("click", nextQuestion);
  document.getElementById("spell-play-again").addEventListener("click", () => {
    start(difficulty);
    document.querySelectorAll("[data-screen-panel]").forEach((panel) => {
      panel.hidden = true;
      panel.classList.remove("is-active");
    });
    const game = document.getElementById("spell-it");
    game.hidden = false;
    game.classList.add("is-active");
  });

  return { start, replay };
})();
