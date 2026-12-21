"use strict";

const screenPanels = Array.from(document.querySelectorAll("[data-screen-panel]"));
const selectedModeName = document.getElementById("selected-mode-name");
const translationToggle = document.getElementById("translation-toggle");
const resetProgressButton = document.getElementById("reset-progress");
const vocabularyGrid = document.getElementById("vocabulary-grid");
const vocabularySearch = document.getElementById("vocabulary-search");
let reviewFilter = "all";
let progress = window.VocabularyStorage.load();

function showScreen(screenId) {
  const target = document.getElementById(screenId);
  if (!target) {
    return;
  }

  progress = window.VocabularyStorage.load();
  const selectedCategory = window.VocabularyData.getCategory(progress.selectedCategory);
  const heroEyebrow = document.querySelector(".hero .eyebrow");
  if (heroEyebrow && selectedCategory) {
    heroEyebrow.textContent = selectedCategory.name;
  }

  window.VocabularyAudio.stopAudio();
  screenPanels.forEach((panel) => {
    const isTarget = panel === target;
    panel.classList.toggle("is-active", isTarget);
    panel.hidden = !isTarget;
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
  document.getElementById("app").focus({ preventScroll: true });

  if (screenId === "vocabulary-review") {
    renderVocabularyReview();
  }
}

function formatAccuracy(state) {
  if (!state.totalQuestions) {
    return "0%";
  }
  return `${Math.round((state.correctAnswers / state.totalQuestions) * 100)}%`;
}

function getBestMode(state) {
  const entries = Object.entries(state.bestScores);
  if (!entries.some(([, score]) => score > 0)) {
    return "—";
  }

  const names = {
    listenChoose: "Listen",
    wordMatch: "Match",
    spellIt: "Spell",
    guessPicture: "Picture"
  };
  return names[entries.reduce((best, entry) => entry[1] > best[1] ? entry : best)[0]];
}

function renderProgressSummary() {
  progress = window.VocabularyStorage.load();
  const badge = document.querySelector(".progress-badge");
  const values = document.querySelectorAll(".progress-stats .stat-value");
  const categoryStats = progress.categoryStats?.[progress.selectedCategory];

  if (badge) {
    badge.textContent = String(progress.totalPoints);
    badge.setAttribute("aria-label", `${progress.totalPoints} points`);
  }
  if (values.length === 3) {
    values[0].textContent = String(categoryStats?.completedRounds || 0);
    values[1].textContent = formatAccuracy(categoryStats || progress);
    values[2].textContent = getBestMode(categoryStats || progress);
  }
}

function renderVocabularyReview() {
  if (!vocabularyGrid) {
    return;
  }

  progress = window.VocabularyStorage.load();
  let items = window.VocabularyData.search(vocabularySearch?.value || "", reviewFilter === "practice" ? "all" : reviewFilter);
  if (reviewFilter === "practice") {
    items = items.filter((item) => progress.practiceIds.includes(item.id));
  }

  vocabularyGrid.innerHTML = "";
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "review-empty";
    empty.textContent = reviewFilter === "practice"
      ? "No vocabulary items need practice."
      : "No vocabulary items match your search.";
    vocabularyGrid.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "vocabulary-card";
    card.innerHTML = `
      <div class="vocabulary-image">
        <img src="${item.image}" alt="${item.word}">
      </div>
      <div class="vocabulary-card-copy">
        <strong>${item.word}</strong>
        ${progress.indonesianTranslations ? `<small>${item.translation}</small>` : ""}
        ${item.example ? `<em class="vocabulary-example">${item.example}</em>` : ""}
        ${item.example ? `<button class="example-audio-button" type="button" data-example-pronounce="${item.example}" aria-label="Pronounce example: ${item.example}">Listen to example ♪</button>` : ""}
        ${progress.indonesianTranslations && item.exampleTranslation ? `<small class="example-translation">${item.exampleTranslation}</small>` : ""}
      </div>
      <button class="audio-button" type="button" aria-label="Pronounce ${item.word}" data-pronounce="${item.pronunciation}" ${item.example ? `data-example="${item.example}"` : ""}>
        <span aria-hidden="true">♪</span>
      </button>
    `;
    vocabularyGrid.appendChild(card);
  });
}

function applySettings() {
  progress = window.VocabularyStorage.load();
  if (translationToggle) {
    translationToggle.checked = progress.indonesianTranslations;
  }

  document.querySelectorAll("[data-difficulty]").forEach((card) => {
    const isSelected = card.dataset.difficulty === progress.selectedDifficulty;
    card.classList.toggle("is-selected", isSelected);
    card.setAttribute("aria-pressed", String(isSelected));
  });
}

document.addEventListener("click", (event) => {
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    const categoryId = categoryButton.dataset.category;
    progress = window.VocabularyStorage.update((state) => ({ ...state, selectedCategory: categoryId }));
  }

  const screenButton = event.target.closest("[data-screen]");
  if (screenButton) {
    const selectedMode = screenButton.dataset.selectedMode;
    if (selectedMode && selectedModeName) {
      selectedModeName.textContent = selectedMode;
    }
    showScreen(screenButton.dataset.screen);
    return;
  }

  const exampleAudioButton = event.target.closest("[data-example-pronounce]");
  if (exampleAudioButton) {
    window.VocabularyAudio.speakWord(exampleAudioButton.dataset.examplePronounce);
    return;
  }

  const pronounceButton = event.target.closest("[data-pronounce]");
  if (pronounceButton) {
    window.VocabularyAudio.speakWord(pronounceButton.dataset.pronounce);
  }
});

document.querySelectorAll("[data-difficulty]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-difficulty]").forEach((card) => {
      card.classList.remove("is-selected");
      card.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-selected");
    button.setAttribute("aria-pressed", "true");
    progress = window.VocabularyStorage.update((state) => ({
      ...state,
      selectedDifficulty: button.dataset.difficulty
    }));

    if (selectedModeName?.textContent === "Listen & Choose") {
      window.ListenChooseGame.start(button.dataset.difficulty);
      showScreen("listen-choose");
    }
    if (selectedModeName?.textContent === "Word Match") {
      window.WordMatchGame.start(button.dataset.difficulty);
      showScreen("word-match");
    }
    if (selectedModeName?.textContent === "Spell It!") {
      window.SpellItGame.start(button.dataset.difficulty);
      showScreen("spell-it");
    }
    if (selectedModeName?.textContent === "Guess the Picture") {
      window.GuessPictureGame.start(button.dataset.difficulty);
      showScreen("guess-picture");
    }
  });
});

if (translationToggle) {
  translationToggle.addEventListener("change", () => {
    progress = window.VocabularyStorage.update((state) => ({
      ...state,
      indonesianTranslations: translationToggle.checked,
      language: translationToggle.checked ? "indonesian" : "english"
    }));
    renderVocabularyReview();
  });
}

if (resetProgressButton) {
  resetProgressButton.addEventListener("click", () => {
    if (!window.confirm("Reset all progress and practice history?")) {
      return;
    }

    progress = window.VocabularyStorage.reset();
    applySettings();
    renderProgressSummary();

    window.addEventListener("vocabulary:progress-updated", renderProgressSummary);
    renderVocabularyReview();
  });
}

if (vocabularySearch) {
  vocabularySearch.addEventListener("input", renderVocabularyReview);
}

document.querySelectorAll("[data-review-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-review-filter]").forEach((filterButton) => {
      filterButton.classList.remove("is-active");
    });
    button.classList.add("is-active");
    reviewFilter = button.dataset.reviewFilter;
    renderVocabularyReview();
  });
});

applySettings();
renderProgressSummary();
