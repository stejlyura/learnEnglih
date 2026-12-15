export type SpeechLang = "en" | "pl";

/**
 * Safe client-side Web Speech API utterance supporting English (en-US/en-GB) and Polish (pl-PL)
 */
export function speakText(
  text: string,
  rate: number = 0.92,
  lang: SpeechLang = "en"
): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return;
  }

  window.speechSynthesis.cancel();

  const cleanPronounce =
    lang === "pl"
      ? text
          .replace(/\[X\]/gi, "coś")
          .replace(/\[rzecz\]/gi, "to")
          .replace(/\[czasownik\]/gi, "to zrobić")
          .replace(/\[miejsce\]/gi, "centrum")
          .replace(/\[produkt\]/gi, "chleb")
          .replace(/\[.*?\]/g, "")
          .trim()
      : text
          .replace(/\[X\]/gi, "something")
          .replace(/\[verb-ing\]/gi, "doing that")
          .replace(/\[verb\]/gi, "do that")
          .replace(/\[past participle\]/gi, "done that")
          .replace(/\[time\]/gi, "yesterday")
          .replace(/[\[\]]/g, "")
          .trim();

  if (!cleanPronounce) {
    return;
  }

  const utterance = new SpeechSynthesisUtterance(cleanPronounce);
  utterance.rate = lang === "pl" ? Math.min(rate, 0.9) : rate;
  utterance.pitch = 1.0;
  utterance.lang = lang === "pl" ? "pl-PL" : "en-US";

  const voices = window.speechSynthesis.getVoices();

  if (lang === "pl") {
    const polishVoice =
      voices.find(
        (v) =>
          v.lang.toLowerCase().startsWith("pl") &&
          (v.name.includes("Natural") ||
            v.name.includes("Google") ||
            v.name.includes("Zosia") ||
            v.name.includes("Paulina") ||
            v.name.includes("Siri"))
      ) || voices.find((v) => v.lang.toLowerCase().startsWith("pl"));

    if (polishVoice) {
      utterance.voice = polishVoice;
    }
  } else {
    const englishVoice =
      voices.find(
        (v) =>
          (v.lang.startsWith("en-US") || v.lang.startsWith("en-GB")) &&
          (v.name.includes("Natural") ||
            v.name.includes("Google") ||
            v.name.includes("Siri"))
      ) || voices.find((v) => v.lang.startsWith("en"));

    if (englishVoice) {
      utterance.voice = englishVoice;
    }
  }

  window.speechSynthesis.speak(utterance);
}
