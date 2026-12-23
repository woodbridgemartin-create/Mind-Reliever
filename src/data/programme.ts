
export type Lesson = {
  day: number;
  title: string;
  subtitle: string;
  duration: number;
  introduction: string;
  education: { heading: string; body: string }[];
  exercise: { title: string; instructions: string[] };
  reflection: string;
  takeaway: string;
};

export type LessonSummary = Pick<
  Lesson,
  "day" | "title" | "subtitle" | "duration"
>;

export type ProgrammeStage = {
  title: string;
  description: string;
  startDay: number;
  endDay: number;
};

export type ProgrammeTrack = {
  id: "30-day" | "90-day" | "365-day";
  name: string;
  duration: number;
  description: string;
  stages: ProgrammeStage[];
};

export const programmeTracks: ProgrammeTrack[] = [
  {
    id: "30-day",
    name: "30-Day Programme",
    duration: 30,
    description:
      "Build a stronger foundation for everyday wellbeing through practical, manageable daily steps.",
    stages: [
      {
        title: "Understanding Yourself",
        description:
          "Recognise stress, understand your triggers and become more aware of your thoughts and feelings.",
        startDay: 1,
        endDay: 7,
      },
      {
        title: "Finding Your Calm",
        description:
          "Develop practical ways to manage tension, worry and emotional pressure.",
        startDay: 8,
        endDay: 15,
      },
      {
        title: "Building Healthier Patterns",
        description:
          "Strengthen helpful thinking, confidence, sleep and everyday routines.",
        startDay: 16,
        endDay: 23,
      },
      {
        title: "Moving Forward",
        description:
          "Bring your learning together and create sustainable habits for the future.",
        startDay: 24,
        endDay: 30,
      },
    ],
  },
  {
    id: "90-day",
    name: "90-Day Programme",
    duration: 90,
    description:
      "Develop lasting changes through deeper self-understanding, resilience and healthier responses to life's challenges.",
    stages: [
      {
        title: "Awareness and Understanding",
        description:
          "Explore your emotional patterns, stress responses, personal needs and the influences on your wellbeing.",
        startDay: 1,
        endDay: 30,
      },
      {
        title: "Developing Lasting Skills",
        description:
          "Practise emotional regulation, confidence, healthier thinking, boundaries and resilience.",
        startDay: 31,
        endDay: 60,
      },
      {
        title: "Applying Change in Everyday Life",
        description:
          "Put your skills into practice, navigate difficult situations and develop a sustainable personal approach.",
        startDay: 61,
        endDay: 90,
      },
    ],
  },
  {
    id: "365-day",
    name: "365-Day Programme",
    duration: 365,
    description:
      "A year-long personal wellbeing journey focused on steady development, reflection and sustainable change.",
    stages: [
      {
        title: "January – Self-Awareness",
        description:
          "Understand your starting point, recognise patterns and identify what matters to you.",
        startDay: 1,
        endDay: 31,
      },
      {
        title: "February – Emotional Understanding",
        description:
          "Build a healthier relationship with your emotions and learn to respond with greater awareness.",
        startDay: 32,
        endDay: 59,
      },
      {
        title: "March – Managing Stress",
        description:
          "Recognise pressure earlier and develop practical ways to manage everyday stress.",
        startDay: 60,
        endDay: 90,
      },
      {
        title: "April – Thinking Patterns",
        description:
          "Explore unhelpful thinking habits and practise more balanced perspectives.",
        startDay: 91,
        endDay: 120,
      },
      {
        title: "May – Confidence and Self-Belief",
        description:
          "Develop self-trust through small actions, personal strengths and realistic goals.",
        startDay: 121,
        endDay: 151,
      },
      {
        title: "June – Healthy Relationships",
        description:
          "Explore communication, connection, boundaries and the importance of supportive relationships.",
        startDay: 152,
        endDay: 181,
      },
      {
        title: "July – Resilience",
        description:
          "Strengthen your ability to adapt, recover and keep moving through challenging periods.",
        startDay: 182,
        endDay: 212,
      },
      {
        title: "August – Rest and Recovery",
        description:
          "Give attention to sleep, relaxation, energy and the value of taking time to recover.",
        startDay: 213,
        endDay: 243,
      },
      {
        title: "September – Habits and Routines",
        description:
          "Create flexible routines that support your wellbeing without adding unnecessary pressure.",
        startDay: 244,
        endDay: 273,
      },
      {
        title: "October – Change and Uncertainty",
        description:
          "Build confidence in navigating change, uncertainty and situations outside your control.",
        startDay: 274,
        endDay: 304,
      },
      {
        title: "November – Purpose and Direction",
        description:
          "Reconnect with your values, priorities and the things that give your life meaning.",
        startDay: 305,
        endDay: 334,
      },
      {
        title: "December – Reflection and Growth",
        description:
          "Recognise your progress, reflect on what you have learned and plan your next steps.",
        startDay: 335,
        endDay: 365,
      },
    ],
  },
];

export const lessons: LessonSummary[] = [
  {
    day: 1,
    title: "Understanding your stress",
    subtitle: "Notice what your mind and body are asking for.",
    duration: 8,
  },
  {
    day: 2,
    title: "Recognising worry patterns",
    subtitle: "Step out of the loop and into the present.",
    duration: 9,
  },
  {
    day: 3,
    title: "Understanding triggers",
    subtitle: "Find the links between situations and reactions.",
    duration: 8,
  },
  {
    day: 4,
    title: "Calming your breathing",
    subtitle: "Use a slower exhale to create a little space.",
    duration: 7,
  },
  {
    day: 5,
    title: "Relaxation techniques",
    subtitle: "Practise releasing tension one area at a time.",
    duration: 10,
  },
  {
    day: 6,
    title: "Managing overthinking",
    subtitle: "Return from mental rehearsal to direct experience.",
    duration: 9,
  },
  {
    day: 7,
    title: "Building emotional awareness",
    subtitle: "Make room for feelings without becoming them.",
    duration: 8,
  },
  {
    day: 8,
    title: "Improving everyday sleep habits",
    subtitle: "Create conditions for rest without pressuring sleep.",
    duration: 9,
  },
  {
    day: 9,
    title: "Challenging unhelpful thoughts",
    subtitle: "Test the story, rather than assuming it is fact.",
    duration: 10,
  },
  {
    day: 10,
    title: "Building confidence",
    subtitle: "Let small actions become evidence of capability.",
    duration: 8,
  },
  {
    day: 11,
    title: "Managing uncertainty",
    subtitle: "Live the next step before the whole answer arrives.",
    duration: 9,
  },
  {
    day: 12,
    title: "Developing healthy routines",
    subtitle: "Support yourself with rhythms that can flex.",
    duration: 8,
  },
  {
    day: 13,
    title: "Handling difficult moments",
    subtitle: "Make a simple plan for when stress rises.",
    duration: 10,
  },
  {
    day: 14,
    title: "Reflecting on personal progress",
    subtitle: "Notice change that numbers alone cannot show.",
    duration: 9,
  },
  {
    day: 15,
    title: "Creating a continuing wellbeing plan",
    subtitle: "Carry forward a plan that belongs to your life.",
    duration: 12,
  },
];

export function getProgrammeTrack(
  programmeId: ProgrammeTrack["id"]
): ProgrammeTrack | undefined {
  return programmeTracks.find((programme) => programme.id === programmeId);
}

export function getProgrammeStage(
  programmeId: ProgrammeTrack["id"],
  day: number
): ProgrammeStage | undefined {
  const programme = getProgrammeTrack(programmeId);

  return programme?.stages.find(
    (stage) => day >= stage.startDay && day <= stage.endDay
  );
}

export function getLesson(day: number) {
  return lessons.find((lesson) => lesson.day === day);
}

