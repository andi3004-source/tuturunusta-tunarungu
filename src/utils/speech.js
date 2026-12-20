/**
 * Zero-API browser voice guidance (Web Speech API) for ID, EN, and ZH.
 * Works offline/static on Vercel with no API key required.
 */
const LANG_MAP = {
  id: 'id-ID',
  en: 'en-US',
  zh: 'zh-CN',
};

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeech() {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(text, lang = 'id', { slow = false, onStart, onEnd } = {}) {
  if (!isSpeechSupported() || !text) {
    if (onEnd) onEnd();
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = LANG_MAP[lang] || 'id-ID';
    utter.rate = slow ? 0.65 : 0.92;
    utter.pitch = 1.02;
    utter.onstart = () => {
      if (onStart) onStart();
    };
    utter.onend = () => {
      if (onEnd) onEnd();
    };
    utter.onerror = () => {
      if (onEnd) onEnd();
    };
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    if (onEnd) onEnd();
    return false;
  }
}
