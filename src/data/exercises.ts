
export type ExerciseCategory = "Breathing" | "Relaxation" | "Overthinking" | "Confidence" | "Sleep" | "Grounding" | "Daily wellbeing";

export type Exercise = {
  id: string;
  name: string;
  category: ExerciseCategory;
  description: string;
  instructions: string[];
  duration: number;
  audioUrl?: string;
};

export const exerciseCategories: ("All" | ExerciseCategory)[] = ["All", "Breathing", "Relaxation", "Overthinking", "Confidence", "Sleep", "Grounding", "Daily wellbeing"];

export const exercises: Exercise[] = [
  { id: "worry-download", name: "Worry download", category: "Overthinking", description: "Move looping concerns out of your head and onto one page.", duration: 6, instructions: ["Write every worry without organising or solving it.", "Underline anything you can influence this week.", "Choose one next action; leave the rest on the page for now."] },
  { id: "pressure-check", name: "Pressure check", category: "Daily wellbeing", description: "Identify your current demands and one way to lighten them.", duration: 4, instructions: ["Rate your sense of pressure from one to ten.", "Name the demand contributing most to that rating.", "Choose one adjustment: postpone, simplify, delegate, or ask for help."] },
  { id: "evening-wind-down", name: "Evening Relaxation", category: "Sleep", description: "A simple sequence to mark the end of the day.", duration: 10, instructions: ["Dim unnecessary lights and put work tasks away.", "Write down tomorrow’s first priority.", "Choose a quiet activity and let go of monitoring the clock."] },
  { id: "muscle-release", name: "Muscle release", category: "Relaxation", description: "Notice common tension points and invite them to soften.", duration: 7, instructions: ["Support your body and breathe normally.", "Gently tense your shoulders for two seconds, then release.", "Repeat with your hands and jaw, noticing the difference after each release."] },
  { id: "next-brave-step", name: "Next brave step", category: "Confidence", description: "Turn avoidance into one small, specific action.", duration: 5, instructions: ["Name the situation you are avoiding.", "Choose a version of the first step that takes under ten minutes.", "Decide exactly when you will begin and what support you need."] },
  { id: "single-task-reset", name: "Single-task reset", category: "Overthinking", description: "Give your attention one clear place to return to.", duration: 5, instructions: ["Write down the one task you are choosing.", "Set a five-minute timer and remove one obvious distraction.", "When your mind wanders, note it briefly and return without criticism."] },
  { id: "body-scan", name: "Body scan", category: "Relaxation", description: "A slow, non-judgemental scan from head to toe.", duration: 8, instructions: ["Sit or lie supported with your eyes open or closed.", "Move attention gradually from forehead to feet.", "At each area, notice sensation and allow a small softening."] },
  { id: "name-it-gently", name: "Name it gently", category: "Daily wellbeing", description: "Make space for an emotion without needing to change it.", duration: 3, instructions: ["Name the strongest feeling using a specific word.", "Notice where you feel it in your body.", "Say: ‘This feeling is here, and I can take one kind next step.’"] },
  { id: "coping-card", name: "Coping card", category: "Daily wellbeing", description: "Prepare three familiar steps for a difficult moment.", duration: 6, instructions: ["Write your early signs of rising stress.", "Add two settling actions and one believable coping phrase.", "Keep the card somewhere easy to reach."] },
  { id: "five-senses", name: "Five senses grounding", category: "Grounding", description: "Reconnect with your surroundings through the senses.", duration: 4, instructions: ["Name five things you can see and four you can feel.", "Notice three sounds, two scents, and one taste.", "Finish by feeling both feet supported."] },
  { id: "feet-on-floor", name: "Feet on the floor", category: "Grounding", description: "A discreet grounding practice for busy moments.", duration: 2, instructions: ["Place both feet flat and notice the pressure beneath them.", "Gently press down, then release.", "Look around and name three neutral objects."] },
  { id: "calm-count", name: "Calm counting", category: "Breathing", description: "A light counting practice without changing your breath.", duration: 3, instructions: ["Let your breathing remain natural.", "Count each exhale silently from one to five, then begin again.", "If you lose count, simply start at one."] },
  { id: "self-trust-evidence", name: "Self-trust evidence", category: "Confidence", description: "Collect specific memories of times you responded capably.", duration: 5, instructions: ["Recall three ordinary challenges you handled.", "Write the action you took in each, not just the outcome.", "Choose one quality these examples show."] },
  { id: "sleepy-gratitude", name: "Quiet appreciation", category: "Sleep", description: "Close the day with neutral or pleasant moments.", duration: 4, instructions: ["Name three moments from today that felt okay or pleasant.", "Describe one small detail from each.", "Let the list be simple; do not force positivity."] },
  { id: "sound-map", name: "Sound map", category: "Grounding", description: "Use nearby and distant sounds to widen your attention.", duration: 3, instructions: ["Notice the closest sound you can hear.", "Find the most distant sound available.", "Let sounds arrive and leave without naming them good or bad."] },
  { id: "compassion-pause", name: "Compassion pause", category: "Daily wellbeing", description: "Answer a hard moment with the tone you would offer a friend.", duration: 3, instructions: ["Acknowledge: ‘This is a difficult moment.’", "Remember that difficulty is part of being human.", "Ask what a kind, practical response would sound like."] },
  { id: "guided-unwind", name: "Guided full-body unwind", category: "Relaxation", description: "A longer guided sequence for letting the day loosen its grip.", duration: 12, instructions: ["Find a supported position and take three natural breaths.", "Scan slowly from your forehead to your feet, softening where possible.", "Rest attention on the support beneath you for the final minute."] },
  { id: "mindful-cup", name: "Mindful warm drink", category: "Relaxation", description: "Turn an ordinary drink into a short mindfulness practice.", duration: 5, instructions: ["Hold the cup and notice its weight and warmth.", "Notice the aroma and the first sip without rushing.", "When thoughts wander, return gently to the next sensation."] },
];

export const relaxationAudio: Exercise[] = [
  { id: "audio-evening", name: "Evening settling", category: "Sleep", description: "Sample audio card · a quiet spoken wind-down for later listening.", duration: 8, instructions: ["Audio content has not been added to this local preview."] },
  { id: "audio-body", name: "Restful body scan", category: "Relaxation", description: "Sample audio card · a slower guided body scan.", duration: 12, instructions: ["Audio content has not been added to this local preview."] },
  { id: "audio-rain", name: "Soft rain soundscape", category: "Relaxation", description: "Sample audio card · an understated background soundscape.", duration: 15, instructions: ["Audio content has not been added to this local preview."] },
];

