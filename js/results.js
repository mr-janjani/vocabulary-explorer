"use strict";

window.VocabularyResults = (() => {
  function starsMarkup(stars) {
    return Array.from({ length: 3 }, (_, index) =>
      `<span class="${index < stars ? "star-earned" : "star-empty"}" aria-hidden="true">★</span>`
    ).join("");
  }

  function render(options) {
    const total = options.total;
    const correct = options.correct;
    const incorrect = total - correct;
    const accuracy = total ? Math.round((correct / total) * 100) : 0;
    const pointsPercentage = options.maximumQuestionPoints
      ? Math.round((options.questionPoints / options.maximumQuestionPoints) * 100)
      : accuracy;
    const stars = window.VocabularyScoring.roundStars(pointsPercentage);

    document.getElementById(options.prefix + "-result-score").textContent = String(options.finalScore);
    document.getElementById(options.prefix + "-result-correct").textContent = String(correct);
    document.getElementById(options.prefix + "-result-incorrect").textContent = String(incorrect);
    document.getElementById(options.prefix + "-result-accuracy").textContent = `${accuracy}%`;
    document.getElementById(options.prefix + "-result-stars").innerHTML = starsMarkup(stars);
    document.getElementById(options.prefix + "-result-stars").setAttribute(
      "aria-label",
      `${stars} ${stars === 1 ? "star" : "stars"} earned`
    );

    const vocabulary = document.getElementById(options.prefix + "-result-vocabulary");
    const ids = [...new Set(options.incorrectIds || [])];
    if (!ids.length) {
      vocabulary.innerHTML = `<p class="incorrect-vocabulary-empty">No extra practice needed — nice work!</p>`;
      return;
    }

    const state = window.VocabularyStorage.load();
    const cards = ids.map((id) => window.VocabularyData.getById(id)).filter(Boolean).map((item) => `
      <button type="button" class="incorrect-word" data-pronounce="${item.pronunciation}" aria-label="Pronounce ${item.word}">
        <span><strong>${item.word}</strong>${state.indonesianTranslations ? `<small>${item.translation}</small>` : ""}</span>
        <span aria-hidden="true">♪</span>
      </button>
    `).join("");
    vocabulary.innerHTML = `<h2>Words to practice</h2><div class="incorrect-word-list">${cards}</div>`;
  }

  return { render };
})();
