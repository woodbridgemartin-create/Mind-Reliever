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

export const lessons: Lesson[] = [
  {
    day: 1,
    title: "Understanding your stress",
    subtitle: "Notice what your mind and body are asking for.",
    duration: 8,
    introduction: "Stress is not a personal failure. It is a response designed to help you meet a demand. Today is about noticing that response with more curiosity and less criticism.",
    education: [
      { heading: "Your stress response has a purpose", body: "When something feels demanding or uncertain, your nervous system prepares you to act. Your heart may beat faster, your muscles may tighten, and your attention may narrow. These sensations can be uncomfortable, but they are signs that your body is trying to protect you." },
      { heading: "Notice the whole pattern", body: "Stress usually includes a situation, thoughts, emotions, body sensations, and an urge to respond. Seeing these parts separately gives you more choice. Instead of ‘I am stressed’, you might notice: ‘I have a deadline, my shoulders are tight, and I am telling myself I cannot cope.’" },
      { heading: "Begin with awareness, not fixing", body: "You do not need to remove stress immediately. Naming what is happening is already a useful intervention. A calm, specific description helps you move from feeling overwhelmed to understanding what support might help." },
    ],
    exercise: { title: "Your stress snapshot", instructions: ["Pause and take one comfortable breath.", "Name one situation currently asking a lot of you.", "Write down one thought, one emotion, and one body sensation connected with it.", "Finish with: ‘The smallest supportive thing I can do next is…’"] },
    reflection: "What is one early sign that tells you your stress is beginning to build?",
    takeaway: "Awareness turns a vague sense of overwhelm into something you can respond to.",
  },
  {
    day: 2,
    title: "Recognising worry patterns",
    subtitle: "Step out of the loop and into the present.",
    duration: 9,
    introduction: "Worry often masquerades as problem-solving. Learning to tell them apart helps you give useful concerns your attention without letting repetitive thoughts occupy the whole day.",
    education: [
      { heading: "Worry repeats; problem-solving moves", body: "A useful problem-solving thought leads towards a decision or action. Worry tends to circle around unanswered ‘what if’ questions. If thinking the thought again does not reveal anything new, you may be in a worry loop." },
      { heading: "Uncertainty feeds the loop", body: "The mind can treat worry as a way to prepare for every possibility. But certainty is rarely available. The alternative is not carelessness; it is choosing what you can influence and practising tolerance for what remains unknown." },
      { heading: "Give worry a boundary", body: "A brief, planned worry period can help you postpone repetitive thoughts rather than suppress them. When a worry appears outside that time, note it down and return to what you were doing." },
    ],
    exercise: { title: "Worry or problem?", instructions: ["Write down the concern taking up most space today.", "Ask: ‘Is there a practical action available to me now?’", "If yes, choose one action under ten minutes. If no, label it as a worry about uncertainty.", "Place unresolved worries on a list to revisit at a set ten-minute time today."] },
    reflection: "What usually makes a worry loop feel convincing or urgent?",
    takeaway: "You can care about something without repeatedly rehearsing every outcome.",
  },
  {
    day: 3,
    title: "Understanding triggers",
    subtitle: "Find the links between situations and reactions.",
    duration: 8,
    introduction: "A trigger is anything that sets a stress pattern in motion. It might be an event, a sensation, a memory, or even the meaning you give to a passing thought.",
    education: [
      { heading: "Triggers are not always obvious", body: "You may notice the reaction before you notice what prompted it. A short email, a change in plans, or a tired afternoon can all shift your sense of safety. Looking backwards gently can reveal the link." },
      { heading: "Separate the trigger from your interpretation", body: "The event might be ‘My friend has not replied’. The interpretation might be ‘I have done something wrong’. Both matter, but they are not the same. This distinction creates room for alternative explanations." },
      { heading: "Patterns are information", body: "If the same situations repeatedly activate stress, that does not mean you are weak. It shows you where preparation, boundaries, rest, or support could be most useful." },
    ],
    exercise: { title: "Map one moment", instructions: ["Choose a recent moment when your stress rose.", "Record what happened immediately beforehand, using neutral facts.", "Add the meaning your mind gave the situation.", "Write one thing that could support you if a similar moment happens again."] },
    reflection: "Which trigger would you like to meet with more preparation or self-compassion?",
    takeaway: "A trigger understood is easier to prepare for than a trigger that remains invisible.",
  },
  {
    day: 4,
    title: "Calming your breathing",
    subtitle: "Use a slower exhale to create a little space.",
    duration: 7,
    introduction: "Breathing is a direct, portable way to influence your stress response. The aim is not to take huge breaths, but to breathe gently and allow the exhale to lengthen.",
    education: [
      { heading: "Gentle is more helpful than deep", body: "Trying to force very deep breaths can make you light-headed. Let your breath stay quiet and natural. A comfortable inhale followed by a slightly longer exhale is enough to practise." },
      { heading: "The exhale is your anchor", body: "Spending a little longer breathing out can support a sense of settling. Count if it helps, but never strain. If a pattern feels uncomfortable, return to your normal breathing." },
      { heading: "Practise before you need it", body: "A breathing skill becomes easier to use during stress when you have tried it during ordinary moments. One or two minutes while waiting for the kettle is valuable practice." },
    ],
    exercise: { title: "Six gentle breaths", instructions: ["Sit or stand with support and soften your shoulders.", "Breathe in through your nose for a comfortable count of four.", "Breathe out slowly for a count of six, without emptying your lungs forcefully.", "Repeat six times, then let your breathing return to its own rhythm."] },
    reflection: "What did you notice when you stopped trying to control your breath and let it become gentle?",
    takeaway: "A comfortable, unhurried exhale can be a quiet signal of safety.",
  },
  {
    day: 5,
    title: "Relaxation techniques",
    subtitle: "Practise releasing tension one area at a time.",
    duration: 10,
    introduction: "Relaxation is a skill rather than a switch. By noticing and releasing small pockets of tension, you teach your body that it does not have to stay braced.",
    education: [
      { heading: "Tension can become automatic", body: "You may lift your shoulders, clench your jaw, or hold your stomach without realising. Regular check-ins help you catch these habits earlier, before they become your default posture." },
      { heading: "Use release rather than force", body: "Trying hard to relax can become another demand. Instead, notice an area, allow it to be as it is, and invite a five-percent softening. Subtle change counts." },
      { heading: "Find your reliable cues", body: "Warmth, gentle movement, steady sound, and a supported posture can all help. Your most useful relaxation practice is one that feels safe enough to repeat." },
    ],
    exercise: { title: "Three-point release", instructions: ["Rest your hands somewhere comfortable and unclench your jaw.", "Let your shoulders drop away from your ears as you breathe out.", "Feel the support beneath your feet or body.", "Scan downwards and soften one more area by just a little."] },
    reflection: "Where do you most often hold tension, and what helps that area feel supported?",
    takeaway: "Relaxation grows through small permissions to soften, not through force.",
  },
  {
    day: 6,
    title: "Managing overthinking",
    subtitle: "Return from mental rehearsal to direct experience.",
    duration: 9,
    introduction: "Overthinking can feel like staying busy, but often leaves you more tired and no closer to an answer. Today offers practical ways to change your relationship with mental noise.",
    education: [
      { heading: "Notice the urge to keep thinking", body: "Overthinking promises that one more replay will finally bring relief. Naming the pattern — ‘I am looking for certainty again’ — helps you see the urge rather than automatically obey it." },
      { heading: "Shift from analysis to sensation", body: "Attention can only be in one place at a time. Feeling your feet, listening to surrounding sounds, or describing an object gives your mind a concrete alternative to abstract rehearsal." },
      { heading: "Choose a useful next step", body: "When thinking is necessary, constrain it. Write down the decision, available options, and the next reversible step. You rarely need to solve the entire future in one sitting." },
    ],
    exercise: { title: "Thought to action reset", instructions: ["Write the question your mind keeps asking.", "Give yourself two minutes to list what you actually know.", "Choose one reversible action, or consciously mark the question as unresolved for now.", "Spend one minute noticing five sounds around you."] },
    reflection: "What helps you recognise the point where useful thinking becomes overthinking?",
    takeaway: "You do not have to win an argument with your thoughts; you can redirect your attention.",
  },
  {
    day: 7,
    title: "Building emotional awareness",
    subtitle: "Make room for feelings without becoming them.",
    duration: 8,
    introduction: "Emotions carry information, but they are not instructions. Naming what you feel can reduce confusion and help you choose a response that fits the situation.",
    education: [
      { heading: "Use specific emotional language", body: "‘Bad’ can hide disappointment, embarrassment, loneliness, frustration, or fear. A more precise name helps you identify what you need. You might need reassurance, rest, a boundary, or simply time." },
      { heading: "Allow more than one feeling", body: "You can be disappointed and relieved, nervous and capable. Mixed emotions are normal. Making room for both prevents one difficult feeling from defining the whole experience." },
      { heading: "Observe without judging", body: "Try ‘I notice sadness is here’ rather than ‘I should not feel this’. Acceptance means acknowledging reality, not approving of everything that happened or giving up on change." },
    ],
    exercise: { title: "Name, locate, need", instructions: ["Choose the closest emotional word for this moment.", "Notice where the feeling is most visible in your body.", "Say: ‘This is a feeling, and it can be here for now.’", "Ask what would support you: comfort, expression, rest, movement, or action."] },
    reflection: "Which emotion do you find hardest to allow, and what might it be trying to communicate?",
    takeaway: "A feeling named with kindness is often easier to carry.",
  },
  {
    day: 8,
    title: "Improving everyday sleep habits",
    subtitle: "Create conditions for rest without pressuring sleep.",
    duration: 9,
    introduction: "Sleep cannot be forced, but you can make your evenings more consistent and less stimulating. Small cues help your mind recognise that the day is ending.",
    education: [
      { heading: "Consistency matters", body: "A regular waking time and a repeatable wind-down are often more realistic than chasing a perfect bedtime. Keep changes modest enough that they survive busy days." },
      { heading: "Reduce the effort to sleep", body: "Monitoring the clock or demanding sleep increases alertness. If you are awake and frustrated, a quiet, low-light activity can be kinder than continuing to struggle." },
      { heading: "Close the day deliberately", body: "Write down unfinished tasks and choose when you will return to them. This does not solve everything, but it tells your mind that the list has somewhere safe to wait." },
    ],
    exercise: { title: "Design a three-step wind-down", instructions: ["Choose a realistic time to begin winding down.", "Pick three quiet cues, such as dimming lights, preparing tomorrow’s clothes, and reading.", "Write tomorrow’s priority on a note before you put devices away.", "Try the sequence tonight without judging how quickly you fall asleep."] },
    reflection: "What is one evening habit that helps you rest, and one that keeps you alert?",
    takeaway: "Prepare for rest with consistency, and let sleep arrive in its own time.",
  },
  {
    day: 9,
    title: "Challenging unhelpful thoughts",
    subtitle: "Test the story, rather than assuming it is fact.",
    duration: 10,
    introduction: "Anxious thinking often uses certainty language: always, never, everyone, disaster. A balanced thought does not need to be falsely positive; it needs to be fair and useful.",
    education: [
      { heading: "Thoughts are hypotheses", body: "A thought can feel true because it is familiar or emotionally intense. Begin by writing it exactly as your mind presented it, then look for the evidence as a curious observer." },
      { heading: "Look for thinking shortcuts", body: "Common patterns include predicting the worst, mind-reading, discounting what went well, and treating feelings as proof. Spotting a shortcut does not make you irrational; it makes the thought easier to examine." },
      { heading: "Build a balanced alternative", body: "Ask what you would say to a friend in the same situation. Include both the difficulty and your capacity to respond: ‘This may be uncomfortable, and I can take it one step at a time.’" },
    ],
    exercise: { title: "Thought check", instructions: ["Write one thought that has increased your stress.", "List two facts that support it and two facts it may be overlooking.", "Name any thinking shortcut you notice.", "Write a more balanced response that acknowledges reality without predicting the worst."] },
    reflection: "Which balanced thought feels believable enough to practise this week?",
    takeaway: "Balanced thinking makes room for difficulty and your ability to meet it.",
  },
  {
    day: 10,
    title: "Building confidence",
    subtitle: "Let small actions become evidence of capability.",
    duration: 8,
    introduction: "Confidence often follows action rather than arriving before it. You can begin while unsure and collect realistic evidence that you can handle manageable challenges.",
    education: [
      { heading: "Make the step small enough", body: "A task that feels slightly stretching but possible is more useful than one designed to prove everything at once. Repeating modest steps builds a stronger foundation than occasional heroic efforts." },
      { heading: "Record what you did", body: "An anxious mind can dismiss success as luck. Keep specific evidence: what you did, what was difficult, and how you responded. Focus on participation and learning, not flawless performance." },
      { heading: "Use compassionate standards", body: "Confidence grows when mistakes are treated as information. A harsh inner voice may demand courage while making every attempt feel dangerous. Encouragement is usually a better companion." },
    ],
    exercise: { title: "One next brave step", instructions: ["Choose a situation you have been putting off.", "Shrink your next step until it feels manageable within ten minutes.", "Decide when and where you will do it.", "Afterwards, record what you did and one thing you learned, regardless of the outcome."] },
    reflection: "What recent action, however small, shows that you can cope with more than your worries suggest?",
    takeaway: "Self-trust is built from remembered actions, not from waiting to feel fearless.",
  },
  {
    day: 11,
    title: "Managing uncertainty",
    subtitle: "Live the next step before the whole answer arrives.",
    duration: 9,
    introduction: "Wanting certainty is human. Difficulty arises when every unknown must be resolved before you can act, rest, or enjoy the present.",
    education: [
      { heading: "Reassurance has a short shelf life", body: "Checking, researching, and asking repeatedly can soothe briefly while strengthening the belief that uncertainty is dangerous. Notice when another check is unlikely to add new information." },
      { heading: "Separate planning from guarantees", body: "A reasonable plan prepares you for what is likely and acknowledges what cannot be controlled. You do not need a response for every imagined scenario to take a sensible next step." },
      { heading: "Practise an allowing phrase", body: "Try ‘I do not know yet, and I can make room for that’. This is not passive resignation. It frees attention for the life that is happening alongside the unanswered question." },
    ],
    exercise: { title: "Two columns for the unknown", instructions: ["Write the uncertainty taking your attention.", "Divide a page into ‘I can influence’ and ‘I cannot guarantee’.", "Choose one action from the first column and one allowing phrase for the second.", "Set a specific time to review, rather than checking continuously."] },
    reflection: "What could you give your attention to if you did not need the whole answer today?",
    takeaway: "You can make a sound plan without demanding a guarantee.",
  },
  {
    day: 12,
    title: "Developing healthy routines",
    subtitle: "Support yourself with rhythms that can flex.",
    duration: 8,
    introduction: "Helpful routines reduce the number of decisions you need to make. They should support your life, not become another test you can fail.",
    education: [
      { heading: "Anchor habits to existing moments", body: "A new practice is easier to remember when attached to something you already do: breathing while the kettle boils, stretching after brushing your teeth, or checking in when you sit down for lunch." },
      { heading: "Plan the minimum version", body: "On difficult days, one minute is a valid version of a habit. Keeping the rhythm matters more than maintaining an ideal duration. You can always do more when capacity allows." },
      { heading: "Include recovery and pleasure", body: "A healthy routine is not only productive. Rest, connection, movement, and enjoyment are legitimate needs. Make space for them deliberately rather than waiting until everything else is finished." },
    ],
    exercise: { title: "Build a flexible anchor", instructions: ["Choose one existing daily moment as your anchor.", "Attach one supportive action lasting two minutes or less.", "Define the minimum version for a busy or low-energy day.", "Decide how you will record it without punishing yourself for missed days."] },
    reflection: "Which part of your day would benefit most from a gentler, more reliable rhythm?",
    takeaway: "The best routine is supportive, repeatable, and flexible enough to be human.",
  },
  {
    day: 13,
    title: "Handling difficult moments",
    subtitle: "Make a simple plan for when stress rises.",
    duration: 10,
    introduction: "In a difficult moment, a short familiar plan is easier to use than a long list of techniques. Your plan can focus on the first two minutes and the next safe step.",
    education: [
      { heading: "Start by reducing intensity", body: "Orient to where you are, lengthen your exhale gently, and feel physical support. The immediate goal is not to solve the situation; it is to create enough space to choose your response." },
      { heading: "Use a coping statement", body: "A useful statement is brief and believable: ‘This is uncomfortable, not endless’ or ‘I only need to handle the next minute’. Choose language that steadies rather than argues with you." },
      { heading: "Know when to reach out", body: "Self-help has limits. A trusted person or qualified professional can provide perspective and support. Seek urgent local help if you feel unsafe or at risk of harming yourself or someone else." },
    ],
    exercise: { title: "Create your coping card", instructions: ["Write your three most reliable early warning signs.", "Add two actions that help you settle enough to think.", "Choose one coping statement that feels believable.", "Add the name of a person or professional service you could contact for support."] },
    reflection: "What would you most like to remember the next time a moment feels too big?",
    takeaway: "A familiar two-minute plan can guide you until the difficult wave changes.",
  },
  {
    day: 14,
    title: "Reflecting on personal progress",
    subtitle: "Notice change that numbers alone cannot show.",
    duration: 9,
    introduction: "Progress is not a straight line. It may look like noticing stress sooner, recovering a little faster, asking for help, or speaking to yourself with less criticism.",
    education: [
      { heading: "Look for process, not perfection", body: "Feeling anxious again does not erase what you learned. Notice whether you recognised the pattern, used a skill, or made a different choice. Those changes are meaningful even when the feeling remains." },
      { heading: "Keep practices that fit", body: "You do not need to carry every exercise forward equally. Choose the approaches that were useful, memorable, and realistic. Personalisation is a sign of learning, not a lack of commitment." },
      { heading: "Review with honesty and kindness", body: "Acknowledge what was difficult as well as what improved. A balanced review helps you adjust without turning reflection into self-judgement." },
    ],
    exercise: { title: "Your evidence of change", instructions: ["Name one situation you handled differently during the past two weeks.", "List two practices you would genuinely like to keep.", "Write about one difficulty you are still experiencing without judging it.", "Choose the next area you would like to support gently."] },
    reflection: "What change are you most glad to notice, even if it seems small?",
    takeaway: "Progress includes how you meet difficult days, not only how often they happen.",
  },
  {
    day: 15,
    title: "Creating a continuing wellbeing plan",
    subtitle: "Carry forward a plan that belongs to your life.",
    duration: 12,
    introduction: "Your final lesson turns what you have learned into a light, practical plan. The aim is continuity, not a perfect streak or a promise that stress will disappear.",
    education: [
      { heading: "Choose a small core", body: "Select one daily, one weekly, and one difficult-moment practice. Keeping the plan small makes it easier to find when you are busy or depleted." },
      { heading: "Plan for changing capacity", body: "Write a full and a minimum version of each practice. This protects continuity without turning a hard day into a failure. Your needs can change while your intention remains steady." },
      { heading: "Schedule a review", body: "Wellbeing plans work best when they evolve. Review in two weeks: keep what helped, adjust what did not, and consider additional support if distress is persistent or affecting daily life." },
    ],
    exercise: { title: "Your continuing plan", instructions: ["Choose one practice for most days and define its one-minute version.", "Choose one weekly reflection or longer practice and put a reminder in your calendar.", "Write your difficult-moment sequence: notice, settle, choose, and reach out if needed.", "Set a review date and write one compassionate commitment to yourself."] },
    reflection: "What do you want your wellbeing practice to make possible in your everyday life?",
    takeaway: "Continue with a few trusted practices, flexible expectations, and permission to seek support.",
  },
];

export function getLesson(day: number) {
  return lessons.find((lesson) => lesson.day === day);
}
