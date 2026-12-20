"use strict";

window.VocabularyScoring = (() => {
  function attemptScore(attemptNumber) {
    if (attemptNumber === 1) {
      return 10;
    }
    if (attemptNumber === 2) {
      return 5;
    }
    if (attemptNumber === 3) {
      return 2;
    }
    return 0;
  }

  function pictureHintScore(hintCount) {
    if (hintCount === 0) {
      return 30;
    }
    if (hintCount === 1) {
      return 20;
    }
    return 10;
  }

  function roundStars(percentage) {
    if (percentage >= 90) {
      return 3;
    }
    if (percentage >= 70) {
      return 2;
    }
    return 1;
  }

  return { attemptScore, pictureHintScore, roundStars };
})();
