"use strict";

window.ListenChooseGame = (() => {
  const QUESTION_COUNT = 10;
  let questions = [];
  let currentIndex = 0;
  let difficulty = "Normal";
  let score = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let attempts = 0;
  let questionResolved = false;
  let roundPracticeIds = [];

  const elements = {
    score: document.getElementById("listen-score"),
    questionCount: document.getElementById("listen-question-count"),
    difficulty: document.getElementById("listen-difficulty"),
    progressBar: document.getElementById("listen-progress-bar"),
    progressTrack: document.querySelector(".progress-track"),
    promptWord: document.getElementById("listen-prompt-word"),
    answerGrid: document.getElementById("listen-answer-grid"),
    feedback: document.getElementById("listen-feedback"),
    replay: document.getElementById("listen-replay"),
    next: document.getElementById("listen-next")
  };

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
  }

  function optionCount() {
    if (difficulty === "Easy") {
      return 2;
    }
    if (difficulty === "Hard") {
      return 6;
    }
    return 4;
  }

  function start(selectedDifficulty) {
    difficulty = ["Easy", "Normal", "Hard"].includes(selectedDifficulty) ? selectedDifficulty : "Normal";
    const categoryId = window.VocabularyStorage.load().selectedCategory;
    questions = shuffle(window.VocabularyData.getByCategory(categoryId)).slice(0, QUESTION_COUNT);
    currentIndex = 0;
    score = 0;
    correctCount = 0;
    incorrectCount = 0;
    roundPracticeIds = [];
    renderQuestion();
  }

  function getOptions(target) {
    const categoryId = window.VocabularyStorage.load().selectedCategory;
    const pool = window.VocabularyData.getByCategory(categoryId);
    const distractors = shuffle(pool.filter((item) => item.id !== target.id));
    return shuffle([target, ...distractors.slice(0, optionCount() - 1)]);
  }

  function renderQuestion() {
    const target = questions[currentIndex];
    attempts = 0;
    questionResolved = false;

    elements.score.textContent = String(score);
    elements.questionCount.textContent = `Question ${currentIndex + 1} of ${QUESTION_COUNT}`;
    elements.difficulty.textContent = difficulty;
    elements.progressTrack.setAttribute("aria-valuenow", String(currentIndex + 1));
    elements.progressBar.style.width = `${((currentIndex + 1) / QUESTION_COUNT) * 100}%`;
    elements.promptWord.textContent = "Listen now";
    elements.feedback.textContent = "";
    elements.feedback.className = "listen-feedback";
    elements.next.hidden = true;
    elements.answerGrid.innerHTML = "";
    elements.answerGrid.classList.toggle("listen-answer-grid-six", optionCount() === 6);

    getOptions(target).forEach((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "listen-answer";
      button.dataset.answerId = item.id;
      button.setAttribute("aria-label", `Answer choice ${elements.answerGrid.children.length + 1}`);
      button.innerHTML = `
        <img src="${item.image}" alt="">
      `;
      button.addEventListener("click", () => chooseAnswer(button, item, target));
      elements.answerGrid.appendChild(button);
    });

    window.setTimeout(() => window.VocabularyAudio.speakWord(target.pronunciation), 180);
  }

  function chooseAnswer(button, selected, target) {
    if (questionResolved) {
      return;
    }

    attempts += 1;
    if (selected.id === target.id) {
      questionResolved = true;
      const earned = window.VocabularyScoring.attemptScore(attempts);
      score += earned;
      correctCount += 1;
      elements.score.textContent = String(score);
      button.classList.add("is-correct");
      Array.from(elements.answerGrid.children).forEach((answer) => {
        answer.disabled = true;
      });
      elements.feedback.className = "listen-feedback is-correct";
      elements.feedback.innerHTML = `<strong>Correct!</strong> <span>${target.word}${window.VocabularyStorage.load().indonesianTranslations ? ` — ${target.translation}` : ""}</span>`;
      elements.next.hidden = false;
      return;
    }

    button.classList.add("is-wrong");
    button.disabled = true;
    elements.feedback.className = "listen-feedback is-wrong";

    if (attempts >= 3) {
      questionResolved = true;
      incorrectCount += 1;
      if (!roundPracticeIds.includes(target.id)) {
        roundPracticeIds.push(target.id);
      }
      Array.from(elements.answerGrid.children).forEach((answer) => {
        answer.disabled = true;
        if (answer.dataset.answerId === target.id) {
          answer.classList.add("is-correct");
        }
      });
      elements.feedback.innerHTML = `<strong>Try again next time!</strong> <span>The answer is ${target.word}${window.VocabularyStorage.load().indonesianTranslations ? ` — ${target.translation}` : ""}</span>`;
      elements.next.hidden = false;
      return;
    }

    const remaining = 3 - attempts;
    elements.feedback.innerHTML = `<strong>Not quite.</strong> <span>${remaining} ${remaining === 1 ? "try" : "tries"} left</span>`;
  }

  function nextQuestion() {
    if (!questionResolved) {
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
    const stars = window.VocabularyScoring.roundStars(percentage);

    window.VocabularyStorage.update((state) => {
      const categoryId = state.selectedCategory;
      const categoryStats = state.categoryStats[categoryId];
      const categoryPractice = new Set(categoryStats.practiceIds);
      roundPracticeIds.forEach((id) => categoryPractice.add(id));
      const categoryBest = {
        ...categoryStats.bestScores,
        listenChoose: Math.max(categoryStats.bestScores.listenChoose, finalScore)
      };
      const practiceIds = new Set(state.practiceIds);
      roundPracticeIds.forEach((id) => practiceIds.add(id));
      const recentlyPlayed = ["Listen & Choose", ...state.recentlyPlayedModes].filter((mode, index, modes) => modes.indexOf(mode) === index).slice(0, 5);
      const recentlyPlayedCategories = [categoryId, ...(state.recentlyPlayedCategories || [])].filter((id, index, ids) => ids.indexOf(id) === index).slice(0, 5);
      return {
        ...state,
        completedRounds: state.completedRounds + 1,
        totalQuestions: state.totalQuestions + QUESTION_COUNT,
        correctAnswers: state.correctAnswers + correctCount,
        totalPoints: state.totalPoints + finalScore,
        bestScores: {
          ...state.bestScores,
          listenChoose: Math.max(state.bestScores.listenChoose, finalScore)
        },
        practiceIds: [...practiceIds],
        recentlyPlayedModes: recentlyPlayed,
        recentlyPlayedCategories,
        categoryStats: {
          ...state.categoryStats,
          [categoryId]: {
            ...categoryStats,
            completedRounds: categoryStats.completedRounds + 1,
            totalQuestions: categoryStats.totalQuestions + QUESTION_COUNT,
            correctAnswers: categoryStats.correctAnswers + correctCount,
            bestScores: categoryBest,
            practiceIds: [...categoryPractice]
          }
        }
      };
    });

    window.VocabularyResults.render({
      prefix: "listen",
      total: QUESTION_COUNT,
      correct: correctCount,
      finalScore,
      questionPoints: score,
      maximumQuestionPoints: QUESTION_COUNT * 10,
      incorrectIds: roundPracticeIds
    });
    document.getElementById("listen-result-message").textContent =
      stars === 3 ? "Fantastic listening!" : stars === 2 ? "Nice work!" : "Good practice!";

    window.dispatchEvent(new CustomEvent("vocabulary:progress-updated"));
    document.querySelectorAll("[data-screen-panel]").forEach((panel) => {
      panel.hidden = true;
      panel.classList.remove("is-active");
    });
    const results = document.getElementById("listen-results");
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
  elements.next.addEventListener("click", nextQuestion);
  document.getElementById("listen-play-again").addEventListener("click", () => {
    window.ListenChooseGame.start(difficulty);
    document.querySelectorAll("[data-screen-panel]").forEach((panel) => {
      panel.hidden = true;
      panel.classList.remove("is-active");
    });
    const game = document.getElementById("listen-choose");
    game.hidden = false;
    game.classList.add("is-active");
  });

  return { start, replay };
})();
