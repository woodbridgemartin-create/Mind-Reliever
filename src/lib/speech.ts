
export type PreferredSpeechVoice = {
  voice: SpeechSynthesisVoice | null;
  message: string;
};

const FEMALE_HINTS = [
  "female", "woman", "samantha", "victoria", "karen",
  "moira", "fiona", "serena", "kate", "susan", "zira",
  "tessa", "ava", "jenny", "aria", "libby", "sonia",
  "hazel", "heather",
];

const MALE_HINTS = [
  "male", "man", "daniel", "george", "ryan", "arthur",
  "oliver", "thomas", "james", "fred", "lee", "guy",
  "tom", "aaron", "andrew", "david", "mark", "stephen",
  "matthew", "liam", "noah", "graham", "jack", "john",
  "richard", "william",
];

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

  const isFemale = (voice: SpeechSynthesisVoice) =>
    FEMALE_HINTS.some((hint) =>
      voice.name.toLowerCase().includes(hint)
    );

  const isMale = (voice: SpeechSynthesisVoice) =>
    MALE_HINTS.some((hint) =>
      voice.name.toLowerCase().includes(hint)
    );

  return (
    britishVoices.find((voice) => isMale(voice) && !isFemale(voice)) ??
    britishVoices.find((voice) => !isFemale(voice)) ??
    null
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
          : "No British English voice is available on this device. Please check your Android speech settings.",
      });
    };

    const checkVoices = () => {
      if (synthesis.getVoices().length > 0) {
        finish();
      }
    };

    const timeout = window.setTimeout(finish, 2000);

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
  utterance.pitch = 0.95;
  utterance.volume = 1;

  return utterance;
}
