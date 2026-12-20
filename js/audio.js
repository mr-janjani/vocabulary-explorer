"use strict";

window.VocabularyAudio = (() => {
  let preferredVoice = null;

  function getEnglishVoice() {
    if (!("speechSynthesis" in window)) {
      return null;
    }

    const voices = window.speechSynthesis.getVoices();
    preferredVoice =
      voices.find((voice) => voice.lang.toLowerCase().startsWith("en-us") && voice.localService) ||
      voices.find((voice) => voice.lang.toLowerCase().startsWith("en-us")) ||
      voices.find((voice) => voice.lang.toLowerCase().startsWith("en")) ||
      null;
    return preferredVoice;
  }

  function speakWord(word) {
    if (!word || !("speechSynthesis" in window)) {
      return false;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US";
    utterance.rate = 0.85;
    utterance.pitch = 1;

    const voice = preferredVoice || getEnglishVoice();
    if (voice) {
      utterance.voice = voice;
    }

    window.speechSynthesis.speak(utterance);
    return true;
  }

  function stopAudio() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  if ("speechSynthesis" in window) {
    getEnglishVoice();
    window.speechSynthesis.addEventListener?.("voiceschanged", getEnglishVoice);
    window.speechSynthesis.onvoiceschanged = getEnglishVoice;
  }

  return { speakWord, stopAudio, isSupported: "speechSynthesis" in window };
})();
