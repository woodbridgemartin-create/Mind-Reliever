
import type {
  ProgrammeLesson,
  ProgrammeLessonCollection,
} from "./types";

const lessons: ProgrammeLesson[] = [
  // STAGE 1 — AWARENESS AND UNDERSTANDING (DAYS 1–30)

  {
    programmeId: "90-day", day: 1, title: "Taking a wider look at your wellbeing", subtitle: "Understand the different parts of your life that affect how you feel.", duration: 12,
    introduction: "Wellbeing is shaped by more than one experience. Your routines, relationships, responsibilities, physical surroundings and expectations all influence how you feel. Today begins by looking at the bigger picture rather than trying to fix one isolated problem.",
    education: [
      { heading: "Wellbeing is interconnected", body: "Sleep can affect patience, work pressure can affect relationships, and uncertainty can influence concentration. Changes in one area often influence several others." },
      { heading: "Understanding before changing", body: "A clear picture of your current circumstances helps you choose changes that are realistic. You do not need to improve everything at once." },
      { heading: "Your starting point", body: "An honest assessment is not a judgement. It is simply a reference point that can help you recognise progress later." }
    ],
    exercise: { title: "Your wellbeing overview", instructions: ["Consider your work, relationships, health routines, rest, responsibilities and personal time.", "Write down one thing that is going well and one thing that feels difficult in each relevant area.", "Circle the area that would make the biggest positive difference if it improved slightly."] },
    reflection: "What did you notice when you considered your wellbeing as a whole rather than focusing on one problem?",
    takeaway: "Understanding your starting point gives you a more useful direction for change."
  },
  {
    programmeId: "90-day", day: 2, title: "Recognising your personal stress signature", subtitle: "Notice how stress tends to show up in your thoughts, body and behaviour.", duration: 12,
    introduction: "Stress does not look the same for everyone. You might become restless, withdraw, overthink, feel irritable or struggle to concentrate. Recognising your own pattern makes it easier to respond earlier.",
    education: [
      { heading: "The signs can be subtle", body: "Stress may appear as physical tension, changes in sleep, impatience, avoidance or an unusually strong need to stay busy." },
      { heading: "Patterns provide information", body: "A repeated reaction can help identify what your mind and body find demanding. It is information to work with, not a personal failing." },
      { heading: "Early awareness creates choice", body: "Noticing your first signs gives you more opportunity to pause before pressure builds." }
    ],
    exercise: { title: "Map your stress signature", instructions: ["List three physical signs you notice when under pressure.", "List three changes in your thoughts or behaviour.", "Choose one early sign you could use as a reminder to pause."] },
    reflection: "Which sign of stress do you tend to overlook until it becomes difficult to ignore?",
    takeaway: "Your early warning signs can help you respond with greater care."
  },
  {
    programmeId: "90-day", day: 3, title: "Understanding what drains your energy", subtitle: "Identify the demands that leave you feeling depleted.", duration: 12,
    introduction: "Some activities give you energy while others use it. The difference is not always obvious: even enjoyable responsibilities can become tiring when there is too little time to recover.",
    education: [
      { heading: "Energy has several dimensions", body: "Physical effort, emotional responsibility, concentration and social interaction can all use energy in different ways." },
      { heading: "The hidden cost of demands", body: "Small interruptions, unfinished tasks and constant decisions can create a background load that is easy to underestimate." },
      { heading: "Recovery matters", body: "Rest is not a reward for completing everything. It is part of maintaining the capacity to meet everyday demands." }
    ],
    exercise: { title: "Your energy audit", instructions: ["Think through a typical day and identify what uses the most energy.", "Mark which demands are necessary, optional or potentially shareable.", "Choose one small way to reduce or recover from an unnecessary demand."] },
    reflection: "Which energy drain could you realistically reduce, even a little?",
    takeaway: "Protecting your energy begins with understanding where it goes."
  },
  {
    programmeId: "90-day", day: 4, title: "Identifying what restores you", subtitle: "Discover the activities and conditions that help you recover.", duration: 12,
    introduction: "Recovery is personal. A quiet moment, a conversation, movement, time outdoors or an absorbing activity may help you feel more settled. The aim is to recognise what genuinely restores you.",
    education: [
      { heading: "Rest is not one-size-fits-all", body: "Physical rest may not resolve mental overload, and time alone may not help when what you need is connection." },
      { heading: "Notice the after-effect", body: "An activity can feel pleasant while you are doing it but leave you more tired afterwards. Pay attention to how you feel later." },
      { heading: "Small recovery moments count", body: "Brief, regular opportunities to reset can be more realistic than waiting for a long break." }
    ],
    exercise: { title: "Build a recovery list", instructions: ["Write down five activities that have helped you feel restored in the past.", "Choose one that takes ten minutes or less.", "Decide when you could realistically make space for it this week."] },
    reflection: "What kind of rest do you need more often, and what tends to get in its way?",
    takeaway: "Recovery becomes more accessible when you know what actually helps."
  },
  {
    programmeId: "90-day", day: 5, title: "Understanding your emotional needs", subtitle: "Explore what helps you feel secure, connected and respected.", duration: 13,
    introduction: "Emotions can point towards needs that matter to you. Frustration may signal a need for fairness, loneliness may point towards connection, and worry may reflect a desire for security.",
    education: [
      { heading: "Needs are part of everyday life", body: "People commonly need rest, autonomy, belonging, appreciation, predictability and a sense of purpose." },
      { heading: "Emotions carry clues", body: "An emotion does not always tell the whole story, but it can invite you to ask what feels important or missing." },
      { heading: "Needs and demands are different", body: "A need can be valid even when a particular way of meeting it is unavailable. Looking for alternatives creates flexibility." }
    ],
    exercise: { title: "Connect feelings with needs", instructions: ["Choose one emotion you have experienced recently.", "Ask what need might be connected to that feeling.", "Write down two healthy ways that need could be supported."] },
    reflection: "Which personal need do you find hardest to acknowledge or communicate?",
    takeaway: "Understanding the need beneath a feeling can make your next step clearer."
  },
  {
    programmeId: "90-day", day: 6, title: "Recognising your personal triggers", subtitle: "Explore situations that tend to produce strong reactions.", duration: 13,
    introduction: "A trigger is a situation, memory, interaction or demand that produces a noticeable emotional response. Understanding your triggers can help you prepare rather than feeling caught off guard.",
    education: [
      { heading: "Triggers have context", body: "A strong reaction may relate to the immediate situation, previous experiences, tiredness or several factors together." },
      { heading: "The reaction is not the whole story", body: "Noticing a reaction does not mean you must act on it immediately. You can create space between feeling and response." },
      { heading: "Patterns can be explored gently", body: "Curiosity is more useful than blaming yourself. The purpose is to understand what makes situations harder." }
    ],
    exercise: { title: "Explore one trigger", instructions: ["Think of a recent situation that produced a strong reaction.", "Record what happened, what you felt and what you needed at the time.", "Identify one thing that might make a similar situation easier next time."] },
    reflection: "What did your reaction tell you about what matters to you?",
    takeaway: "Recognising triggers gives you a chance to prepare a more considered response."
  },
  {
    programmeId: "90-day", day: 7, title: "Reviewing your first week", subtitle: "Bring together what you have learned about yourself.", duration: 14,
    introduction: "A week of observation can reveal connections that are difficult to see in individual moments. Today is an opportunity to notice patterns without expecting immediate transformation.",
    education: [
      { heading: "Awareness develops gradually", body: "You may not have clear answers yet. Even noticing a recurring difficulty is useful progress." },
      { heading: "Look for connections", body: "Consider how energy, emotional needs, stress and recovery influence one another." },
      { heading: "Choose a useful focus", body: "One manageable area of attention is often more effective than a long list of changes." }
    ],
    exercise: { title: "Your week in review", instructions: ["Look back at your notes from Days 1–6.", "Write down three patterns you have noticed.", "Choose one pattern you would like to understand more deeply during the next week."] },
    reflection: "What have you learned about yourself that you had not fully recognised before?",
    takeaway: "Progress begins with noticing, not with getting everything right."
  },
  {
    programmeId: "90-day", day: 8, title: "Understanding the stories behind your thoughts", subtitle: "Separate what happened from the meaning you give it.", duration: 13,
    introduction: "When something happens, your mind quickly creates an explanation. These explanations can influence your feelings, even when they are only one possible interpretation.",
    education: [
      { heading: "Events and interpretations differ", body: "Someone not replying to a message is an event. Assuming they are upset with you is an interpretation." },
      { heading: "The mind fills gaps", body: "When information is missing, people often rely on past experiences and expectations to make sense of uncertainty." },
      { heading: "Alternative explanations create space", body: "Considering another possibility does not mean dismissing your concerns. It means avoiding conclusions before you have enough information." }
    ],
    exercise: { title: "Separate fact from story", instructions: ["Write down a recent situation that occupied your thoughts.", "List only the facts you know.", "Write down the interpretation you made and one other plausible explanation."] },
    reflection: "When are you most likely to treat an assumption as though it were a fact?",
    takeaway: "A thought can be understandable without being the only explanation."
  },
  {
    programmeId: "90-day", day: 9, title: "Discovering your thinking habits", subtitle: "Notice the mental patterns you return to under pressure.", duration: 13,
    introduction: "Everyone develops familiar ways of thinking. Some are helpful, while others can make difficult moments feel more threatening or permanent than they really are.",
    education: [
      { heading: "Thinking habits become familiar", body: "Repeated ways of interpreting events can begin to feel automatic, especially during stressful periods." },
      { heading: "Common patterns", body: "You might focus on the worst outcome, overlook what went well, assume what others think or expect yourself to be perfect." },
      { heading: "Awareness creates flexibility", body: "You do not need to eliminate every unhelpful thought. Recognising a pattern is a first step towards responding differently." }
    ],
    exercise: { title: "Spot a thinking habit", instructions: ["Recall a recent moment when you felt worried or disappointed.", "Write down the first explanation your mind produced.", "Consider whether you noticed catastrophising, mind-reading, all-or-nothing thinking or another familiar habit."] },
    reflection: "Which thinking habit seems to influence your mood most often?",
    takeaway: "You can learn to notice a thought without automatically accepting it."
  },
  {
    programmeId: "90-day", day: 10, title: "Exploring your inner expectations", subtitle: "Understand the standards you place on yourself.", duration: 13,
    introduction: "Expectations can motivate you, but unrealistic standards can create persistent pressure. Some expectations are chosen freely; others may have developed through comparison, upbringing or previous experiences.",
    education: [
      { heading: "Standards shape your experience", body: "The rules you hold yourself to can influence how you judge mistakes, rest, achievement and relationships." },
      { heading: "Not every rule is useful", body: "Rules such as never disappointing anyone or always being productive can become impossible to maintain." },
      { heading: "Flexible standards are sustainable", body: "A meaningful standard can allow for changing circumstances, limited energy and ordinary human mistakes." }
    ],
    exercise: { title: "Question one personal rule", instructions: ["Write down an expectation you regularly place on yourself.", "Ask where it came from and whether it still serves you.", "Rewrite it as a more balanced and realistic expectation."] },
    reflection: "What would become easier if you allowed yourself to be less demanding in one area?",
    takeaway: "You can care about doing well without requiring perfection."
  },
  {
    programmeId: "90-day", day: 11, title: "Understanding worry and uncertainty", subtitle: "Explore why unanswered questions can feel so uncomfortable.", duration: 13,
    introduction: "Worry often grows when you want certainty about something you cannot fully control. The mind may repeatedly examine possibilities in the hope that enough thinking will produce a guarantee.",
    education: [
      { heading: "Worry seeks certainty", body: "Thinking through possible outcomes can sometimes support preparation, but repeated mental rehearsal may not produce new information." },
      { heading: "Control has limits", body: "Some circumstances can be influenced, some can be prepared for, and others must be approached without certainty." },
      { heading: "Preparation differs from rumination", body: "Useful preparation identifies a practical next step. Rumination often repeats the same questions without moving towards action." }
    ],
    exercise: { title: "Sort a current worry", instructions: ["Write down something you are worried about.", "Separate what you can control, what you can influence and what is outside your control.", "Choose one practical action for the first two categories, and one way to redirect attention from the third."] },
    reflection: "What are you trying to gain from repeatedly thinking about this uncertainty?",
    takeaway: "You can prepare thoughtfully without needing complete certainty."
  },
  {
    programmeId: "90-day", day: 12, title: "Recognising the influence of self-talk", subtitle: "Notice how your internal voice affects confidence and mood.", duration: 13,
    introduction: "The way you speak to yourself can influence how you approach challenges. A harsh internal voice may feel like motivation, but it can also increase pressure and make mistakes harder to recover from.",
    education: [
      { heading: "Self-talk is often automatic", body: "Internal comments can reflect habits learned over time rather than a fair assessment of your abilities." },
      { heading: "Tone changes the experience", body: "The same feedback can be delivered with criticism or with honesty and encouragement." },
      { heading: "Balanced language is not false positivity", body: "A helpful inner voice acknowledges difficulty while recognising your ability to take a next step." }
    ],
    exercise: { title: "Rewrite your inner commentary", instructions: ["Write down a critical thought you have had recently.", "Imagine how you would speak to someone you care about in the same situation.", "Rewrite the thought so it is honest, fair and constructive."] },
    reflection: "What does your internal voice usually sound like when something goes wrong?",
    takeaway: "You deserve the same fairness and consideration that you would offer another person."
  },
  {
    programmeId: "90-day", day: 13, title: "Understanding emotional build-up", subtitle: "Recognise how small feelings can accumulate.", duration: 13,
    introduction: "A reaction that seems unusually strong may follow a series of smaller frustrations, disappointments or demands. Emotional build-up is easier to understand when you look beyond the final event.",
    education: [
      { heading: "Small pressures accumulate", body: "Repeated interruptions, unspoken concerns and insufficient recovery can gradually increase emotional strain." },
      { heading: "The final event may not be the main cause", body: "A minor inconvenience can become the point at which accumulated pressure becomes noticeable." },
      { heading: "Regular check-ins help", body: "Brief moments of noticing your feelings can help you recognise build-up before it becomes overwhelming." }
    ],
    exercise: { title: "Trace the build-up", instructions: ["Think of a recent reaction that felt stronger than expected.", "List the smaller pressures that may have contributed beforehand.", "Choose a regular moment in your day to check how much pressure you are carrying."] },
    reflection: "What tends to build up quietly before you reach your limit?",
    takeaway: "You do not have to wait until pressure becomes intense before responding to it."
  },
  {
    programmeId: "90-day", day: 14, title: "Learning your emotional vocabulary", subtitle: "Find more precise words for what you experience.", duration: 12,
    introduction: "Sometimes saying that you feel fine, stressed or upset does not capture what is happening. A more precise emotional vocabulary can help you understand your needs and communicate more clearly.",
    education: [
      { heading: "Emotions have different qualities", body: "Disappointment, embarrassment, frustration, loneliness and uncertainty may all feel uncomfortable, but they can point towards different needs." },
      { heading: "Naming can create clarity", body: "Finding a word for an emotion can make an experience feel more understandable and easier to describe." },
      { heading: "Mixed emotions are normal", body: "You can feel excited and nervous, grateful and frustrated, or hopeful and uncertain at the same time." }
    ],
    exercise: { title: "Find a more precise word", instructions: ["Choose a recent experience when you felt uncomfortable.", "Replace a broad label such as stressed with two or three more specific feelings.", "Consider what each feeling might be communicating."] },
    reflection: "Which emotions do you find difficult to name or admit?",
    takeaway: "The more clearly you can describe an emotion, the easier it may be to understand what you need."
  },
  {
    programmeId: "90-day", day: 15, title: "Understanding your physical signals", subtitle: "Explore the relationship between your body and emotional experience.", duration: 13,
    introduction: "Your body can respond to pressure before you have consciously identified what is bothering you. Tension, restlessness, fatigue and changes in breathing can all be useful signals to notice.",
    education: [
      { heading: "Physical and emotional experiences interact", body: "Stress can influence the body, while tiredness, discomfort and physical demands can affect your emotional experience." },
      { heading: "Signals are personal", body: "Some people notice tension in their shoulders, others experience a busy mind, shallow breathing or changes in appetite." },
      { heading: "Respond with curiosity", body: "A physical sensation is worth noticing, but it does not automatically reveal its cause. Consider the wider context and seek medical advice for concerning symptoms." }
    ],
    exercise: { title: "A gentle body check-in", instructions: ["Pause and notice your jaw, shoulders, hands, stomach and breathing.", "Identify any areas of tension or discomfort without forcing them to change.", "Ask yourself what has been happening in your day and what might help you feel more comfortable."] },
    reflection: "What physical signal do you most often notice when life feels demanding?",
    takeaway: "Your body can offer useful information about how you are experiencing the day."
  },
  {
    programmeId: "90-day", day: 16, title: "Exploring the role of sleep", subtitle: "Understand how rest influences your everyday experience.", duration: 13,
    introduction: "Sleep affects concentration, patience, memory and energy. When rest is disrupted, ordinary challenges can feel harder to manage. Understanding your habits is a useful starting point.",
    education: [
      { heading: "Sleep and daily functioning", body: "Insufficient or disrupted sleep can influence mood, attention and the ability to respond flexibly to everyday demands." },
      { heading: "Consistency can help", body: "A reasonably regular sleep and waking routine may support a more predictable pattern of rest." },
      { heading: "Pressure can work against rest", body: "Trying to force sleep can create additional frustration. A calmer routine and appropriate support may be more useful." }
    ],
    exercise: { title: "Review your sleep routine", instructions: ["Think about your usual bedtime, waking time and evening habits.", "Identify one factor that may be interfering with rest.", "Choose one gentle adjustment to try over the coming days."] },
    reflection: "What tends to make it easier or harder for you to wind down?",
    takeaway: "Small, consistent changes can help create better conditions for rest."
  },
  {
    programmeId: "90-day", day: 17, title: "Understanding your relationship with time", subtitle: "Explore why your days can feel rushed or overloaded.", duration: 13,
    introduction: "Feeling short of time is not always caused by having too many tasks. Unclear priorities, interruptions, unrealistic expectations and difficulty switching off can all contribute.",
    education: [
      { heading: "Time pressure has several sources", body: "The number of commitments matters, but so do their timing, complexity and emotional demands." },
      { heading: "Everything cannot be equally important", body: "Treating every request as urgent can leave too little space for meaningful priorities and recovery." },
      { heading: "Realistic planning includes space", body: "A useful plan allows for travel, delays, transitions and unexpected responsibilities." }
    ],
    exercise: { title: "Review one typical day", instructions: ["Write down your main commitments on a typical day.", "Identify where you regularly feel rushed or interrupted.", "Choose one adjustment that could create a little more breathing room."] },
    reflection: "Which expectation about how much you should fit into a day feels unrealistic?",
    takeaway: "A balanced day needs room for both responsibilities and recovery."
  },
  {
    programmeId: "90-day", day: 18, title: "Exploring the effect of comparison", subtitle: "Understand how measuring yourself against others affects you.", duration: 12,
    introduction: "Comparison can sometimes provide useful inspiration, but it can also make your own progress seem inadequate. You rarely see the full circumstances behind another person's apparent success.",
    education: [
      { heading: "Comparison uses incomplete information", body: "You often compare your private difficulties with another person's visible achievements." },
      { heading: "Different circumstances matter", body: "People have different responsibilities, resources, opportunities and starting points." },
      { heading: "Personal measures are more useful", body: "Your values, circumstances and progress provide a fairer reference than someone else's timeline." }
    ],
    exercise: { title: "Change your measure", instructions: ["Identify one area where you often compare yourself with someone else.", "Write down what you do not know about their circumstances.", "Create one personal measure of progress based on your own priorities."] },
    reflection: "What would you pursue differently if you stopped measuring yourself against someone else's expectations?",
    takeaway: "Your progress deserves to be measured against a meaningful starting point of your own."
  },
  {
    programmeId: "90-day", day: 19, title: "Recognising your sources of meaning", subtitle: "Explore what makes your time and effort feel worthwhile.", duration: 13,
    introduction: "A sense of meaning can come from relationships, contribution, creativity, learning, responsibility or personal values. It does not have to involve one grand purpose.",
    education: [
      { heading: "Meaning is personal", body: "What feels worthwhile to one person may not matter to another. Your own experience is the most useful starting point." },
      { heading: "Small actions can be meaningful", body: "Everyday moments of care, progress or connection can contribute to a sense of direction." },
      { heading: "Meaning can change", body: "Your priorities may shift as circumstances change. Reviewing what matters can help keep your choices relevant." }
    ],
    exercise: { title: "Find meaningful moments", instructions: ["Recall three moments when you felt useful, connected or engaged.", "Identify what those moments had in common.", "Choose one small action that would bring more of that quality into your week."] },
    reflection: "Which part of your life currently feels most meaningful, and which part feels disconnected?",
    takeaway: "Meaning can be built through ordinary choices that reflect what matters to you."
  },
  {
    programmeId: "90-day", day: 20, title: "Understanding your personal values", subtitle: "Identify the principles you want your choices to reflect.", duration: 14,
    introduction: "Values are qualities or principles that help guide how you want to live. They can provide direction when decisions are difficult or when other people's expectations become distracting.",
    education: [
      { heading: "Values are directions", body: "Honesty, kindness, courage, learning, fairness and connection are examples of values. They are ongoing directions rather than achievements to complete." },
      { heading: "Values differ from goals", body: "A goal has an outcome, while a value can guide how you behave across many different situations." },
      { heading: "Values can create useful choices", body: "When you understand what matters most, you can make decisions that feel more consistent with the person you want to be." }
    ],
    exercise: { title: "Choose your guiding values", instructions: ["Write down five qualities that matter deeply to you.", "Select the two you most want to express in everyday life.", "Identify one small action that would demonstrate each value this week."] },
    reflection: "Where do your current routines reflect your values, and where is there a gap?",
    takeaway: "Values offer direction even when circumstances are uncertain."
  },
  {
    programmeId: "90-day", day: 21, title: "Exploring your relationship patterns", subtitle: "Notice how you respond to closeness, disagreement and support.", duration: 14,
    introduction: "Relationships can influence how safe, understood and supported you feel. Your usual responses to disagreement, requests and emotional conversations may have developed over many years.",
    education: [
      { heading: "Patterns repeat unless noticed", body: "You might avoid disagreement, take responsibility for everyone, withdraw when upset or find it difficult to ask for help." },
      { heading: "Context matters", body: "A relationship pattern can be influenced by the behaviour of others and by the circumstances surrounding an interaction." },
      { heading: "Awareness creates options", body: "Recognising your usual response helps you consider whether it is still useful in the present situation." }
    ],
    exercise: { title: "Map a relationship pattern", instructions: ["Think of a recurring interaction that leaves you uncomfortable.", "Describe what usually happens and how you respond.", "Consider one alternative response that would respect both your needs and the other person's."] },
    reflection: "Which relationship pattern would you most like to understand or change?",
    takeaway: "You can examine a familiar pattern without blaming yourself or another person."
  },
  {
    programmeId: "90-day", day: 22, title: "Understanding boundaries and capacity", subtitle: "Explore the relationship between commitments and personal limits.", duration: 13,
    introduction: "Boundaries help define what you can reasonably offer and what you need to protect. They are particularly important when responsibilities begin to exceed your available time or energy.",
    education: [
      { heading: "Capacity is not unlimited", body: "Your time, attention and emotional energy are finite. Accepting one commitment may mean having less capacity for another." },
      { heading: "Boundaries communicate information", body: "A boundary can explain what you can do, what you cannot do and what needs to change for an arrangement to work." },
      { heading: "Limits can be respectful", body: "You can care about someone while being honest about your availability and responsibilities." }
    ],
    exercise: { title: "Identify a capacity limit", instructions: ["Choose one area where you regularly feel overcommitted.", "Write down what you can realistically offer.", "Draft a respectful sentence that communicates your limit."] },
    reflection: "Where do you most often agree to more than you can comfortably manage?",
    takeaway: "Being honest about capacity can protect both your wellbeing and your relationships."
  },
  {
    programmeId: "90-day", day: 23, title: "Recognising the influence of your environment", subtitle: "Explore how surroundings affect your mood and attention.", duration: 12,
    introduction: "Your surroundings can make it easier or harder to concentrate, rest and feel settled. Noise, clutter, interruptions, lighting and access to outdoor space may all influence your experience.",
    education: [
      { heading: "Environments shape behaviour", body: "The spaces around you can encourage certain habits, create distractions or provide reminders of unfinished responsibilities." },
      { heading: "Small changes can matter", body: "You may not be able to change your wider circumstances, but you can sometimes adjust one corner, routine or source of interruption." },
      { heading: "Different activities need different spaces", body: "A space that supports work may not be the best place to rest. Separating activities can help create clearer transitions." }
    ],
    exercise: { title: "Improve one small space", instructions: ["Choose a place where you spend time regularly.", "Identify what helps and what interferes with how you want to use it.", "Make one small adjustment that supports calm, focus or rest."] },
    reflection: "Which part of your environment has the strongest effect on your everyday mood?",
    takeaway: "A small environmental adjustment can make a routine easier to maintain."
  },
  {
    programmeId: "90-day", day: 24, title: "Understanding the weight of unfinished tasks", subtitle: "Explore how open responsibilities occupy your attention.", duration: 13,
    introduction: "Unfinished tasks can remain in your thoughts even when you are doing something else. The sense that everything is still outstanding can make it difficult to relax or focus.",
    education: [
      { heading: "Open tasks occupy attention", body: "Unclear responsibilities can create repeated reminders and a feeling that something important might be forgotten." },
      { heading: "A list can externalise the load", body: "Writing tasks down can reduce the need to keep remembering them mentally." },
      { heading: "Priorities need limits", body: "A long list does not mean everything must be done today. Sorting tasks by importance and timing can make them more manageable." }
    ],
    exercise: { title: "Clear your mental task list", instructions: ["Write down the unfinished tasks currently occupying your mind.", "Mark each as urgent, important but later, delegated or no longer necessary.", "Choose one realistic next action rather than trying to complete the entire list."] },
    reflection: "Which unfinished responsibility takes up more mental space than it deserves?",
    takeaway: "Making responsibilities visible can help you decide what genuinely needs attention."
  },
  {
    programmeId: "90-day", day: 25, title: "Recognising what confidence means to you", subtitle: "Explore confidence beyond feeling certain or fearless.", duration: 13,
    introduction: "Confidence does not require knowing that everything will go well. It can mean trusting yourself to learn, adapt and respond when circumstances are difficult.",
    education: [
      { heading: "Confidence is built through experience", body: "Small actions, repeated practice and evidence of previous effort can gradually strengthen self-trust." },
      { heading: "Confidence varies by situation", body: "You may feel capable in one area and uncertain in another. This is a normal part of being human." },
      { heading: "Action can come before confidence", body: "Waiting until you feel completely ready can keep you stuck. A manageable first step can create useful experience." }
    ],
    exercise: { title: "Collect evidence of capability", instructions: ["Write down three challenges you have handled in the past.", "Identify the skills or qualities that helped you through them.", "Choose one current situation where you could use one of those qualities."] },
    reflection: "What evidence do you have that you are more capable than you sometimes feel?",
    takeaway: "Confidence can grow from recognising your experience and taking manageable action."
  },
  {
    programmeId: "90-day", day: 26, title: "Understanding your relationship with change", subtitle: "Explore what makes new situations easier or harder.", duration: 13,
    introduction: "Change can bring opportunity and uncertainty at the same time. Even a change you want may involve disruption, loss of familiarity or concern about what comes next.",
    education: [
      { heading: "Change involves adjustment", body: "New circumstances often require time to develop routines, expectations and a sense of familiarity." },
      { heading: "Mixed feelings are reasonable", body: "You can welcome an opportunity while missing aspects of what you are leaving behind." },
      { heading: "Small steps support adaptation", body: "Breaking a large transition into practical stages can make it feel less overwhelming." }
    ],
    exercise: { title: "Explore a current change", instructions: ["Choose a change you are experiencing or considering.", "Write down what you might gain and what you may find difficult.", "Identify one small action that would make the transition more manageable."] },
    reflection: "What part of change do you find most uncomfortable: uncertainty, disruption, loss or responsibility?",
    takeaway: "You can make room for mixed feelings while gradually adapting to something new."
  },
  {
    programmeId: "90-day", day: 27, title: "Recognising the role of connection", subtitle: "Understand the difference between contact and meaningful connection.", duration: 13,
    introduction: "Being around people does not always mean feeling connected. Supportive relationships often involve trust, mutual interest, understanding and the freedom to be yourself.",
    education: [
      { heading: "Connection is more than frequency", body: "A brief conversation that feels genuine can sometimes be more meaningful than many interactions that feel superficial." },
      { heading: "Different relationships offer different support", body: "Some people provide practical help, others offer companionship, perspective or a sense of belonging." },
      { heading: "Connection takes attention", body: "Listening, showing interest and making time for shared experiences can strengthen relationships over time." }
    ],
    exercise: { title: "Review your connections", instructions: ["Think of people with whom you feel comfortable and understood.", "Identify what makes those relationships supportive.", "Choose one small way to invest in a connection that matters to you."] },
    reflection: "Where would you welcome more genuine connection in your life?",
    takeaway: "Meaningful connection is built through small moments of mutual attention and care."
  },
  {
    programmeId: "90-day", day: 28, title: "Understanding your personal strengths", subtitle: "Recognise qualities you can draw on during difficult moments.", duration: 13,
    introduction: "Strengths are not limited to obvious achievements. Patience, persistence, humour, creativity, curiosity and the ability to ask for help can all support you through challenges.",
    education: [
      { heading: "Strengths can be quiet", body: "Some useful qualities are easy to overlook because they feel ordinary to you." },
      { heading: "Strengths are context-dependent", body: "A quality that helps in one situation may need adjusting in another. Flexibility matters as much as persistence." },
      { heading: "Strengths can be developed", body: "Recognising a quality gives you a chance to practise it more deliberately and use it where it is helpful." }
    ],
    exercise: { title: "Create a strengths record", instructions: ["Write down five qualities that have helped you in everyday life.", "For each, recall a situation where you demonstrated it.", "Choose one strength to use intentionally in a current challenge."] },
    reflection: "Which of your strengths do you tend to underestimate?",
    takeaway: "Recognising your strengths helps you approach challenges with a fuller view of yourself."
  },
  {
    programmeId: "90-day", day: 29, title: "Seeing the influence of your life circumstances", subtitle: "Consider the wider context behind how you feel.", duration: 13,
    introduction: "Wellbeing does not exist separately from the conditions of your life. Financial pressures, caring responsibilities, work, health, housing and major transitions can all affect how much capacity you have.",
    education: [
      { heading: "Context matters", body: "It is unfair to judge yourself without considering the demands and resources available to you." },
      { heading: "Not every difficulty is an individual problem", body: "Some pressures require practical support, changes in circumstances or help from other people rather than more self-discipline." },
      { heading: "Identify what is changeable", body: "You may not control every circumstance, but you can explore available support and the areas where a small change is possible." }
    ],
    exercise: { title: "Put your wellbeing in context", instructions: ["List the main circumstances currently demanding your attention.", "Identify which are within your control, which need support and which cannot be changed immediately.", "Write down one practical source of support or adjustment worth exploring."] },
    reflection: "Have you been expecting yourself to manage something that genuinely requires more support?",
    takeaway: "Understanding your circumstances helps you respond with fairness rather than self-blame."
  },
  {
    programmeId: "90-day", day: 30, title: "Your personal wellbeing picture", subtitle: "Bring your first month of awareness together.", duration: 15,
    introduction: "You have spent a month examining your experiences, patterns, needs, relationships and circumstances. Today brings those observations together so that the next stage can focus on developing practical skills.",
    education: [
      { heading: "Patterns provide direction", body: "Your notes may reveal connections between stress, energy, thoughts, relationships and routines." },
      { heading: "Understanding is a foundation", body: "Awareness does not automatically change a situation, but it helps you choose a more relevant response." },
      { heading: "Skills need personal relevance", body: "The most useful strategies are those that address your actual circumstances and can be practised in everyday life." }
    ],
    exercise: { title: "Create your personal wellbeing map", instructions: ["Write down your three most important discoveries from Days 1–29.", "Identify the two areas where practical skills would help most.", "Choose one skill you would like to develop during the next 30 days."] },
    reflection: "What has changed in your understanding of yourself during this first stage?",
    takeaway: "You now have a clearer picture of where practical change could make a difference."
  },

  // STAGE 2 — DEVELOPING LASTING SKILLS (DAYS 31–60)

  {
    programmeId: "90-day", day: 31, title: "Creating space before you respond", subtitle: "Practise a pause between an emotion and an action.", duration: 13,
    introduction: "Strong feelings can create an urge to respond immediately. A short pause gives you an opportunity to understand what is happening and choose a response that better reflects your intentions.",
    education: [
      { heading: "Feelings and actions are different", body: "You may not choose the emotion that appears, but you can often influence what you do next." },
      { heading: "A pause creates options", body: "Slowing down, taking a breath or stepping away briefly can interrupt an automatic reaction." },
      { heading: "The aim is choice, not suppression", body: "Making space for a feeling does not mean pretending it is absent. It means allowing it to be present without immediately acting on it." }
    ],
    exercise: { title: "Practise the pause", instructions: ["Recall a situation that usually makes you react quickly.", "Imagine pausing, noticing your feeling and taking one comfortable breath.", "Choose a response that would protect your needs without escalating the situation."] },
    reflection: "Where could a short pause make the biggest difference to your everyday interactions?",
    takeaway: "A little space can help you respond rather than simply react."
  },
  {
    programmeId: "90-day", day: 32, title: "Building emotional regulation skills", subtitle: "Develop a practical response to difficult feelings.", duration: 14,
    introduction: "Emotional regulation is the ability to notice feelings and respond to them in a considered way. It is not about being calm all the time or avoiding difficult emotions.",
    education: [
      { heading: "Regulation starts with recognition", body: "It is easier to choose a helpful response when you can identify what you are feeling and how strongly it is affecting you." },
      { heading: "Different feelings need different responses", body: "Frustration may need a constructive conversation, while exhaustion may call for rest or reduced demands." },
      { heading: "Practise before you need it", body: "Simple techniques become more familiar when used during ordinary moments as well as challenging ones." }
    ],
    exercise: { title: "Create a regulation sequence", instructions: ["Name the emotion you are experiencing.", "Notice what it is prompting you to do.", "Choose one response: pause, move, write, talk, rest or take a practical step."] },
    reflection: "Which response helps you most when an emotion feels difficult to manage?",
    takeaway: "Regulation means responding to emotions with awareness, not trying to eliminate them."
  },
  {
    programmeId: "90-day", day: 33, title: "Working with unhelpful thought patterns", subtitle: "Practise testing thoughts rather than accepting them automatically.", duration: 14,
    introduction: "Some thoughts feel convincing because they are familiar or emotionally powerful. Learning to examine them can help you develop a more balanced view of difficult situations.",
    education: [
      { heading: "Thoughts are interpretations", body: "Your mind creates explanations based on available information, past experiences and expectations." },
      { heading: "Evidence can widen perspective", body: "Ask what supports a thought, what does not support it and what information may be missing." },
      { heading: "Balanced thinking is realistic", body: "The aim is not to replace every negative thought with a positive one. It is to create a fairer account of the situation." }
    ],
    exercise: { title: "Test a difficult thought", instructions: ["Write down a thought that has been bothering you.", "List evidence that supports it and evidence that challenges it.", "Write a more balanced version that includes what you know and what remains uncertain."] },
    reflection: "How does your feeling change when you consider a more balanced explanation?",
    takeaway: "You can take your thoughts seriously without treating every thought as a fact."
  },
  {
    programmeId: "90-day", day: 34, title: "Managing repetitive worry", subtitle: "Move from repeated thinking towards useful action.", duration: 14,
    introduction: "Repeated worry can make a problem feel active even when no new information is available. A useful response is to distinguish between a problem that needs action and uncertainty that cannot be resolved by further thinking.",
    education: [
      { heading: "Notice repetition", body: "If you are asking the same question repeatedly without gaining new information, you may be caught in a worry loop." },
      { heading: "Use a practical question", body: "Ask whether there is a useful action available now. If there is, define it. If not, consider how to return attention to the present." },
      { heading: "Contain rather than fight worry", body: "Writing concerns down or setting aside a brief review period may help prevent them from occupying every moment." }
    ],
    exercise: { title: "Interrupt a worry loop", instructions: ["Write down a recurring worry.", "Identify whether a practical action is currently possible.", "If there is no action to take now, write down when you will review it and redirect your attention to one present activity."] },
    reflection: "What would you do with the time currently spent repeating the same worry?",
    takeaway: "Useful thinking moves towards a decision; repeated worry does not always do so."
  },
  {
    programmeId: "90-day", day: 35, title: "Developing a more supportive inner voice", subtitle: "Practise responding to yourself with fairness and encouragement.", duration: 13,
    introduction: "A supportive inner voice can help you face difficulties without adding unnecessary criticism. It does not excuse mistakes; it helps you learn from them without defining yourself by them.",
    education: [
      { heading: "Self-compassion is practical", body: "It involves recognising difficulty, responding with kindness and remembering that mistakes are part of ordinary human experience." },
      { heading: "Accountability can be kind", body: "You can acknowledge harm, take responsibility and make changes without attacking your entire character." },
      { heading: "Repeated language shapes habits", body: "Practising fairer self-talk can gradually make it easier to approach setbacks constructively." }
    ],
    exercise: { title: "Write a compassionate response", instructions: ["Choose something you have been criticising yourself about.", "Write what you would say to a friend facing the same situation.", "Use that same tone to create a fair and constructive message for yourself."] },
    reflection: "What makes it difficult to treat yourself with the same understanding you offer others?",
    takeaway: "Kindness and personal responsibility can exist together."
  },
  {
    programmeId: "90-day", day: 36, title: "Strengthening your ability to say no", subtitle: "Communicate limits without unnecessary explanation.", duration: 13,
    introduction: "Saying no can feel uncomfortable when you want to help, avoid conflict or meet expectations. Clear and respectful limits can protect your capacity and make commitments more sustainable.",
    education: [
      { heading: "A refusal is not a rejection of a person", body: "You can value a relationship while being unable to accept a particular request." },
      { heading: "Clarity is often kinder", body: "A clear answer can prevent misunderstandings and reduce the pressure of making promises you cannot keep." },
      { heading: "Alternatives are optional", body: "You may offer another time or a smaller contribution if you genuinely want to. You do not have to replace every refusal with a new commitment." }
    ],
    exercise: { title: "Practise a respectful no", instructions: ["Choose a request you might struggle to refuse.", "Write a short response that is clear and respectful.", "Practise saying it without adding several unnecessary apologies or explanations."] },
    reflection: "What are you afraid might happen when you communicate a limit?",
    takeaway: "A respectful no can be an honest way of protecting your time and energy."
  },
  {
    programmeId: "90-day", day: 37, title: "Communicating your needs clearly", subtitle: "Practise explaining what would help you.", duration: 14,
    introduction: "People cannot always know what you need unless you communicate it. Clear requests reduce guesswork and create a better opportunity for understanding.",
    education: [
      { heading: "Be specific", body: "A clear request describes the situation and the change you are asking for rather than relying on hints." },
      { heading: "Use your own perspective", body: "Explaining how something affects you can be less confrontational than making assumptions about another person's intentions." },
      { heading: "Allow a conversation", body: "A request opens communication; it does not guarantee the other person can agree. You can still discuss alternatives." }
    ],
    exercise: { title: "Create a clear request", instructions: ["Identify one need you would like another person to understand.", "Describe the situation and its effect on you.", "Write a specific request using calm, direct language."] },
    reflection: "Which need do you tend to leave unspoken?",
    takeaway: "Clear communication gives others a better chance to understand what would help."
  },
  {
    programmeId: "90-day", day: 38, title: "Listening without preparing your defence", subtitle: "Develop more thoughtful and balanced conversations.", duration: 13,
    introduction: "When a conversation feels uncomfortable, you may focus on preparing your reply rather than understanding what the other person is saying. More deliberate listening can reduce misunderstandings.",
    education: [
      { heading: "Listening is active", body: "It involves attention, curiosity and checking that you have understood the other person's meaning." },
      { heading: "Understanding is not agreement", body: "You can recognise another person's perspective without accepting every claim or changing your own position." },
      { heading: "Questions can slow conflict", body: "A genuine clarifying question can help reveal what someone means instead of relying on assumptions." }
    ],
    exercise: { title: "Practise reflective listening", instructions: ["In your next conversation, give the other person time to finish.", "Summarise what you think they mean before responding.", "Ask one genuine question to check your understanding."] },
    reflection: "What makes it difficult for you to listen when you disagree?",
    takeaway: "Understanding someone else's perspective can improve a conversation without requiring agreement."
  },
  {
    programmeId: "90-day", day: 39, title: "Handling disagreement constructively", subtitle: "Learn to address differences without losing sight of what matters.", duration: 14,
    introduction: "Disagreement is a normal part of relationships. The aim is not to avoid every difference but to express your position while remaining respectful of the other person.",
    education: [
      { heading: "Separate the issue from the person", body: "Focusing on the specific problem reduces the chance that a disagreement becomes an attack on someone's character." },
      { heading: "Choose the right moment", body: "A difficult conversation may go better when both people have enough time and emotional capacity to engage." },
      { heading: "Look for workable outcomes", body: "Not every disagreement needs a perfect solution. Sometimes a clear understanding or practical compromise is enough." }
    ],
    exercise: { title: "Plan a difficult conversation", instructions: ["Describe the issue in one neutral sentence.", "Write down what matters most to you and what the other person may care about.", "Identify the outcome you would consider workable."] },
    reflection: "When disagreement arises, what do you most want to protect: being understood, being right, the relationship or a practical outcome?",
    takeaway: "You can stand by your position while making room for a respectful conversation."
  },
  {
    programmeId: "90-day", day: 40, title: "Building confidence through small actions", subtitle: "Use manageable steps to strengthen self-trust.", duration: 13,
    introduction: "Confidence can grow when you repeatedly take actions that matter to you. The actions do not need to be impressive; they need to be realistic enough to practise.",
    education: [
      { heading: "Experience builds evidence", body: "Completing a manageable action gives you information about what you can do and what you may need to adjust." },
      { heading: "Small is not insignificant", body: "A step that feels achievable is more useful than a dramatic plan that repeatedly gets postponed." },
      { heading: "Review effort as well as outcome", body: "You can learn from an attempt even when the result is not what you hoped for." }
    ],
    exercise: { title: "Choose a confidence-building action", instructions: ["Identify something you have been putting off because you feel uncertain.", "Break it into a step that takes fifteen minutes or less.", "Decide when you will attempt it and how you will recognise the effort."] },
    reflection: "What small action would help you trust yourself a little more?",
    takeaway: "Confidence grows through evidence created by taking action."
  },
  {
    programmeId: "90-day", day: 41, title: "Making decisions with greater clarity", subtitle: "Reduce the pressure of trying to find a perfect choice.", duration: 14,
    introduction: "Some decisions feel difficult because you are trying to guarantee the outcome. A more practical approach is to identify what matters, consider realistic options and decide what information is sufficient.",
    education: [
      { heading: "Perfect certainty is rare", body: "Many everyday decisions involve incomplete information and trade-offs." },
      { heading: "Use relevant criteria", body: "A decision becomes clearer when you identify the factors that matter most rather than considering every possible detail." },
      { heading: "A decision can be reviewed", body: "Where circumstances allow, you can make a reasonable choice, observe the result and adjust if necessary." }
    ],
    exercise: { title: "Work through a decision", instructions: ["Write down a decision you are facing.", "Identify your two or three most important criteria.", "Compare realistic options and choose the next step that best fits those criteria."] },
    reflection: "What makes you hesitate most: fear of mistakes, other people's opinions or uncertainty about the outcome?",
    takeaway: "A considered decision does not need to be a guaranteed decision."
  },
  {
    programmeId: "90-day", day: 42, title: "Creating routines that support you", subtitle: "Build practical habits around the life you actually have.", duration: 13,
    introduction: "Routines can reduce the effort involved in everyday decisions. The most useful routines are not necessarily ambitious; they are simple enough to fit around your real responsibilities.",
    education: [
      { heading: "Consistency grows through repetition", body: "Repeating an action in a familiar context can make it easier to remember and begin." },
      { heading: "Reduce the starting effort", body: "Preparing what you need in advance or linking a new action to an existing routine can make it more accessible." },
      { heading: "Design for ordinary days", body: "A routine should remain possible when you are busy or tired. A smaller version is better than an all-or-nothing rule." }
    ],
    exercise: { title: "Design a supportive routine", instructions: ["Choose one action that would support your wellbeing.", "Attach it to something you already do regularly.", "Create a smaller version for days when your time or energy is limited."] },
    reflection: "What tends to interrupt routines, and how could you make yours more flexible?",
    takeaway: "A sustainable routine is designed for real life, not ideal circumstances."
  },
  {
    programmeId: "90-day", day: 43, title: "Reducing friction around helpful habits", subtitle: "Make positive actions easier to begin.", duration: 12,
    introduction: "Sometimes you know what would help but still struggle to begin. The difficulty may lie less in motivation and more in the practical effort required to get started.",
    education: [
      { heading: "Small obstacles add up", body: "Searching for equipment, deciding when to start or facing a cluttered space can make an action feel more demanding." },
      { heading: "Preparation changes the starting point", body: "Making an action visible and preparing what you need can reduce the number of decisions involved." },
      { heading: "Make the helpful choice convenient", body: "A small adjustment to your surroundings can support a behaviour without relying entirely on willpower." }
    ],
    exercise: { title: "Remove one obstacle", instructions: ["Choose a helpful habit you struggle to begin.", "Identify the practical obstacle that most often gets in the way.", "Change your environment or preparation to make starting easier."] },
    reflection: "What could you arrange today that would make tomorrow's helpful action simpler?",
    takeaway: "Make the action easier before expecting yourself to become more motivated."
  },
  {
    programmeId: "90-day", day: 44, title: "Managing frustration more constructively", subtitle: "Turn irritation into information and considered action.", duration: 13,
    introduction: "Frustration often appears when something important is blocked, delayed or outside your control. It can be useful information, but acting while highly irritated may create additional problems.",
    education: [
      { heading: "Find the blocked need", body: "Ask whether the frustration relates to fairness, progress, time, control or feeling understood." },
      { heading: "Separate the problem from the reaction", body: "You can acknowledge irritation while choosing not to express it in a way that damages a relationship or situation." },
      { heading: "Look for the next workable step", body: "Some problems need a conversation, others need a practical adjustment, and some require accepting a limit." }
    ],
    exercise: { title: "Translate frustration into action", instructions: ["Identify a recent source of frustration.", "Write down what you wanted to happen and what blocked it.", "Choose a constructive next step that addresses the actual issue."] },
    reflection: "What does frustration usually tell you is important or missing?",
    takeaway: "Frustration can become useful when you understand what it is pointing towards."
  },
  {
    programmeId: "90-day", day: 45, title: "Working through disappointment", subtitle: "Respond to unmet expectations without dismissing your feelings.", duration: 13,
    introduction: "Disappointment can arise when something important does not happen as hoped. Trying to ignore it may leave the experience unresolved, while dwelling on it can make it harder to move forward.",
    education: [
      { heading: "Acknowledge what mattered", body: "Disappointment often reflects an expectation, hope or investment that was meaningful to you." },
      { heading: "Separate the outcome from your identity", body: "An unsuccessful result does not define your worth or determine what you can achieve in the future." },
      { heading: "Recovery includes learning", body: "After allowing space for the feeling, consider what the experience can teach you and what you need next." }
    ],
    exercise: { title: "Respond to a disappointment", instructions: ["Write down what you hoped would happen.", "Acknowledge what you feel and why the outcome mattered.", "Identify one lesson or supportive next step without rushing yourself to feel positive."] },
    reflection: "What do you need most after a disappointment: time, understanding, perspective or practical action?",
    takeaway: "You can recognise disappointment while keeping your future possibilities open."
  },
  {
    programmeId: "90-day", day: 46, title: "Approaching difficult tasks", subtitle: "Break avoidance into manageable beginnings.", duration: 13,
    introduction: "Avoiding a difficult task can provide short-term relief, but the task may continue to occupy your attention. A smaller beginning can make it easier to move from thinking into action.",
    education: [
      { heading: "Avoidance has a short-term benefit", body: "Putting something off can temporarily reduce discomfort, which may make avoidance more likely next time." },
      { heading: "The task may feel larger than it is", body: "Unclear steps and imagined difficulties can make a task appear more overwhelming than its first action actually is." },
      { heading: "Start with a defined action", body: "A small, specific beginning reduces the need to solve the whole problem before making progress." }
    ],
    exercise: { title: "Create a five-minute start", instructions: ["Choose one task you have been avoiding.", "Describe the very first physical action needed to begin.", "Set aside five minutes to do only that first step."] },
    reflection: "What feeling or assumption most often leads you to postpone this task?",
    takeaway: "You do not need to finish a difficult task to benefit from beginning it."
  },
  {
    programmeId: "90-day", day: 47, title: "Strengthening your problem-solving approach", subtitle: "Move from feeling stuck towards practical options.", duration: 14,
    introduction: "When a problem feels complicated, it can be tempting to think about every possible consequence at once. A structured approach helps separate the problem, the available options and the next action.",
    education: [
      { heading: "Define the real problem", body: "A clear description focuses on what needs to change rather than on blame or broad statements such as everything is going wrong." },
      { heading: "Generate more than one option", body: "The first idea is not always the most practical. Considering alternatives creates room for flexibility." },
      { heading: "Test and review", body: "A small trial can provide information about whether a proposed solution works before you commit to a larger change." }
    ],
    exercise: { title: "Use a simple problem-solving plan", instructions: ["Describe one problem in a single clear sentence.", "Write down at least three possible responses.", "Choose one realistic option and identify how you will review its effect."] },
    reflection: "What changes when you focus on the part of a problem that can be acted on?",
    takeaway: "A clear problem and a small experiment can be more useful than endless analysis."
  },
  {
    programmeId: "90-day", day: 48, title: "Practising flexibility when plans change", subtitle: "Respond to disruption without abandoning your priorities.", duration: 13,
    introduction: "Unexpected changes can disrupt even a well-planned day. Flexibility is the ability to adjust your approach while keeping sight of what matters.",
    education: [
      { heading: "Plans are guides, not guarantees", body: "A plan provides direction, but it cannot predict every interruption or change in circumstances." },
      { heading: "Protect the essential", body: "When plans change, identify what genuinely needs to happen and what can be reduced, postponed or removed." },
      { heading: "Adjust without self-criticism", body: "Changing a plan is not necessarily a failure. It can be a sensible response to new information." }
    ],
    exercise: { title: "Create a flexible version", instructions: ["Choose a routine or plan that is sometimes disrupted.", "Identify its essential element.", "Create a reduced version that remains useful on a difficult day."] },
    reflection: "How do you usually speak to yourself when a plan does not go as expected?",
    takeaway: "Flexibility helps you stay connected to your priorities when circumstances change."
  },
  {
    programmeId: "90-day", day: 49, title: "Building resilience through recovery", subtitle: "Understand how you regain balance after demanding experiences.", duration: 14,
    introduction: "Resilience is not about never struggling. It includes recognising difficulty, using support, recovering where possible and adapting when circumstances do not go to plan.",
    education: [
      { heading: "Resilience includes recovery", body: "The ability to pause, seek support and restore energy is part of responding effectively to pressure." },
      { heading: "Different situations need different resources", body: "A demanding work period, a personal disappointment and a major life change may require different forms of support." },
      { heading: "Previous experience can guide you", body: "Remembering what has helped in the past can give you a starting point when facing a new challenge." }
    ],
    exercise: { title: "Create a recovery plan", instructions: ["Recall a difficult period you have come through.", "List the actions, people or conditions that helped.", "Choose three resources you could draw on during a future demanding period."] },
    reflection: "What does recovery look like for you when you have been under pressure?",
    takeaway: "Resilience grows when you recognise and use the resources that help you recover."
  },
  {
    programmeId: "90-day", day: 50, title: "Developing self-trust", subtitle: "Strengthen confidence in your ability to make and review choices.", duration: 13,
    introduction: "Self-trust grows when your actions and decisions become more consistent with what matters to you. It also involves recognising that you can correct course when something does not work.",
    education: [
      { heading: "Trust is built through experience", body: "Keeping realistic commitments to yourself provides evidence that you can follow through." },
      { heading: "Honesty matters more than perfection", body: "Being honest about what you can manage is more helpful than making promises that depend on ideal circumstances." },
      { heading: "Adjustment is part of trust", body: "Changing an approach after learning something new is a sign of responsiveness, not weakness." }
    ],
    exercise: { title: "Make one realistic commitment", instructions: ["Choose a small action that matters to you.", "Set a clear and realistic time to do it.", "Afterwards, record what helped you follow through or what needs adjusting."] },
    reflection: "What kind of promise to yourself would be meaningful and realistic right now?",
    takeaway: "Self-trust develops through honest commitments and thoughtful follow-through."
  },
  {
    programmeId: "90-day", day: 51, title: "Strengthening supportive relationships", subtitle: "Practise the small behaviours that build connection.", duration: 13,
    introduction: "Supportive relationships are strengthened through repeated experiences of attention, reliability and respect. You do not need to have perfect conversations to build a stronger connection.",
    education: [
      { heading: "Reliability builds trust", body: "Following through on reasonable commitments helps people feel that they can depend on one another." },
      { heading: "Interest strengthens connection", body: "Remembering details, asking thoughtful questions and making time can communicate that a relationship matters." },
      { heading: "Mutuality matters", body: "Healthy connection allows both people to offer support and express their own needs." }
    ],
    exercise: { title: "Invest in one relationship", instructions: ["Choose someone whose relationship matters to you.", "Think of one small gesture that would show genuine interest or appreciation.", "Make space for that gesture without expecting an immediate return."] },
    reflection: "Which small behaviour helps you feel most valued in a relationship?",
    takeaway: "Strong connections are often built through ordinary, repeated acts of consideration."
  },
  {
    programmeId: "90-day", day: 52, title: "Asking for help with confidence", subtitle: "Make support easier to request and receive.", duration: 13,
    introduction: "Asking for help can feel uncomfortable, especially if you are used to managing things independently. A clear request can make it easier for another person to understand what would genuinely help.",
    education: [
      { heading: "Support is a resource", body: "People often manage demanding situations more effectively when they can draw on practical or emotional support." },
      { heading: "Specific requests are easier to answer", body: "Explaining what you need, when you need it and what is involved gives someone a clearer opportunity to respond." },
      { heading: "Receiving help is not losing independence", body: "Support can be part of managing responsibilities rather than evidence that you cannot manage them." }
    ],
    exercise: { title: "Practise asking", instructions: ["Identify one area where some support would make a difference.", "Decide what specific help would be useful.", "Write a simple request that gives the other person room to respond honestly."] },
    reflection: "What belief makes it difficult for you to ask someone for support?",
    takeaway: "A clear request gives support a chance to become practical."
  },
  {
    programmeId: "90-day", day: 53, title: "Managing expectations in relationships", subtitle: "Create more realistic and open agreements.", duration: 14,
    introduction: "Misunderstandings often arise when people assume they share the same expectations. Talking about responsibilities, time and communication can prevent avoidable frustration.",
    education: [
      { heading: "Unspoken expectations create uncertainty", body: "People may have different assumptions about what has been agreed, what is fair and what each person can reasonably provide." },
      { heading: "Agreements need to be realistic", body: "A useful agreement reflects the actual time, energy and circumstances of everyone involved." },
      { heading: "Review when circumstances change", body: "An arrangement that once worked may need updating when responsibilities or resources change." }
    ],
    exercise: { title: "Clarify an expectation", instructions: ["Identify a recurring area of misunderstanding.", "Write down what you expect and what you think the other person expects.", "Prepare one neutral question that could help clarify the arrangement."] },
    reflection: "Where could a conversation replace an assumption?",
    takeaway: "Clear expectations reduce guesswork and make cooperation easier."
  },
  {
    programmeId: "90-day", day: 54, title: "Finding balance between giving and receiving", subtitle: "Consider whether your relationships allow mutual care.", duration: 13,
    introduction: "Giving support can be meaningful, but relationships can become exhausting when one person consistently carries most of the responsibility. Balance does not require exact equality in every moment.",
    education: [
      { heading: "Support changes over time", body: "One person may need more help during a particular period. What matters is whether the relationship can adapt over time." },
      { heading: "Your needs remain relevant", body: "Being caring does not mean ignoring your own capacity, preferences or need for support." },
      { heading: "Mutual care can take different forms", body: "People may contribute through practical help, listening, encouragement, reliability or shared responsibility." }
    ],
    exercise: { title: "Review your balance", instructions: ["Think of a relationship where you give significant support.", "Consider whether you can express your own needs comfortably.", "Identify one respectful way to create more balance if it is needed."] },
    reflection: "Do you find it easier to offer help than to receive it?",
    takeaway: "Healthy care includes recognising the needs and capacity of everyone involved."
  },
  {
    programmeId: "90-day", day: 55, title: "Responding to criticism", subtitle: "Separate useful feedback from personal attack.", duration: 14,
    introduction: "Criticism can be uncomfortable, even when it contains something useful. Learning to consider feedback without automatically accepting or rejecting it can help protect confidence and support growth.",
    education: [
      { heading: "Feedback is information to examine", body: "Consider whether the feedback is specific, relevant and based on something that can be understood or checked." },
      { heading: "Delivery and content are different", body: "Someone may communicate a useful point poorly, or communicate an unfair judgement confidently. Examine the substance separately from the tone." },
      { heading: "You can choose your response", body: "You may accept a useful point, ask for clarification or decide that a comment is not a fair assessment." }
    ],
    exercise: { title: "Review feedback fairly", instructions: ["Recall a piece of criticism that affected you.", "Separate the specific information from the emotional impact.", "Decide whether there is anything useful to learn or whether a boundary is needed."] },
    reflection: "What kind of criticism is hardest for you to hear, and why?",
    takeaway: "You can consider feedback without allowing it to define your worth."
  },
  {
    programmeId: "90-day", day: 56, title: "Learning from mistakes without getting stuck", subtitle: "Turn errors into useful information for next time.", duration: 13,
    introduction: "Mistakes can bring embarrassment, frustration or regret. A constructive review helps you understand what happened and decide what to do differently without repeatedly punishing yourself.",
    education: [
      { heading: "Responsibility is specific", body: "Focus on the action, decision or circumstance that needs attention rather than making sweeping judgements about yourself." },
      { heading: "Learning requires curiosity", body: "Ask what information was missing, what assumptions were made and what could be changed next time." },
      { heading: "Repair may be part of learning", body: "Where someone else has been affected, a sincere apology or practical repair can be an important next step." }
    ],
    exercise: { title: "Complete a learning review", instructions: ["Describe a mistake without using insulting language about yourself.", "Identify what contributed to it and what you have learned.", "Write down one practical adjustment for the future."] },
    reflection: "What would it look like to take responsibility without continuing to punish yourself?",
    takeaway: "A mistake can become a source of learning when you respond with honesty and perspective."
  },
  {
    programmeId: "90-day", day: 57, title: "Preparing for emotionally demanding situations", subtitle: "Plan how to support yourself before a difficult moment.", duration: 14,
    introduction: "Some situations are predictably demanding: difficult meetings, family conversations, busy periods or important decisions. Preparing in advance can help you feel more organised and supported.",
    education: [
      { heading: "Preparation reduces avoidable pressure", body: "Knowing your priorities, practical needs and possible responses can reduce the number of decisions you face in the moment." },
      { heading: "Plan for your limits", body: "Consider how much time and energy the situation may require and what recovery might be needed afterwards." },
      { heading: "Keep the plan flexible", body: "Preparation is not a guarantee of a particular outcome. It gives you options when circumstances develop differently." }
    ],
    exercise: { title: "Create a preparation plan", instructions: ["Choose an upcoming situation that may feel demanding.", "Write down what matters most and what you can reasonably control.", "Identify a helpful response, a boundary and a recovery activity."] },
    reflection: "What preparation would make this situation feel more manageable?",
    takeaway: "A flexible plan can help you enter demanding situations with greater clarity."
  },
  {
    programmeId: "90-day", day: 58, title: "Practising acceptance where control is limited", subtitle: "Distinguish acceptance from giving up.", duration: 14,
    introduction: "Some circumstances cannot be changed immediately, even when you strongly wish they could. Acceptance means recognising the current reality so that you can decide how best to respond.",
    education: [
      { heading: "Acceptance is not approval", body: "You can acknowledge that something is happening without believing it is fair or desirable." },
      { heading: "Resistance can use energy", body: "Repeatedly arguing with an unchangeable fact can add strain without changing the situation." },
      { heading: "Choice remains possible", body: "Even when you cannot change the circumstance, you may be able to choose your next action, seek support or protect a personal boundary." }
    ],
    exercise: { title: "Separate reality from response", instructions: ["Write down a situation you cannot currently change.", "Describe the facts without adding judgement.", "Identify one response that remains within your control."] },
    reflection: "What might become possible if you stopped using energy to fight what cannot change today?",
    takeaway: "Acceptance can help you direct your energy towards the choices that remain."
  },
  {
    programmeId: "90-day", day: 59, title: "Developing a personal resilience toolkit", subtitle: "Bring together strategies that genuinely help you.", duration: 14,
    introduction: "There is no single technique that works in every situation. A personal toolkit gives you several options so you can respond according to the kind of challenge you are facing.",
    education: [
      { heading: "Different tools serve different purposes", body: "A pause may help with a strong emotion, planning may help with uncertainty, and connection may help when you feel isolated." },
      { heading: "Use tools that fit the moment", body: "A strategy should be appropriate to the problem rather than used automatically in every situation." },
      { heading: "Keep learning from experience", body: "Reviewing what helps and what does not allows your toolkit to develop as your circumstances change." }
    ],
    exercise: { title: "Build your toolkit", instructions: ["Choose one strategy for emotional pressure, one for practical problems and one for connection.", "Write down when each strategy is most useful.", "Keep the three strategies somewhere you can find them easily."] },
    reflection: "Which strategy has made the biggest difference to how you handle everyday pressure?",
    takeaway: "A flexible set of personal tools is more useful than relying on one perfect technique."
  },
  {
    programmeId: "90-day", day: 60, title: "Reviewing the skills you have developed", subtitle: "Recognise what is becoming more familiar and what needs practice.", duration: 15,
    introduction: "The second stage has focused on practising practical skills. Today is an opportunity to notice what has become easier, what remains challenging and which strategies deserve more attention.",
    education: [
      { heading: "Practice is not always linear", body: "Some skills become familiar quickly, while others need repeated attention or a different approach." },
      { heading: "Notice real-life evidence", body: "Look for moments when you paused, communicated clearly, adjusted a plan or responded more fairly to yourself." },
      { heading: "Choose what to carry forward", body: "The next stage will focus on using these skills in everyday circumstances and making them sustainable." }
    ],
    exercise: { title: "Your skills review", instructions: ["Review your work from Days 31–59.", "Choose three skills that have been useful and one that needs more practice.", "Identify a real situation where you can apply one of your strongest skills this week."] },
    reflection: "Which skill has changed the way you approach a difficult moment, even slightly?",
    takeaway: "Progress becomes more durable when you notice it and continue practising."
  },

  // STAGE 3 — APPLYING CHANGE IN EVERYDAY LIFE (DAYS 61–90)

  {
    programmeId: "90-day", day: 61, title: "Applying your skills to a busy day", subtitle: "Use wellbeing strategies when time and energy are limited.", duration: 13,
    introduction: "It is often easier to practise wellbeing skills when life is quiet. The real challenge is using them during ordinary busy days, when responsibilities compete for attention.",
    education: [
      { heading: "Keep the essential actions", body: "A demanding day may require a smaller routine, but it does not have to mean abandoning every supportive habit." },
      { heading: "Use brief opportunities", body: "A short pause, a realistic priority list or a simple check-in can be more practical than waiting for ideal conditions." },
      { heading: "Reduce unnecessary demands", body: "Busy periods are a good time to review what can be postponed, simplified or shared." }
    ],
    exercise: { title: "Design a busy-day plan", instructions: ["Choose three essentials that support your wellbeing during a demanding day.", "Create a brief version of each that fits limited time.", "Identify one non-essential demand you could postpone if needed."] },
    reflection: "What tends to disappear from your routine when life becomes busy?",
    takeaway: "A smaller supportive routine can help you maintain balance during demanding periods."
  },
  {
    programmeId: "90-day", day: 62, title: "Managing pressure at work or during responsibilities", subtitle: "Apply practical skills to demanding tasks and expectations.", duration: 14,
    introduction: "Work and daily responsibilities can create pressure through deadlines, competing priorities and other people's expectations. A considered approach can help you focus on what is manageable.",
    education: [
      { heading: "Clarify the priority", body: "When several tasks compete, establish which genuinely needs attention first and what can wait." },
      { heading: "Communicate capacity early", body: "Explaining constraints before a deadline becomes unmanageable can create opportunities to adjust expectations." },
      { heading: "Create transitions", body: "A brief pause between responsibilities can help you shift attention instead of carrying one task's tension into the next." }
    ],
    exercise: { title: "Plan a pressure point", instructions: ["Identify one recurring source of work or responsibility pressure.", "Write down what needs prioritising and what may need clarification.", "Plan one short transition or recovery moment around that task."] },
    reflection: "Which pressure could be reduced through clearer priorities or communication?",
    takeaway: "You can respond to pressure more effectively when priorities and capacity are visible."
  },
  {
    programmeId: "90-day", day: 63, title: "Creating calmer transitions", subtitle: "Give yourself time to move between different parts of the day.", duration: 12,
    introduction: "Moving directly from one demand to another can leave little opportunity to reset. Transitions help you change focus and avoid carrying every previous responsibility into the next activity.",
    education: [
      { heading: "Transitions support attention", body: "A deliberate pause can help your mind recognise that one activity has ended and another is beginning." },
      { heading: "Keep transitions realistic", body: "A transition may be a minute of quiet, a short walk, tidying a workspace or writing down the next task." },
      { heading: "Use natural stopping points", body: "Finishing a task, arriving home or ending a meeting can become reminders to reset." }
    ],
    exercise: { title: "Create one transition ritual", instructions: ["Choose two activities between which you often feel rushed.", "Design a transition that takes no more than five minutes.", "Try it once and notice whether it helps you arrive at the next activity more deliberately."] },
    reflection: "Which transition in your day would benefit most from a little breathing space?",
    takeaway: "A short transition can help you move through the day with greater intention."
  },
  {
    programmeId: "90-day", day: 64, title: "Bringing balance into your relationships", subtitle: "Use communication and boundaries in everyday interactions.", duration: 14,
    introduction: "Relationships are shaped by ordinary interactions as much as major conversations. Applying what you have learned means noticing your capacity, expressing needs and making room for mutual understanding.",
    education: [
      { heading: "Small conversations matter", body: "Clarifying a plan, expressing appreciation or raising a minor concern can prevent pressure from accumulating." },
      { heading: "Boundaries need consistency", body: "A limit is more useful when it is communicated clearly and followed by actions that reflect it." },
      { heading: "Stay open to adjustment", body: "Healthy arrangements may need to change as people's responsibilities and circumstances develop." }
    ],
    exercise: { title: "Make one relationship adjustment", instructions: ["Choose a recurring interaction you would like to improve.", "Identify the need or boundary involved.", "Take one small step towards a clearer, more balanced arrangement."] },
    reflection: "What would a more balanced relationship look like in everyday practice?",
    takeaway: "Healthy relationships grow through clear communication and repeated consideration."
  },
  {
    programmeId: "90-day", day: 65, title: "Responding thoughtfully to family pressures", subtitle: "Balance care, responsibility and your own capacity.", duration: 14,
    introduction: "Family responsibilities can be meaningful and demanding at the same time. Different needs, expectations and routines may create tension, especially when everyone is under pressure.",
    education: [
      { heading: "Care does not remove personal limits", body: "You can care deeply about family members while recognising that your time and energy are finite." },
      { heading: "Clarify responsibilities", body: "Unspoken assumptions about who will do what can create frustration. Clearer agreements may reduce unnecessary tension." },
      { heading: "Make room for your own needs", body: "Your wellbeing is part of the wider family picture, not something that must always come last." }
    ],
    exercise: { title: "Review one family pressure", instructions: ["Identify a recurring family responsibility that feels demanding.", "Write down what you currently carry and what might be shared or clarified.", "Choose a respectful conversation or adjustment that could help."] },
    reflection: "Where could greater clarity or shared responsibility reduce pressure?",
    takeaway: "Caring for others is more sustainable when your own capacity is included."
  },
  {
    programmeId: "90-day", day: 66, title: "Handling unexpected setbacks", subtitle: "Use your skills when progress is interrupted.", duration: 13,
    introduction: "A setback can disrupt routines and affect confidence. Rather than treating it as proof that nothing has changed, use it as an opportunity to understand what support is needed now.",
    education: [
      { heading: "Setbacks are part of change", body: "Progress often involves adjustments, pauses and periods when circumstances make routines harder." },
      { heading: "Avoid all-or-nothing thinking", body: "Missing one action does not erase previous effort or require you to start again from nothing." },
      { heading: "Return through a small step", body: "A manageable next action can restore direction without creating additional pressure." }
    ],
    exercise: { title: "Create a setback response", instructions: ["Think of a routine or goal that has been interrupted.", "Identify what changed and what you learned.", "Choose the smallest useful action that would help you reconnect with it."] },
    reflection: "What do you usually tell yourself when progress does not go as planned?",
    takeaway: "You can return to a helpful direction without judging the interruption."
  },
  {
    programmeId: "90-day", day: 67, title: "Living with periods of uncertainty", subtitle: "Keep meaningful action possible when answers are unavailable.", duration: 14,
    introduction: "Uncertainty may remain even after you have considered your options. The challenge is to continue living according to your priorities without requiring every question to be answered first.",
    education: [
      { heading: "Uncertainty is part of life", body: "Many important areas involve changing circumstances and incomplete information." },
      { heading: "Focus on the next available step", body: "You may not know the final outcome, but you can often identify what is useful today." },
      { heading: "Make room for changing information", body: "A flexible approach allows you to update your plans when circumstances become clearer." }
    ],
    exercise: { title: "Choose action despite uncertainty", instructions: ["Write down one unresolved question that is occupying your attention.", "Identify what remains useful regardless of the eventual outcome.", "Choose one action you can take without needing the final answer."] },
    reflection: "What meaningful activity have you postponed while waiting for certainty?",
    takeaway: "You can keep moving in a considered direction while some answers remain unknown."
  },
  {
    programmeId: "90-day", day: 68, title: "Making room for enjoyment", subtitle: "Include activities that make life feel rewarding.", duration: 12,
    introduction: "Wellbeing is not only about reducing pressure or managing difficult experiences. Enjoyment, curiosity and pleasure also deserve space in a balanced life.",
    education: [
      { heading: "Enjoyment supports balance", body: "Activities that feel engaging or rewarding can provide a valuable counterweight to responsibilities." },
      { heading: "Small moments are worthwhile", body: "You do not need a major event or a large amount of free time to experience enjoyment." },
      { heading: "Notice what genuinely interests you", body: "Choose activities because they matter to you, not because they look productive or impressive to someone else." }
    ],
    exercise: { title: "Plan a moment of enjoyment", instructions: ["List three simple activities you genuinely enjoy.", "Choose one that fits your current circumstances.", "Give it a place in your week without turning it into another performance target."] },
    reflection: "What enjoyable activity has gradually disappeared from your routine?",
    takeaway: "Enjoyment is a worthwhile part of a balanced life, not something you must earn."
  },
  {
    programmeId: "90-day", day: 69, title: "Protecting time for recovery", subtitle: "Make rest a realistic part of your schedule.", duration: 13,
    introduction: "Recovery is easier to overlook when responsibilities feel endless. Planning time to rest can help prevent every available moment from becoming another opportunity to complete a task.",
    education: [
      { heading: "Rest supports ongoing capacity", body: "Recovery helps you maintain attention, energy and the ability to respond to everyday demands." },
      { heading: "Rest needs protection", body: "Without a clear place in your routine, rest can repeatedly be displaced by tasks that appear more urgent." },
      { heading: "Choose restorative activities", body: "Rest may involve quiet, sleep, movement, social connection or a break from decision-making, depending on what you need." }
    ],
    exercise: { title: "Protect a recovery period", instructions: ["Choose a realistic period for recovery in the coming week.", "Decide what activity would genuinely help you restore energy.", "Identify one boundary that would protect that time."] },
    reflection: "What usually competes with the time you need to recover?",
    takeaway: "Rest becomes more reliable when it is treated as a real part of your routine."
  },
  {
    programmeId: "90-day", day: 70, title: "Reviewing your priorities as life changes", subtitle: "Keep your plans aligned with your current circumstances.", duration: 13,
    introduction: "Priorities are not fixed forever. Changes in work, family, health, relationships or personal ambitions can alter what deserves your attention.",
    education: [
      { heading: "Old priorities may need updating", body: "A commitment that once made sense may no longer fit your current responsibilities or values." },
      { heading: "Review without judgement", body: "Changing direction does not mean previous choices were wrong. It may simply reflect new information." },
      { heading: "Make deliberate trade-offs", body: "Choosing one priority often means giving less attention to something else. Recognising that trade-off can reduce unrealistic expectations." }
    ],
    exercise: { title: "Refresh your priorities", instructions: ["List the five things currently taking most of your time and attention.", "Compare them with the values you identified earlier.", "Choose one area where you would like to make a small adjustment."] },
    reflection: "Which priority deserves more attention in your life at this stage?",
    takeaway: "Your priorities should reflect the life you are living now, not only the life you planned previously."
  },
  {
    programmeId: "90-day", day: 71, title: "Using your values in difficult decisions", subtitle: "Let what matters guide your response under pressure.", duration: 14,
    introduction: "It is easier to remember your values when life is calm. Applying them during a difficult decision can help you act with greater consistency, even when the outcome is uncertain.",
    education: [
      { heading: "Values guide behaviour", body: "A value such as honesty can influence how you communicate, while fairness can influence how you approach a disagreement." },
      { heading: "Values can compete", body: "You may need to balance responsibility with rest, or kindness with a necessary boundary." },
      { heading: "Choose a workable expression", body: "You do not have to satisfy every value perfectly. Consider which principles matter most in the situation and how to express them realistically." }
    ],
    exercise: { title: "Make a values-led choice", instructions: ["Choose a current decision or difficult situation.", "Identify the values involved.", "Write down one response that reflects those values while recognising practical limits."] },
    reflection: "When pressure rises, which personal value do you most want to remember?",
    takeaway: "Values can help you choose a direction even when a situation has no perfect answer."
  },
  {
    programmeId: "90-day", day: 72, title: "Building a healthier relationship with achievement", subtitle: "Recognise progress without making worth depend on results.", duration: 13,
    introduction: "Achievement can provide satisfaction and direction, but it can become exhausting when every outcome feels like a judgement of your worth. A balanced approach recognises effort, learning and personal meaning.",
    education: [
      { heading: "Results are only part of the picture", body: "Circumstances, resources, timing and other people's decisions can influence outcomes beyond your control." },
      { heading: "Effort can still be meaningful", body: "Thoughtful effort, learning and persistence have value even when a result is delayed or different from what you hoped." },
      { heading: "Rest belongs alongside ambition", body: "Sustainable achievement allows room for recovery, relationships and other important parts of life." }
    ],
    exercise: { title: "Redefine a success measure", instructions: ["Choose an area where you place pressure on yourself to achieve.", "Write down what success currently means to you.", "Add two measures that include learning, balance or the quality of your effort."] },
    reflection: "What would change if achievement became one part of your identity rather than its measure?",
    takeaway: "You can pursue meaningful goals without making your value depend on every result."
  },
  {
    programmeId: "90-day", day: 73, title: "Responding to difficult conversations", subtitle: "Prepare to communicate calmly when something matters.", duration: 14,
    introduction: "Important conversations can bring uncertainty, emotion and fear of being misunderstood. Preparation can help you express what matters while remaining open to the other person's perspective.",
    education: [
      { heading: "Know your purpose", body: "Before beginning, identify whether you want to explain, understand, request a change or agree a practical next step." },
      { heading: "Keep the issue specific", body: "Discussing one clear concern is often more productive than bringing every past frustration into the conversation." },
      { heading: "Allow space for response", body: "A conversation is an exchange. You can communicate clearly while allowing the other person time to explain their perspective." }
    ],
    exercise: { title: "Prepare your conversation", instructions: ["Write down the main point you need to communicate.", "Describe how the situation affects you without making assumptions about intentions.", "Prepare one question that invites the other person to share their perspective."] },
    reflection: "What would help you remain clear and respectful if the conversation becomes uncomfortable?",
    takeaway: "Preparation can help you stay focused on what matters during an important conversation."
  },
  {
    programmeId: "90-day", day: 74, title: "Managing the pressure to please everyone", subtitle: "Balance consideration for others with your own needs.", duration: 13,
    introduction: "Wanting people to be happy with you is understandable, but trying to avoid every disappointment can lead to overcommitment and resentment. Healthy relationships allow for differences and limits.",
    education: [
      { heading: "Approval cannot be guaranteed", body: "Different people have different preferences, expectations and reactions. You cannot control every opinion." },
      { heading: "Consideration is not self-erasure", body: "You can take another person's feelings seriously without automatically putting your own needs aside." },
      { heading: "Discomfort can be tolerated", body: "Someone may be disappointed by a reasonable boundary. That feeling does not automatically mean you have done something wrong." }
    ],
    exercise: { title: "Choose a balanced response", instructions: ["Identify a situation where you feel pressure to please someone.", "Write down what you genuinely want and what the other person may need.", "Create a response that is considerate without making an unrealistic promise."] },
    reflection: "Whose approval has the greatest influence on your decisions?",
    takeaway: "You can be thoughtful towards others without making everyone else's approval your responsibility."
  },
  {
    programmeId: "90-day", day: 75, title: "Finding perspective during a hard week", subtitle: "Look at difficulties without allowing them to define everything.", duration: 13,
    introduction: "A difficult week can make problems feel permanent and all-encompassing. Perspective does not mean minimising what is hard; it means remembering that one period is not the whole story.",
    education: [
      { heading: "Attention narrows under pressure", body: "When you are stressed, difficult events can occupy more attention than positive or neutral experiences." },
      { heading: "A wider view can be fairer", body: "Consider what is difficult, what remains steady and what has helped you cope." },
      { heading: "Perspective supports next steps", body: "A balanced view can help you decide what needs action and what may become easier with time or support." }
    ],
    exercise: { title: "Widen the picture", instructions: ["Write down the three things that have felt hardest this week.", "Add three things that have remained steady or gone reasonably well.", "Identify one action that could make the next week a little easier."] },
    reflection: "What tends to disappear from your attention when you are having a difficult time?",
    takeaway: "A fair picture includes difficulties as well as the resources and experiences that remain."
  },
  {
    programmeId: "90-day", day: 76, title: "Strengthening your ability to adapt", subtitle: "Use flexibility when circumstances do not match your plans.", duration: 13,
    introduction: "Adaptability involves adjusting your approach while staying connected to your priorities. It can help when a plan becomes unrealistic or a new responsibility changes what is possible.",
    education: [
      { heading: "Adaptation is active", body: "Rather than simply accepting every change, consider what needs to be adjusted and what can remain important." },
      { heading: "Keep the purpose, change the method", body: "You may be able to preserve the intention behind a goal while changing its timing, scale or approach." },
      { heading: "Review what works", body: "Adaptation improves when you observe the effect of changes and make further adjustments based on experience." }
    ],
    exercise: { title: "Adapt one current plan", instructions: ["Choose a plan that no longer fits your circumstances.", "Identify the purpose that still matters.", "Create a revised version that is more realistic now."] },
    reflection: "Where have you been holding on to a method that no longer works?",
    takeaway: "You can remain committed to what matters while changing how you pursue it."
  },
  {
    programmeId: "90-day", day: 77, title: "Creating a supportive daily environment", subtitle: "Make your surroundings work with your intentions.", duration: 12,
    introduction: "Your environment can support or undermine the routines you want to maintain. Small changes to visibility, organisation and access can make helpful actions easier.",
    education: [
      { heading: "Make useful actions visible", body: "A reminder or prepared item can help bring an intended action to mind at the right moment." },
      { heading: "Reduce repeated obstacles", body: "If the same interruption or inconvenience repeatedly gets in the way, consider changing the environment rather than blaming motivation." },
      { heading: "Keep the space manageable", body: "A supportive environment does not need to be perfect. One useful adjustment can be enough to begin." }
    ],
    exercise: { title: "Make one environment change", instructions: ["Choose a routine you want to support.", "Identify one environmental obstacle and one helpful reminder.", "Make a small change that makes the routine easier to begin."] },
    reflection: "What could you change around you to make a helpful choice more convenient?",
    takeaway: "A supportive environment makes consistency easier to practise."
  },
  {
    programmeId: "90-day", day: 78, title: "Recognising when you need additional support", subtitle: "Understand when self-help is not enough.", duration: 14,
    introduction: "Personal wellbeing practices can be useful, but they are not a substitute for every kind of support. Sometimes difficulties persist, become more intense or interfere significantly with everyday life.",
    education: [
      { heading: "Support can take different forms", body: "A trusted person, a practical service, a healthcare professional or a qualified mental health practitioner may offer different kinds of help." },
      { heading: "You do not need to reach a crisis point", body: "Seeking support early can be a sensible way to understand what is happening and explore appropriate options." },
      { heading: "Be honest about the impact", body: "Consider whether difficulties are affecting sleep, relationships, work, daily responsibilities or your ability to feel safe." }
    ],
    exercise: { title: "Review your support options", instructions: ["Consider whether any current difficulty is affecting your everyday functioning.", "Write down the kind of support that might be useful.", "Identify a trusted person or appropriate professional service you could contact if needed."] },
    reflection: "Is there an area where you have been trying to manage alone when additional support could help?",
    takeaway: "Seeking appropriate support is a practical act of care, not a failure."
  },
  {
    programmeId: "90-day", day: 79, title: "Building a realistic response to low-energy days", subtitle: "Adjust expectations without abandoning yourself.", duration: 13,
    introduction: "Some days you have less energy, motivation or concentration than usual. A flexible plan can help you respond to those days without adding criticism or unrealistic demands.",
    education: [
      { heading: "Capacity changes", body: "Energy can vary with sleep, responsibilities, physical health and emotional demands." },
      { heading: "Use minimum versions", body: "A smaller version of a routine can help maintain continuity without requiring your usual level of effort." },
      { heading: "Know when to rest", body: "Sometimes the most useful response is to reduce demands and recover. Persistent or concerning fatigue deserves appropriate professional advice." }
    ],
    exercise: { title: "Create a low-energy plan", instructions: ["Choose three routines or responsibilities that matter to you.", "Write down a minimum version of each.", "Identify what you can safely postpone when your capacity is lower."] },
    reflection: "How could you make low-energy days less frustrating and more manageable?",
    takeaway: "Adjusting expectations is a way of responding to your actual capacity."
  },
  {
    programmeId: "90-day", day: 80, title: "Making progress visible", subtitle: "Recognise changes that might otherwise go unnoticed.", duration: 13,
    introduction: "Personal development can be difficult to measure because many changes are subtle. You may notice that you recover more quickly, communicate more clearly or respond differently to a familiar situation.",
    education: [
      { heading: "Progress is not only an outcome", body: "Changes in awareness, choices, habits and responses can be meaningful even when circumstances remain challenging." },
      { heading: "Use specific examples", body: "A real example provides stronger evidence than a vague feeling that you should be doing better." },
      { heading: "Review without comparison", body: "Compare your current responses with your own earlier experiences rather than someone else's progress." }
    ],
    exercise: { title: "Collect evidence of change", instructions: ["Write down three situations you handle differently now.", "Describe what you did and what helped.", "Choose one area where you would like to continue developing."] },
    reflection: "Which change would you have struggled to notice if you had not paused to review it?",
    takeaway: "Recognising real progress can help you continue with greater confidence."
  },
  {
    programmeId: "90-day", day: 81, title: "Preparing for future pressure", subtitle: "Create a plan for periods when demands increase.", duration: 14,
    introduction: "Busy or difficult periods may return. Planning ahead can help you recognise early warning signs, reduce avoidable demands and identify the support you may need.",
    education: [
      { heading: "Know your early indicators", body: "Changes in sleep, patience, concentration or routines may signal that pressure is increasing." },
      { heading: "Decide what can be simplified", body: "During demanding periods, some tasks may be reduced, postponed or shared." },
      { heading: "Identify support before it is urgent", body: "Knowing who you can speak to and what resources are available makes it easier to seek help when needed." }
    ],
    exercise: { title: "Create a pressure plan", instructions: ["List three signs that tell you pressure is increasing.", "Write down two ways to reduce demands and two ways to recover.", "Identify a person or service you could approach for support."] },
    reflection: "What would you like your future self to remember when life becomes demanding?",
    takeaway: "Preparing for pressure can make it easier to respond early and thoughtfully."
  },
  {
    programmeId: "90-day", day: 82, title: "Maintaining boundaries over time", subtitle: "Keep your limits relevant as circumstances change.", duration: 13,
    introduction: "Boundaries are not always one-time conversations. They may need to be repeated, clarified or adjusted as responsibilities and relationships develop.",
    education: [
      { heading: "Consistency builds clarity", body: "When your actions regularly reflect your stated limits, other people have a clearer understanding of what to expect." },
      { heading: "Boundaries can be reviewed", body: "A limit that was necessary during one period may be adjusted when your capacity changes." },
      { heading: "Discomfort does not invalidate a boundary", body: "It can feel uncomfortable to maintain a limit, particularly when someone disagrees. The important question is whether it remains reasonable and appropriate." }
    ],
    exercise: { title: "Review one boundary", instructions: ["Choose a boundary you have tried to communicate.", "Consider whether it is clear, realistic and still relevant.", "Identify one action that would help you maintain it respectfully."] },
    reflection: "What makes it hardest to maintain a boundary after the initial conversation?",
    takeaway: "Boundaries work best when they are clear, realistic and reflected in your actions."
  },
  {
    programmeId: "90-day", day: 83, title: "Creating a personal support network", subtitle: "Know where to turn for different kinds of help.", duration: 13,
    introduction: "No single person needs to provide every kind of support. A broader network can include people who offer companionship, practical help, professional guidance or a listening ear.",
    education: [
      { heading: "Different people offer different resources", body: "One person may be helpful with practical decisions, while another provides emotional understanding or shared interests." },
      { heading: "Support can be professional", body: "Some challenges benefit from advice or care from qualified professionals and established services." },
      { heading: "Relationships need mutual respect", body: "A support network is healthier when expectations are realistic and everyone can communicate their limits." }
    ],
    exercise: { title: "Map your support network", instructions: ["Write down people and services you could approach for practical, emotional or professional support.", "Identify any gaps where you would like more support.", "Choose one step that could strengthen or extend your network."] },
    reflection: "Which type of support is easiest for you to access, and which is hardest?",
    takeaway: "Knowing where to turn can make difficult periods feel less isolating."
  },
  {
    programmeId: "90-day", day: 84, title: "Turning setbacks into useful adjustments", subtitle: "Use experience to improve your approach.", duration: 13,
    introduction: "When something does not work, it can be tempting to abandon the whole effort. A more useful response is to identify what the experience has taught you and make a practical adjustment.",
    education: [
      { heading: "Review the conditions", body: "Consider whether the timing, scale, support or expectations made the original approach difficult." },
      { heading: "Change the method, not necessarily the goal", body: "You may still value the original intention while needing a different way to pursue it." },
      { heading: "Experiment on a manageable scale", body: "A small adjustment allows you to learn without creating another large commitment." }
    ],
    exercise: { title: "Make one useful adjustment", instructions: ["Choose an approach that has not worked as hoped.", "Identify the main obstacle rather than judging yourself.", "Create a smaller or more suitable version to test."] },
    reflection: "What might this setback be teaching you about the conditions you need?",
    takeaway: "A setback can provide information that helps you make your next attempt more realistic."
  },
  {
    programmeId: "90-day", day: 85, title: "Keeping your goals connected to real life", subtitle: "Make personal ambitions sustainable.", duration: 13,
    introduction: "Goals can provide direction, but they need to fit the circumstances in which you are pursuing them. A meaningful goal should allow for responsibilities, changing energy and unexpected events.",
    education: [
      { heading: "Start with the reason", body: "Understanding why a goal matters can help you decide whether it remains relevant when progress becomes difficult." },
      { heading: "Use realistic measures", body: "A useful goal includes actions you can influence rather than depending entirely on outcomes outside your control." },
      { heading: "Review the scale", body: "A goal can be adjusted without losing its meaning. Changing the pace may make it more sustainable." }
    ],
    exercise: { title: "Review one personal goal", instructions: ["Write down a goal that matters to you.", "Identify the value or need behind it.", "Create one realistic action you can repeat within your current circumstances."] },
    reflection: "Does your current approach to this goal support your wellbeing or compete with it?",
    takeaway: "A sustainable goal should fit the life you have, not only the life you imagine."
  },
  {
    programmeId: "90-day", day: 86, title: "Designing your own wellbeing routine", subtitle: "Combine the practices that are most useful to you.", duration: 15,
    introduction: "Over the past 86 days, you have explored awareness, emotional skills, relationships, boundaries and everyday habits. Today is about combining the practices that make the most sense for your life.",
    education: [
      { heading: "Personal routines should be selective", body: "You do not need to use every technique. Choose a small number that address your most important needs." },
      { heading: "Include different forms of support", body: "A balanced routine might include a check-in, a practical habit, a moment of recovery and a connection with someone important." },
      { heading: "Make room for adjustment", body: "Your routine should be reviewed when circumstances change rather than treated as a rigid rule." }
    ],
    exercise: { title: "Build your personal routine", instructions: ["Choose one daily practice, one weekly practice and one recovery activity.", "Decide when each could realistically happen.", "Write down a simpler alternative for periods when your capacity is limited."] },
    reflection: "Which practices feel genuinely useful rather than simply like another task?",
    takeaway: "Your best routine is one that supports your needs and remains realistic over time."
  },
  {
    programmeId: "90-day", day: 87, title: "Creating a personal early-warning plan", subtitle: "Recognise when you need to adjust before pressure grows.", duration: 14,
    introduction: "You now have a clearer understanding of your stress patterns and helpful responses. An early-warning plan brings that knowledge together so you can recognise when to take action.",
    education: [
      { heading: "Your warning signs are personal", body: "The signs that matter most may be changes in sleep, irritability, withdrawal, overthinking or losing interest in usual activities." },
      { heading: "Respond early", body: "A small adjustment made early may be easier than trying to recover after several demands have accumulated." },
      { heading: "Know when to seek help", body: "If difficulties persist, worsen or significantly affect everyday life, consider appropriate professional support." }
    ],
    exercise: { title: "Write your early-warning plan", instructions: ["List your three most recognisable signs that pressure is increasing.", "For each sign, write one helpful response.", "Add one person or professional service you could contact if the difficulty continues."] },
    reflection: "Which early sign would you like to take more seriously in the future?",
    takeaway: "Knowing your warning signs helps you act before pressure becomes harder to manage."
  },
  {
    programmeId: "90-day", day: 88, title: "Recognising the person you are becoming", subtitle: "Reflect on the qualities and choices you want to carry forward.", duration: 14,
    introduction: "Personal growth is not about becoming a completely different person. It can involve understanding yourself more clearly and making choices that reflect the qualities you value.",
    education: [
      { heading: "Change can be subtle", body: "You may notice greater awareness, more considered responses or a willingness to communicate needs that you previously left unspoken." },
      { heading: "Identity is not fixed", body: "You can continue learning and adjusting without needing to define yourself by earlier difficulties." },
      { heading: "Choose qualities to practise", body: "Consider the qualities you want to bring into your relationships, responsibilities and decisions." }
    ],
    exercise: { title: "Describe your developing approach", instructions: ["Write down three qualities you want to express more often.", "Recall an example of each from your recent experience.", "Choose one way to practise those qualities in the coming week."] },
    reflection: "What do you understand about yourself now that you did not recognise as clearly at the beginning?",
    takeaway: "Your development is reflected in the choices you practise, not in becoming perfect."
  },
  {
    programmeId: "90-day", day: 89, title: "Planning the next chapter", subtitle: "Turn what you have learned into a practical way forward.", duration: 15,
    introduction: "The end of a structured programme is not the end of personal development. The most valuable outcome is a clearer understanding of what helps you and a realistic plan for continuing.",
    education: [
      { heading: "Keep what works", body: "Choose practices that have made a genuine difference and that you can maintain without excessive effort." },
      { heading: "Expect changing needs", body: "Your circumstances will develop, so your approach should remain flexible rather than becoming another fixed expectation." },
      { heading: "Review regularly", body: "A short review can help you notice what is working, what is becoming difficult and where further support may be useful." }
    ],
    exercise: { title: "Create your next-chapter plan", instructions: ["Choose three practices you want to continue.", "Set a realistic point to review your progress.", "Write down what you will do if your circumstances change or pressure increases."] },
    reflection: "What would you most like to protect or build on over the next three months?",
    takeaway: "A useful plan gives you direction while leaving room for life to change."
  },
  {
    programmeId: "90-day", day: 90, title: "Your 90-day journey: bringing it all together", subtitle: "Recognise your progress and commit to a sustainable next step.", duration: 16,
    introduction: "You have completed 90 days of exploring your wellbeing, developing practical skills and applying them to everyday life. This final lesson is an opportunity to recognise your effort, reflect on what has changed and decide how you want to continue.",
    education: [
      { heading: "Your awareness is a lasting resource", body: "You have explored the connections between thoughts, emotions, energy, relationships, values and life circumstances. You can continue using that awareness as situations change." },
      { heading: "Skills grow through everyday practice", body: "Pausing, communicating, setting boundaries, adapting plans and seeking support are skills that develop through repeated use, not one-time achievements." },
      { heading: "Your next steps belong to you", body: "There is no single correct way to continue. Your next chapter should reflect your priorities, available resources and the life you want to build." }
    ],
    exercise: { title: "Complete your personal journey review", instructions: ["Write down five things you have learned about yourself during these 90 days.", "Identify three skills or practices you want to carry forward.", "Write a personal commitment describing one realistic action you will continue and how you will review it."] },
    reflection: "When you compare how you approached your wellbeing at the beginning with how you approach it now, what matters most to you?",
    takeaway: "This is not a finish line. It is a stronger starting point for continuing to care for your wellbeing."
  }
];

export const programme90Day: ProgrammeLessonCollection = {
  programmeId: "90-day",
  duration: 90,
  lessons,
};

export function get90DayLesson(day: number): ProgrammeLesson | undefined {
  return lessons.find((lesson) => lesson.day === day);
}
