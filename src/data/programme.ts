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

export const lessons = [{"day": 1, "title": "Understanding your stress", "subtitle": "Notice what your mind and body are asking for.", "duration": 8}, {"day": 2, "title": "Recognising worry patterns", "subtitle": "Step out of the loop and into the present.", "duration": 9}, {"day": 3, "title": "Understanding triggers", "subtitle": "Find the links between situations and reactions.", "duration": 8}, {"day": 4, "title": "Calming your breathing", "subtitle": "Use a slower exhale to create a little space.", "duration": 7}, {"day": 5, "title": "Relaxation techniques", "subtitle": "Practise releasing tension one area at a time.", "duration": 10}, {"day": 6, "title": "Managing overthinking", "subtitle": "Return from mental rehearsal to direct experience.", "duration": 9}, {"day": 7, "title": "Building emotional awareness", "subtitle": "Make room for feelings without becoming them.", "duration": 8}, {"day": 8, "title": "Improving everyday sleep habits", "subtitle": "Create conditions for rest without pressuring sleep.", "duration": 9}, {"day": 9, "title": "Challenging unhelpful thoughts", "subtitle": "Test the story, rather than assuming it is fact.", "duration": 10}, {"day": 10, "title": "Building confidence", "subtitle": "Let small actions become evidence of capability.", "duration": 8}, {"day": 11, "title": "Managing uncertainty", "subtitle": "Live the next step before the whole answer arrives.", "duration": 9}, {"day": 12, "title": "Developing healthy routines", "subtitle": "Support yourself with rhythms that can flex.", "duration": 8}, {"day": 13, "title": "Handling difficult moments", "subtitle": "Make a simple plan for when stress rises.", "duration": 10}, {"day": 14, "title": "Reflecting on personal progress", "subtitle": "Notice change that numbers alone cannot show.", "duration": 9}, {"day": 15, "title": "Creating a continuing wellbeing plan", "subtitle": "Carry forward a plan that belongs to your life.", "duration": 12}];

export function getLesson(day: number) { return lessons.find((lesson) => lesson.day === day); }
