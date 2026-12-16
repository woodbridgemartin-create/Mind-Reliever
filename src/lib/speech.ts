
export type PreferredSpeechVoice = {
  voice: SpeechSynthesisVoice | null;
  message: string;
};

function findBritishVoice(): SpeechSynthesisVoice | null {
  if (
    typeof window === "undefined" ||
    !("speechSynthesis" in window)
  ) {
    return null;
  }

  const voices = window.speechSynthesis.getVoices();

  const britishVoices = voices.filter((voice) =>
    voice.lang.toLowerCase().replace("_", "-").startsWith("en-gb")
  );

  if (britishVoices.length === 0) {
    return null;
  }

  return (
    britishVoices.find((voice) => voice.default) ??
    britishVoices[0]
  );
}

export function getPreferredSpeechVoice(): Promise<PreferredSpeechVoice> {
  if (
    typeof window === "undefined" ||
    !("speechSynthesis" in window)
  ) {
    return Promise.resolve({
      voice: null,
      message: "Speech is not supported by this browser.",
    });
  }

  const synthesis = window.speechSynthesis;
  const existingVoice = findBritishVoice();

  if (existingVoice) {
    return Promise.resolve({
      voice: existingVoice,
      message: `Using ${existingVoice.name} (${existingVoice.lang}).`,
    });
  }

  return new Promise((resolve) => {
    let finished = false;

    const finish = () => {
      if (finished) return;

      finished = true;
      synthesis.removeEventListener("voiceschanged", checkVoices);
      window.clearTimeout(timeout);

      const voice = findBritishVoice();

      resolve({
        voice,
        message: voice
          ? `Using ${voice.name} (${voice.lang}).`
          : "No British English voice is available on this device. Please check your device speech settings.",
      });
    };

    const checkVoices = () => {
      if (synthesis.getVoices().length > 0) {
        finish();
      }
    };

    const timeout = window.setTimeout(finish, 3000);

    synthesis.addEventListener("voiceschanged", checkVoices);
  });
}

export function configureSpeech(
  utterance: SpeechSynthesisUtterance,
  voice: SpeechSynthesisVoice | null
) {
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    utterance.lang = "en-GB";
  }

  utterance.rate = 0.75;
  utterance.pitch = 1.05;
  utterance.volume = 1;

  return utterance;
}
