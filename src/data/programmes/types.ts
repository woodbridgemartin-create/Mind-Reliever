export type ProgrammeId = "30-day" | "90-day" | "365-day";

export type ProgrammeLesson = {
  programmeId: ProgrammeId;
  day: number;
  title: string;
  subtitle: string;
  duration: number;
  introduction: string;
  education: {
    heading: string;
    body: string;
  }[];
  exercise: {
    title: string;
    instructions: string[];
  };
  reflection: string;
  takeaway: string;
};

export type ProgrammeLessonCollection = {
  programmeId: ProgrammeId;
  duration: number;
  lessons: ProgrammeLesson[];
};
