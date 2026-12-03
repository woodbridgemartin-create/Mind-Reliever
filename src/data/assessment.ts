export type WellbeingArea =
  | "Worry"
  | "Stress"
  | "Sleep"
  | "Relaxation"
  | "Confidence"
  | "Concentration"
  | "Physical tension"
  | "Emotional balance"
  | "Avoidance & coping";

export type AssessmentQuestion = {
  id: string;
  area: WellbeingArea;
  prompt: string;
  positive?: boolean;
};

export const responseOptions = [
  { value: 0, label: "Never", description: "Not at all in the past two weeks" },
  { value: 1, label: "Rarely", description: "Once or twice" },
  { value: 2, label: "Sometimes", description: "On a few days" },
  { value: 3, label: "Often", description: "On most days" },
  { value: 4, label: "Almost always", description: "Nearly every day" },
] as const;

export const assessmentQuestions: AssessmentQuestion[] = [
  { id: "worry-1", area: "Worry", prompt: "I found my mind returning to the same worries." },
  { id: "worry-2", area: "Worry", prompt: "I could set a worry aside when I needed to focus on something else.", positive: true },
  { id: "stress-1", area: "Stress", prompt: "Everyday demands felt more difficult to manage than usual." },
  { id: "stress-2", area: "Stress", prompt: "I felt able to recover after a demanding day.", positive: true },
  { id: "sleep-1", area: "Sleep", prompt: "I had trouble getting to sleep or staying asleep." },
  { id: "sleep-2", area: "Sleep", prompt: "I woke feeling reasonably rested.", positive: true },
  { id: "relaxation-1", area: "Relaxation", prompt: "I found it difficult to properly unwind." },
  { id: "relaxation-2", area: "Relaxation", prompt: "I made time for moments that helped me feel calm.", positive: true },
  { id: "confidence-1", area: "Confidence", prompt: "I doubted my ability to handle ordinary challenges." },
  { id: "confidence-2", area: "Confidence", prompt: "I trusted myself to take the next manageable step.", positive: true },
  { id: "concentration-1", area: "Concentration", prompt: "Worries or tension made it hard to concentrate." },
  { id: "concentration-2", area: "Concentration", prompt: "I could bring my attention back to the task in front of me.", positive: true },
  { id: "tension-1", area: "Physical tension", prompt: "I noticed tightness in my jaw, shoulders, stomach, or elsewhere in my body." },
  { id: "tension-2", area: "Physical tension", prompt: "I noticed and eased physical tension before it built up.", positive: true },
  { id: "emotions-1", area: "Emotional balance", prompt: "My emotions felt close to the surface or hard to settle." },
  { id: "emotions-2", area: "Emotional balance", prompt: "I could acknowledge how I felt without judging myself.", positive: true },
  { id: "avoidance-1", area: "Avoidance & coping", prompt: "I put off situations or tasks because they made me uncomfortable." },
  { id: "avoidance-2", area: "Avoidance & coping", prompt: "When a situation felt difficult, I could choose a helpful way to respond.", positive: true },
];

export const areaGuidance: Record<WellbeingArea, { description: string; lesson: number; exercise: string }> = {
  Worry: { description: "Notice recurring thought loops and practise giving them a defined place.", lesson: 2, exercise: "Worry download" },
  Stress: { description: "Understand your stress signals and make room for recovery.", lesson: 1, exercise: "Pressure check" },
  Sleep: { description: "Support rest with consistent cues and a gentler wind-down.", lesson: 8, exercise: "Evening wind-down" },
  Relaxation: { description: "Build small, repeatable moments of release into your day.", lesson: 5, exercise: "Muscle release" },
  Confidence: { description: "Grow self-trust through small, workable actions.", lesson: 10, exercise: "Next brave step" },
  Concentration: { description: "Practise returning your attention without fighting distractions.", lesson: 6, exercise: "Single-task reset" },
  "Physical tension": { description: "Notice where stress sits in your body and soften it gradually.", lesson: 5, exercise: "Body scan" },
  "Emotional balance": { description: "Name feelings with curiosity rather than criticism.", lesson: 7, exercise: "Name it gently" },
  "Avoidance & coping": { description: "Approach difficult moments in smaller, supported steps.", lesson: 13, exercise: "Coping card" },
};
