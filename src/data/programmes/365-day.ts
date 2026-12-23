
import type {
  ProgrammeLesson,
  ProgrammeLessonCollection,
} from "./types";

type DailyPlan = {
  title: string;
  focus: string;
  exercise: string;
};

type MonthlyTheme = {
  month: string;
  theme: string;
  introduction: string;
  learning: string;
  practice: string;
  days: DailyPlan[];
};

const months: MonthlyTheme[] = [
  {
    month: "January",
    theme: "Knowing yourself",
    introduction:
      "Begin the year by developing a clearer understanding of yourself. This month is about noticing your experiences without judgement, recognising what matters to you and building a more honest picture of your wellbeing.",
    learning:
      "Self-awareness develops through patient observation. Thoughts, emotions, physical sensations and behaviour all provide useful information. Noticing these patterns gives you more choice about how you respond.",
    practice:
      "Use brief moments of reflection throughout the month. You do not need to change everything you notice. Understanding yourself is a valuable first step in making thoughtful changes.",
    days: [
      { title: "Beginning your year of growth", focus: "Your hopes and intentions for the year", exercise: "Write down three things you would like to understand or improve during the coming year. Choose intentions that feel meaningful rather than impressive." },
      { title: "Taking an honest snapshot", focus: "How life feels at this moment", exercise: "Rate how settled, connected, energised and hopeful you feel. Add a sentence explaining each rating without criticising yourself." },
      { title: "Noticing your inner experience", focus: "The thoughts and feelings you carry", exercise: "Pause three times today and describe what is happening in your mind and body. Simply observe rather than trying to fix it." },
      { title: "Understanding your personal story", focus: "Experiences that have shaped you", exercise: "Write about three experiences that have influenced how you see yourself. Consider what each experience taught you." },
      { title: "Recognising your strengths", focus: "Qualities you already possess", exercise: "List five qualities you have used to manage difficult or ordinary situations. Include small strengths such as patience or persistence." },
      { title: "Understanding your daily patterns", focus: "How your typical day affects you", exercise: "Make a simple record of your energy and mood at different points today. Look for patterns rather than judging individual moments." },
      { title: "Your first weekly reflection", focus: "What you have noticed about yourself", exercise: "Review the first six days. Write down one discovery, one question and one small change you would like to explore." },
      { title: "Identifying what matters", focus: "The values that guide your choices", exercise: "Choose five values that matter to you. Describe one everyday action that would help you express each value." },
      { title: "Understanding your needs", focus: "What helps you feel supported", exercise: "Consider your needs for rest, connection, independence, reassurance and enjoyment. Identify one need that deserves more attention." },
      { title: "Listening to your body", focus: "Physical signs of stress and comfort", exercise: "Notice your breathing, shoulders, jaw and posture at three points today. Try one gentle adjustment when you notice tension." },
      { title: "Recognising emotional signals", focus: "What different emotions may be telling you", exercise: "Choose one emotion you experienced today. Write what happened before it, how it felt and what it might be signalling." },
      { title: "Understanding your triggers", focus: "Situations that affect your emotional balance", exercise: "Identify one situation that regularly unsettles you. Record the circumstances, your first reaction and what might help next time." },
      { title: "Noticing your self-talk", focus: "The way you speak to yourself", exercise: "Write down one critical thought you had today. Rewrite it as something fair, realistic and supportive." },
      { title: "Your relationship with rest", focus: "How you respond to tiredness", exercise: "Notice whether you allow yourself to rest before you become exhausted. Schedule one short period of genuine rest." },
      { title: "Understanding your boundaries", focus: "Where your time and energy go", exercise: "Identify one commitment that leaves you feeling stretched. Consider whether a small adjustment or clearer expectation would help." },
      { title: "Your relationship with uncertainty", focus: "What happens when you do not know the outcome", exercise: "Write down one uncertainty on your mind. Separate what you know, what you are assuming and what remains unknown." },
      { title: "Recognising what restores you", focus: "Activities that help you feel more settled", exercise: "List five activities that leave you feeling calmer or more engaged. Choose one and make room for it today." },
      { title: "Understanding your social energy", focus: "How different interactions affect you", exercise: "Reflect on a recent social interaction that felt positive and one that felt draining. Notice what made the difference." },
      { title: "Exploring your expectations", focus: "The standards you place on yourself", exercise: "Identify one expectation you regularly place on yourself. Ask whether it is realistic, necessary and kind." },
      { title: "Recognising your progress", focus: "Small changes that are easy to overlook", exercise: "Write down three things you have handled, learned or attempted recently. Give each one the recognition it deserves." },
      { title: "Understanding your habits", focus: "The routines that shape your day", exercise: "Choose one routine and notice what triggers it, what action follows and what reward keeps it going." },
      { title: "Making space for enjoyment", focus: "The importance of positive experiences", exercise: "Choose one enjoyable activity and give it your full attention for at least ten minutes." },
      { title: "Exploring your sense of identity", focus: "Who you are beyond your responsibilities", exercise: "Write about the interests, qualities and beliefs that make you feel most like yourself." },
      { title: "Understanding your environment", focus: "How surroundings influence your wellbeing", exercise: "Look at one space you use regularly. Make one small change that could make it calmer, more useful or more welcoming." },
      { title: "Recognising what you can influence", focus: "The difference between control and influence", exercise: "Divide a concern into what you can control, influence and cannot control. Choose one useful action from the first two groups." },
      { title: "Your relationship with comparison", focus: "How comparing yourself affects your confidence", exercise: "Notice one comparison you make today. Replace it with a question about your own progress and circumstances." },
      { title: "Understanding your personal warning signs", focus: "Early indications that pressure is building", exercise: "Identify three signs that tell you your stress is increasing. Write down one response that could help with each sign." },
      { title: "Recognising supportive relationships", focus: "People and connections that help you feel understood", exercise: "Think of people with whom you can be yourself. Consider one simple way to nurture a supportive connection." },
      { title: "Learning from difficult days", focus: "What challenging experiences reveal", exercise: "Reflect on a difficult recent day. Identify what made it difficult, what helped and what you might try differently." },
      { title: "Your January review", focus: "What you have learned about yourself", exercise: "Review your reflections this month. Choose three discoveries to carry into February and one habit of self-observation to continue." },
    ],
  },
  {
    month: "February",
    theme: "Understanding thoughts and emotions",
    introduction:
      "This month explores the relationship between thoughts, feelings and behaviour. You will practise recognising mental habits, responding to emotions and creating space between an experience and your reaction.",
    learning:
      "Thoughts are interpretations, not always complete descriptions of reality. Emotions are genuine experiences, but they do not have to dictate every decision. Awareness and curiosity can help you respond more deliberately.",
    practice:
      "Practise identifying a thought, checking the evidence and choosing a balanced response. Emotional skills develop through repetition, not perfection.",
    days: [
      { title: "Separating thoughts from facts", focus: "Recognising the difference between evidence and interpretation", exercise: "Write down one worrying thought. Underline the facts you know and separately list the assumptions you may be making." },
      { title: "Understanding emotional intensity", focus: "How emotions change in strength", exercise: "Rate one emotion from one to ten. Notice what increases or decreases its intensity without demanding that it disappear." },
      { title: "Making room for difficult feelings", focus: "Allowing emotions without immediately avoiding them", exercise: "Spend two quiet minutes naming an uncomfortable feeling. Notice where it appears in your body and allow it to be present." },
      { title: "Recognising unhelpful thinking patterns", focus: "All-or-nothing thinking", exercise: "Notice whether you describe something as a complete success or complete failure. Write a more balanced description." },
      { title: "Looking beyond the first explanation", focus: "Considering alternative interpretations", exercise: "Choose an event you interpreted negatively. Write two other plausible explanations for what happened." },
      { title: "Understanding worst-case thinking", focus: "When the mind predicts disaster", exercise: "Write down a feared outcome. Consider the most likely outcome and one practical response if things do become difficult." },
      { title: "Your emotional patterns review", focus: "What your feelings have been showing you", exercise: "Review the week's emotional notes. Identify one recurring emotion and the situations associated with it." },
      { title: "Responding rather than reacting", focus: "Creating a pause before acting", exercise: "When something frustrates you, take three slower breaths before responding. Notice whether the pause changes your choice." },
      { title: "Understanding frustration", focus: "The needs and expectations beneath frustration", exercise: "Think of a frustrating moment. Identify what you wanted, what got in the way and what request or adjustment might help." },
      { title: "Working with disappointment", focus: "Responding when reality differs from expectation", exercise: "Write about one disappointment. Acknowledge what you hoped for and identify one constructive next step." },
      { title: "Managing anxious anticipation", focus: "The period before an uncertain event", exercise: "Choose an upcoming event that worries you. Prepare one practical action and one calming activity for before it." },
      { title: "Recognising emotional avoidance", focus: "The ways you distract yourself from feelings", exercise: "Notice one moment when you avoid an uncomfortable feeling. Ask what you might need before choosing how to respond." },
      { title: "Developing emotional vocabulary", focus: "Describing feelings more precisely", exercise: "Replace a general description such as 'bad' with a more precise emotion. Explore what that specific feeling means to you." },
      { title: "Understanding guilt", focus: "Distinguishing responsibility from unnecessary guilt", exercise: "Consider something you feel guilty about. Identify whether there is a genuine repair to make or an unrealistic standard to reconsider." },
      { title: "Understanding shame", focus: "Separating your identity from a mistake", exercise: "Write about a mistake using factual language. Describe what happened without turning it into a judgement about your worth." },
      { title: "Building tolerance for uncertainty", focus: "Living without having every answer", exercise: "Choose one low-risk uncertainty and resist checking or seeking reassurance unnecessarily. Notice what you learn from waiting." },
      { title: "Challenging negative predictions", focus: "Testing assumptions about the future", exercise: "Write down a prediction you are making. Identify evidence for and against it and decide what a balanced view might be." },
      { title: "Changing your inner conversation", focus: "Using supportive and realistic self-talk", exercise: "Prepare three supportive sentences you could use when you feel overwhelmed. Keep them realistic rather than artificially positive." },
      { title: "Understanding emotional needs", focus: "What feelings may be asking you to notice", exercise: "Choose an emotion from today and consider whether it points towards a need for rest, connection, safety, space or action." },
      { title: "Finding calm in the present", focus: "Returning attention to immediate experience", exercise: "Use your senses to notice five things you can see, four you can feel and three you can hear. Finish with a slow breath." },
      { title: "Working with recurring worries", focus: "Containing repetitive thinking", exercise: "Set aside ten minutes to write down your worries. Separate actionable concerns from those that cannot currently be resolved." },
      { title: "Recognising emotional boundaries", focus: "Understanding which feelings belong to you", exercise: "Notice whether you are taking responsibility for another person's emotions. Identify what support you can offer without taking over." },
      { title: "Responding to criticism", focus: "Taking useful feedback without losing perspective", exercise: "Recall feedback you have received. Separate any useful information from assumptions about what it says about you." },
      { title: "Managing irritation", focus: "Small frustrations and accumulated pressure", exercise: "Notice three small irritations today. Identify whether fatigue, unmet needs or unrealistic expectations are contributing." },
      { title: "Understanding emotional recovery", focus: "How you return to balance after pressure", exercise: "Recall a recent stressful experience. Identify how long recovery took and what helped you feel steadier." },
      { title: "Practising acceptance", focus: "Acknowledging reality before deciding what to do", exercise: "Choose something you cannot change today. Write one sentence acknowledging it and one sentence describing your available choice." },
      { title: "Choosing a helpful perspective", focus: "Finding a view that is fair and useful", exercise: "Revisit a difficult situation from a wider perspective. Ask what you would say to someone you care about in the same circumstances." },
      { title: "Building your emotional toolkit", focus: "Collecting strategies that genuinely help", exercise: "List five strategies that have helped you manage difficult feelings. Note when each one is most useful." },
      { title: "Reviewing your thinking habits", focus: "The mental patterns you are beginning to recognise", exercise: "Identify one thinking habit you now notice more quickly. Write how you could respond when it appears again." },
      { title: "Your February review", focus: "Responding to thoughts and emotions with greater awareness", exercise: "Choose three emotional skills to continue practising. Record one situation in which you would like to use them." },
    ],
  },
  {
    month: "March",
    theme: "Building steadier daily foundations",
    introduction:
      "This month focuses on the everyday foundations that support wellbeing: sleep, energy, movement, nourishment, rest and manageable routines. Small, repeatable actions matter more than dramatic changes.",
    learning:
      "Daily routines can influence how much physical and mental capacity you have available. Consistency is often easier when habits are small, connected to existing activities and flexible enough to survive busy days.",
    practice:
      "Experiment with realistic adjustments. Notice how your routines affect you, and adapt them to your circumstances rather than treating them as rigid rules.",
    days: [
      { title: "Understanding your energy", focus: "What gives you energy and what uses it", exercise: "Make a simple list of activities that restore you and activities that drain you. Choose one small adjustment for tomorrow." },
      { title: "Creating a gentler morning", focus: "Starting the day with intention", exercise: "Choose one simple morning action that would make your day feel more manageable. Try it before checking unnecessary distractions." },
      { title: "Building a realistic evening routine", focus: "Helping yourself transition towards rest", exercise: "Choose three calming steps for the end of your day. Keep the routine short enough to manage on an ordinary evening." },
      { title: "Understanding your sleep patterns", focus: "Noticing the conditions around sleep", exercise: "Record your usual bedtime, wake time and one factor that may affect your sleep. Avoid judging a single night's result." },
      { title: "Creating a restful environment", focus: "Making your sleeping space more supportive", exercise: "Make one practical change to your sleeping environment, such as reducing clutter, adjusting light or preparing the room." },
      { title: "Making movement manageable", focus: "Finding activity that fits your current life", exercise: "Choose ten minutes of movement appropriate to your ability and circumstances. Notice how you feel afterwards." },
      { title: "Your weekly routine check", focus: "Which habits are helping and which are difficult", exercise: "Review your week. Keep one useful habit, simplify one difficult habit and remove one unnecessary expectation." },
      { title: "Taking meaningful breaks", focus: "Resting before you become depleted", exercise: "Take one short break without multitasking. Notice whether you feel different when you give your attention to resting." },
      { title: "Understanding mental fatigue", focus: "Recognising when your attention needs a pause", exercise: "Notice when concentration becomes difficult. Try a short screen-free break before returning to your task." },
      { title: "Reducing unnecessary friction", focus: "Making helpful actions easier to begin", exercise: "Choose one positive habit and prepare its materials or environment in advance. Make the first step very small." },
      { title: "Building a hydration reminder", focus: "Supporting ordinary physical needs", exercise: "Choose a natural point in your day to pause and have a drink. Notice whether a simple cue makes the habit easier." },
      { title: "Eating with attention", focus: "Noticing your experience around meals", exercise: "Give one meal your attention. Notice taste, pace and how comfortably you feel without imposing unnecessary rules." },
      { title: "Balancing activity and recovery", focus: "Recognising the value of alternating effort and rest", exercise: "Look at today's commitments. Identify one place where a short recovery period could fit." },
      { title: "Managing your attention", focus: "Reducing distractions during important tasks", exercise: "Choose one task and work on it without notifications for fifteen minutes. Notice what helped you concentrate." },
      { title: "Creating a simple planning habit", focus: "Making the day easier to approach", exercise: "Write down your three most important tasks for tomorrow. Include one realistic break." },
      { title: "Letting go of an unrealistic routine", focus: "Adapting habits to real circumstances", exercise: "Identify one routine that has become too demanding. Reduce it to a version you can realistically maintain." },
      { title: "Making room for nature", focus: "Using outdoor time as a restorative experience", exercise: "Spend a few minutes outside if practical. Notice the surroundings rather than trying to turn the time into another task." },
      { title: "Recognising the effect of screens", focus: "How digital habits affect your attention", exercise: "Identify one period when you use screens automatically. Experiment with replacing it with a chosen activity." },
      { title: "Building a transition between tasks", focus: "Reducing the feeling of constant rushing", exercise: "Before moving between two activities, pause briefly, finish one thought and identify the first step of the next task." },
      { title: "Protecting your recovery time", focus: "Giving rest a place in your schedule", exercise: "Choose a realistic period for rest today. Treat it as a legitimate part of your day rather than a reward for finishing everything." },
      { title: "Understanding your personal rhythm", focus: "When you naturally feel most alert", exercise: "Notice when your energy is strongest. If possible, place one demanding task in that period." },
      { title: "Making household tasks manageable", focus: "Breaking everyday responsibilities into smaller steps", exercise: "Choose one task you have been putting off. Break it into three steps and complete only the first if that is enough." },
      { title: "Preparing for a difficult day", focus: "Creating a realistic low-energy plan", exercise: "Write a short list of essentials for a day when you feel tired or under pressure. Include one way to seek help." },
      { title: "Making positive habits visible", focus: "Using reminders and environmental cues", exercise: "Place one useful reminder where you will naturally see it. Make sure it prompts action rather than guilt." },
      { title: "Finding enjoyable movement", focus: "Choosing activity you can look forward to", exercise: "Try a form of gentle or enjoyable movement suited to you. Notice whether enjoyment makes it easier to repeat." },
      { title: "Creating a calmer workspace", focus: "Reducing avoidable sources of distraction", exercise: "Make one small change to your work or activity area that supports focus or comfort." },
      { title: "Reviewing your commitments", focus: "Recognising when your schedule is overloaded", exercise: "Look at your next seven days. Identify one commitment you could simplify, move or discuss." },
      { title: "Practising consistency without perfection", focus: "Returning to a habit after missing a day", exercise: "Choose a habit you have interrupted. Restart with its smallest useful version instead of trying to make up for lost time." },
      { title: "Designing your personal wellbeing routine", focus: "Combining the foundations that suit you", exercise: "Create a simple daily routine containing one action for energy, one for rest and one for enjoyment." },
      { title: "Your March review", focus: "The everyday habits that support your wellbeing", exercise: "Review your routines. Choose two habits to continue, one to adapt and one new experiment for April." },
    ],
  },
  {
    month: "April",
    theme: "Confidence and self-trust",
    introduction:
      "Confidence grows when you learn to trust your ability to make decisions, learn from experience and act despite uncertainty. This month explores self-belief without demanding that you feel confident all the time.",
    learning:
      "Self-trust is built through evidence. Each time you make a considered choice, keep a realistic promise or recover from a setback, you create another experience that can support confidence.",
    practice:
      "Focus on small acts of courage and follow-through. Confidence does not need to come before action; sometimes it develops because you acted.",
    days: [
      { title: "Understanding your confidence", focus: "Where you feel capable and where you hesitate", exercise: "List three situations in which you feel reasonably confident and three where you doubt yourself. Look for what makes them different." },
      { title: "Recognising evidence of capability", focus: "Remembering what you have already managed", exercise: "Write about a challenge you handled. Identify the decisions and qualities that helped you through it." },
      { title: "Taking one small courageous step", focus: "Acting while some uncertainty remains", exercise: "Choose a manageable action you have been avoiding. Take the first step without waiting to feel completely ready." },
      { title: "Understanding self-doubt", focus: "The messages that make you question yourself", exercise: "Write down one self-doubting thought. Ask where it came from and whether it accurately reflects your current abilities." },
      { title: "Making decisions with care", focus: "Choosing without endless reconsideration", exercise: "Make one low-risk decision using the information available. Notice when further thinking stops being useful." },
      { title: "Keeping realistic promises", focus: "Building trust through follow-through", exercise: "Choose one small promise you can comfortably keep today. Make it specific and acknowledge yourself when you follow through." },
      { title: "Your confidence review", focus: "Noticing where self-trust is developing", exercise: "Record one recent action that required courage. Describe what you learned rather than judging the result." },
      { title: "Recognising your achievements", focus: "Giving appropriate credit to your efforts", exercise: "Write down five achievements, including ordinary responsibilities you have handled consistently." },
      { title: "Speaking up for yourself", focus: "Expressing a preference clearly", exercise: "Identify a low-pressure situation where you can state a genuine preference respectfully." },
      { title: "Accepting that you are learning", focus: "Allowing yourself to be a beginner", exercise: "Choose something you are not yet skilled at. Write down what a reasonable first attempt would look like." },
      { title: "Reducing perfectionism", focus: "Knowing when good enough is enough", exercise: "Choose a task where you tend to overwork details. Set a sensible stopping point and practise respecting it." },
      { title: "Learning from mistakes", focus: "Using mistakes as information", exercise: "Review one mistake. Identify the lesson, any repair needed and one thing you can stop criticising yourself for." },
      { title: "Trusting your judgement", focus: "Recognising your own considered opinions", exercise: "Write down an opinion you hold and the experiences or reasons that support it. Allow room for future learning." },
      { title: "Managing the fear of judgement", focus: "Separating other people's opinions from your worth", exercise: "Notice one action you avoid because of possible judgement. Consider whose opinion genuinely needs to influence your decision." },
      { title: "Developing a confident posture", focus: "Using body awareness to support presence", exercise: "Practise a comfortable upright posture and relaxed breathing during one conversation or activity." },
      { title: "Making room for your achievements", focus: "Not immediately dismissing positive feedback", exercise: "Recall a compliment or positive result. Write what it might reveal about your effort or qualities." },
      { title: "Building confidence through preparation", focus: "Preparing for situations that matter", exercise: "Choose an upcoming situation. Identify what you can prepare and what you will allow yourself to handle in the moment." },
      { title: "Finding your own pace", focus: "Avoiding unnecessary competition", exercise: "Choose one personal goal. Define progress using your own circumstances rather than someone else's timeline." },
      { title: "Recognising when to ask for help", focus: "Seeing support as a strength", exercise: "Identify a situation where advice or practical help could make a difference. Decide who you could approach." },
      { title: "Practising a difficult conversation", focus: "Preparing to express something important", exercise: "Write the main point you want to communicate. Keep it respectful, specific and focused on what you need." },
      { title: "Standing by a considered decision", focus: "Not abandoning your choice simply to please others", exercise: "Reflect on a decision you have made. Write why it matters and what new information would genuinely justify changing it." },
      { title: "Finding confidence in small actions", focus: "Building momentum through manageable steps", exercise: "Choose a task that feels slightly challenging. Work on it for ten minutes and acknowledge the effort." },
      { title: "Accepting your limitations", focus: "Being realistic without diminishing yourself", exercise: "Identify one genuine limitation. Write how you can work with it through support, preparation or adjustment." },
      { title: "Celebrating quiet progress", focus: "Recognising changes that others may not see", exercise: "Write down one internal change you have noticed, such as greater patience, awareness or willingness to speak up." },
      { title: "Understanding confidence setbacks", focus: "Recovering after an experience shakes your belief", exercise: "Recall a moment that affected your confidence. Identify what it taught you and what it does not prove about you." },
      { title: "Choosing meaningful challenges", focus: "Stretching yourself without overwhelming yourself", exercise: "Choose one manageable challenge that connects to something important to you. Define a small first step." },
      { title: "Building a personal evidence list", focus: "Collecting reminders of your capability", exercise: "Start a list of times you have shown courage, patience, problem-solving or care. Add one example today." },
      { title: "Using your voice respectfully", focus: "Communicating your needs without apology for having them", exercise: "Practise one clear sentence that expresses a need or boundary without unnecessary explanation." },
      { title: "Trusting your ability to adapt", focus: "Remembering that you can respond to change", exercise: "Think of a change you did not expect but eventually managed. Identify the abilities that helped you adapt." },
      { title: "Your April review", focus: "The evidence of growing self-trust", exercise: "Review your confidence notes. Choose one situation where you will practise acting with greater trust in your judgement." },
    ],
  },
  {
    month: "May",
    theme: "Relationships and communication",
    introduction:
      "Wellbeing is influenced by the quality of our connections. This month explores listening, honest communication, boundaries, disagreement, appreciation and the support that healthy relationships can provide.",
    learning:
      "Good communication involves expressing yourself clearly while remaining curious about another person's experience. Healthy relationships also require mutual respect, realistic expectations and the freedom to have boundaries.",
    practice:
      "Try small improvements in everyday conversations. Focus on clarity, listening and respectful honesty rather than trying to control how other people respond.",
    days: [
      { title: "Understanding your connection needs", focus: "The relationships that help you feel supported", exercise: "Consider what makes you feel connected to another person. Identify one relationship you would like to nurture." },
      { title: "Listening with full attention", focus: "Giving someone space to be heard", exercise: "In one conversation, put aside distractions and listen without planning your response. Reflect back what you understood." },
      { title: "Expressing appreciation", focus: "Recognising the value of everyday kindness", exercise: "Tell someone one specific thing you appreciate about them. Keep it genuine and uncomplicated." },
      { title: "Communicating your needs", focus: "Making requests clear and respectful", exercise: "Practise expressing one need using a clear description of the situation and what would help." },
      { title: "Understanding different perspectives", focus: "Seeing a situation from another viewpoint", exercise: "Choose a disagreement or difference of opinion. Write how the other person might understand the situation." },
      { title: "Creating healthy boundaries", focus: "Protecting time, energy and personal limits", exercise: "Identify one boundary that would improve your wellbeing. Decide how to communicate it calmly." },
      { title: "Your relationship check-in", focus: "Noticing the quality of your connections", exercise: "Reflect on which relationships feel reciprocal and supportive. Consider one small step towards greater connection." },
      { title: "Being clear without being harsh", focus: "Combining honesty with respect", exercise: "Rewrite a message you need to communicate so it is direct, specific and considerate." },
      { title: "Managing misunderstandings", focus: "Checking meaning before assuming intent", exercise: "If a misunderstanding occurs, ask a calm clarifying question before deciding what the other person meant." },
      { title: "Receiving another person's feelings", focus: "Listening without immediately trying to fix things", exercise: "When someone shares a difficulty, ask whether they want listening, practical help or ideas." },
      { title: "Sharing your feelings safely", focus: "Choosing appropriate moments for honesty", exercise: "Identify a feeling you have been holding back. Consider a safe, respectful way to express it." },
      { title: "Recognising unequal effort", focus: "Noticing when relationships feel one-sided", exercise: "Reflect on one relationship's balance of effort. Identify what you can discuss or adjust without assuming the other person's motives." },
      { title: "Handling disagreement", focus: "Staying focused on the issue rather than attacking character", exercise: "Practise describing a disagreement using specific behaviour and impact rather than labels or accusations." },
      { title: "Knowing when to pause", focus: "Taking space when a conversation becomes unproductive", exercise: "Prepare a respectful sentence for requesting a pause when emotions are running high." },
      { title: "Making time for connection", focus: "Prioritising relationships amid busy routines", exercise: "Arrange or suggest one manageable opportunity to connect with someone important to you." },
      { title: "Understanding your communication style", focus: "How you behave when comfortable and under pressure", exercise: "Reflect on whether you tend to withdraw, over-explain or become forceful when stressed. Identify a more helpful alternative." },
      { title: "Practising assertiveness", focus: "Balancing your needs with the needs of others", exercise: "Make one respectful request or express one preference without being aggressive or dismissing yourself." },
      { title: "Repairing after a difficult moment", focus: "Taking responsibility and reconnecting", exercise: "If appropriate, acknowledge one thing you could have handled better. Offer a sincere apology without making excuses." },
      { title: "Accepting different needs", focus: "Respecting that people experience closeness differently", exercise: "Consider a difference in preferences between you and someone else. Identify a compromise that respects both people." },
      { title: "Reducing assumptions", focus: "Checking stories you create about others", exercise: "Notice an assumption about someone's behaviour. Write what you know and what you would need to ask to understand." },
      { title: "Recognising supportive behaviour", focus: "What respect looks like in everyday interactions", exercise: "List three behaviours that help you feel respected. Consider how you can also demonstrate them." },
      { title: "Communicating under pressure", focus: "Keeping your message clear when emotions rise", exercise: "Prepare a short statement about a challenging issue. Focus on facts, impact and a reasonable request." },
      { title: "Making room for independence", focus: "Maintaining your identity within relationships", exercise: "Choose one personal interest or activity to maintain alongside your relationships." },
      { title: "Understanding forgiveness and repair", focus: "Distinguishing letting go from ignoring harm", exercise: "Reflect on a past disagreement. Consider what repair would require and whether a boundary is also necessary." },
      { title: "Asking for support", focus: "Making it easier for others to understand what you need", exercise: "Identify one practical form of support you could request. Make the request specific and realistic." },
      { title: "Offering support without taking over", focus: "Helping while respecting another person's choices", exercise: "Think of someone facing a difficulty. Consider how to offer help while allowing them to make their own decisions." },
      { title: "Appreciating ordinary moments", focus: "Noticing the small experiences that strengthen connection", exercise: "Recall a simple positive interaction. Write what made it meaningful and how you could create more opportunities like it." },
      { title: "Protecting boundaries with kindness", focus: "Saying no when necessary", exercise: "Practise a brief and respectful refusal for a situation where you cannot reasonably take on more." },
      { title: "Strengthening your support network", focus: "Building connection beyond one person", exercise: "Map the different people or communities you can turn to for companionship, advice or practical help." },
      { title: "Your May review", focus: "The communication habits you want to carry forward", exercise: "Choose two communication skills to continue practising. Identify one relationship where a small improvement could matter." },
    ],
  },
  {
    month: "June",
    theme: "Resilience and problem-solving",
    introduction:
      "Resilience is not about being unaffected by difficulty. It is about developing ways to respond, recover, learn and seek support when life becomes demanding.",
    learning:
      "Problem-solving becomes more manageable when a difficult situation is broken into smaller parts. Resilience also depends on flexibility, realistic expectations, relationships and recovery time.",
    practice:
      "Use practical steps rather than demanding immediate solutions. Focus on what is possible now, what can wait and where support would make a difference.",
    days: [
      { title: "Redefining resilience", focus: "Understanding resilience as adaptation and recovery", exercise: "Write about a time you adapted to difficulty. Identify the support and actions that helped rather than describing yourself as simply strong." },
      { title: "Breaking problems into parts", focus: "Reducing the size of an overwhelming challenge", exercise: "Choose a current problem. Divide it into smaller tasks and identify the easiest useful first action." },
      { title: "Separating problems from worries", focus: "Knowing when action is possible", exercise: "Sort three concerns into actionable problems and uncertainties. Choose one action only for the actionable concern." },
      { title: "Finding options when stuck", focus: "Moving beyond the first apparent solution", exercise: "List at least three possible responses to a problem. Include an option that involves asking someone for help." },
      { title: "Learning from setbacks", focus: "Using difficult experiences without becoming defined by them", exercise: "Describe a setback factually. Write what it taught you, what remains difficult and what you can do next." },
      { title: "Preparing for pressure", focus: "Identifying resources before you need them", exercise: "Create a short list of people, routines and practical resources that could support you during a demanding period." },
      { title: "Your resilience check-in", focus: "How you respond when plans change", exercise: "Review one recent disruption. Identify what you handled well and where additional support or flexibility would help." },
      { title: "Accepting what cannot be changed", focus: "Saving energy for meaningful choices", exercise: "Choose one unchangeable fact. Write what accepting it might allow you to focus on instead." },
      { title: "Responding to unexpected change", focus: "Finding your footing when circumstances shift", exercise: "Imagine a realistic change to one current plan. Identify the first three practical steps you could take." },
      { title: "Building a recovery plan", focus: "Knowing what helps after a stressful experience", exercise: "Write a short recovery routine containing rest, a practical task and a source of connection." },
      { title: "Managing competing demands", focus: "Deciding what deserves attention first", exercise: "List your current demands. Mark what is urgent, important, flexible or unnecessary." },
      { title: "Practising flexible thinking", focus: "Finding alternatives when the original plan fails", exercise: "Choose one disrupted plan. Write two alternative routes towards the same underlying goal." },
      { title: "Using mistakes constructively", focus: "Turning experience into practical learning", exercise: "Identify one change you would make if you repeated a difficult task. Keep the lesson specific and achievable." },
      { title: "Recognising when to step back", focus: "Preventing exhaustion from becoming the default", exercise: "Notice one area where you are pushing beyond your capacity. Decide what can be paused or simplified." },
      { title: "Strengthening your problem-solving confidence", focus: "Remembering that solutions can emerge gradually", exercise: "Choose a small unresolved issue and spend ten minutes exploring possible next steps without requiring a complete answer." },
      { title: "Handling frustration with progress", focus: "Responding when improvement feels slow", exercise: "Write down what has improved, however slightly. Identify one realistic adjustment rather than abandoning the effort." },
      { title: "Developing patience", focus: "Allowing change to take the time it needs", exercise: "Choose something that cannot be rushed. Identify one useful action you can take while allowing the process to unfold." },
      { title: "Finding perspective during pressure", focus: "Seeing the current problem in a wider context", exercise: "Write what matters most about the situation. Separate the central issue from details that are consuming unnecessary attention." },
      { title: "Strengthening your support plan", focus: "Knowing who to contact and how", exercise: "Write down two people or services you could approach for different kinds of support. Consider what you would say." },
      { title: "Managing a demanding day", focus: "Using a minimum viable routine", exercise: "Create a plan containing only essential responsibilities, one recovery break and one small positive activity." },
      { title: "Learning to restart", focus: "Returning after a period of disruption", exercise: "Choose one habit or goal you have paused. Restart with a five-minute version or another manageable first step." },
      { title: "Recognising progress under pressure", focus: "Acknowledging effort during difficult circumstances", exercise: "Record three things you managed during a demanding period. Include any help you accepted." },
      { title: "Planning for recurring challenges", focus: "Preparing for situations you know may return", exercise: "Identify a recurring challenge. Write an early warning sign and a practical response for next time." },
      { title: "Building a balanced response", focus: "Avoiding extremes when solving problems", exercise: "Review a problem where you tend to overreact or avoid action. Identify a middle-ground response." },
      { title: "Strengthening your sense of agency", focus: "Recognising the choices still available", exercise: "List three choices you retain in a difficult situation, even if you cannot control the wider circumstances." },
      { title: "Managing uncertainty while acting", focus: "Taking useful steps without guarantees", exercise: "Choose one action that makes sense despite uncertainty. Decide what information would justify reviewing it later." },
      { title: "Practising recovery after conflict", focus: "Returning to steadiness after disagreement", exercise: "After a difficult interaction, take time to settle before deciding whether a conversation or practical repair is needed." },
      { title: "Recognising your resilience resources", focus: "The personal and external resources you can draw upon", exercise: "Create a list of personal strengths, helpful routines, supportive people and practical resources." },
      { title: "Preparing for future setbacks", focus: "Planning a compassionate response to difficulty", exercise: "Write a short note to yourself explaining what you should remember when a future setback occurs." },
      { title: "Your June review", focus: "The ways you have become more adaptable", exercise: "Choose one problem-solving skill and one recovery habit to practise during July. Record why each matters." },
    ],
  },
  {
    month: "July",
    theme: "Purpose, values and meaningful goals",
    introduction:
      "This month explores what gives your life meaning and how everyday decisions can reflect your values. The aim is not to create an overwhelming list of ambitions, but to make progress towards what genuinely matters.",
    learning:
      "Goals are more sustainable when they connect to personal values and realistic circumstances. Meaning can be found in relationships, contribution, learning, creativity and ordinary experiences, not only major achievements.",
    practice:
      "Choose small actions that express your values. Review your goals with flexibility and allow them to evolve as your understanding of yourself changes.",
    days: [
      { title: "Exploring what gives life meaning", focus: "The experiences that feel worthwhile", exercise: "Write about three moments when you felt that what you were doing mattered. Identify the values behind those experiences." },
      { title: "Clarifying your personal values", focus: "Choosing principles that guide your decisions", exercise: "Select five values and rank them by importance at this stage of your life. Explain why the first two matter." },
      { title: "Connecting values to everyday actions", focus: "Making meaningful choices in ordinary moments", exercise: "Choose one value and identify a small action that would express it today." },
      { title: "Understanding the difference between goals and values", focus: "Direction versus destination", exercise: "Take one goal and identify the deeper value behind it. Consider how you can express that value before reaching the goal." },
      { title: "Reconsidering inherited expectations", focus: "Separating your ambitions from outside pressure", exercise: "Identify one ambition you may have adopted from others. Ask whether it still fits your own priorities." },
      { title: "Finding meaning in contribution", focus: "The value of helping and participating", exercise: "Choose one small act that could make a positive difference to another person or your community." },
      { title: "Your purpose check-in", focus: "Whether your current direction reflects what matters", exercise: "Review your week. Identify one activity that felt meaningful and one commitment that may need reconsideration." },
      { title: "Setting a realistic personal goal", focus: "Turning a broad hope into a manageable objective", exercise: "Write one specific goal and define the smallest action that would move you towards it." },
      { title: "Breaking goals into stages", focus: "Making longer-term progress easier to manage", exercise: "Divide one goal into three stages. Identify the first stage and a realistic time to begin." },
      { title: "Choosing what matters most", focus: "Prioritising when everything feels important", exercise: "List your current priorities. Choose the one that deserves your attention first and explain why." },
      { title: "Making room for learning", focus: "Developing skills that support your direction", exercise: "Choose one skill you would like to develop. Identify a beginner-friendly way to practise it." },
      { title: "Finding meaning beyond productivity", focus: "Recognising value in rest, relationships and enjoyment", exercise: "Write down three worthwhile experiences that do not involve achieving or completing anything." },
      { title: "Exploring creativity", focus: "Making space for curiosity and expression", exercise: "Spend ten minutes creating, experimenting or exploring an idea without judging the result." },
      { title: "Connecting with your interests", focus: "Revisiting activities that make you feel engaged", exercise: "Choose an interest you have neglected. Take one small step towards enjoying it again." },
      { title: "Understanding what success means to you", focus: "Defining success on your own terms", exercise: "Write a personal definition of a successful ordinary week. Include wellbeing and relationships, not just achievements." },
      { title: "Aligning time with priorities", focus: "Comparing what matters with how time is spent", exercise: "Review yesterday's time. Identify one small change that would bring your schedule closer to your priorities." },
      { title: "Creating a personal growth goal", focus: "Choosing an area where you would like to develop", exercise: "Choose one quality or skill to strengthen. Define a practical way to practise it this week." },
      { title: "Recognising when goals need to change", focus: "Adapting ambitions to new circumstances", exercise: "Review one existing goal. Decide whether to continue, adjust, pause or release it." },
      { title: "Finding motivation in small beginnings", focus: "Reducing the distance between intention and action", exercise: "Take a five-minute first step towards something meaningful. Notice what made starting easier." },
      { title: "Building a personal progress record", focus: "Keeping sight of gradual development", exercise: "Record one action, one lesson and one improvement from the past week." },
      { title: "Making choices with intention", focus: "Pausing before agreeing to new commitments", exercise: "Before accepting one request or commitment, consider whether it fits your current capacity and priorities." },
      { title: "Exploring your contribution", focus: "The ways you want to make a difference", exercise: "Write about the kind of positive influence you would like to have in one area of life." },
      { title: "Balancing ambition and contentment", focus: "Growing without treating the present as inadequate", exercise: "Write one thing you want to develop and one thing you appreciate about life as it is today." },
      { title: "Finding direction during uncertainty", focus: "Using values when the next step is unclear", exercise: "Choose a decision that feels uncertain. Identify which option best reflects your most important values." },
      { title: "Creating a meaningful weekly plan", focus: "Giving important areas of life some attention", exercise: "Plan one action for wellbeing, one for connection, one for responsibility and one for enjoyment." },
      { title: "Recognising quiet purpose", focus: "Finding meaning in ordinary responsibilities", exercise: "Choose an everyday responsibility and consider the value it serves, such as care, stability or contribution." },
      { title: "Making progress visible", focus: "Noticing movement towards a longer-term goal", exercise: "Compare where you are now with where you began. Record one sign of progress and one next step." },
      { title: "Letting go of unnecessary goals", focus: "Making space for priorities that matter more", exercise: "Identify one goal that no longer feels relevant. Decide whether to release it or redefine it." },
      { title: "Creating a personal direction statement", focus: "Putting your priorities into words", exercise: "Write three sentences describing the kind of life you want to move towards and the values you want to express." },
      { title: "Your July review", focus: "Bringing values and meaningful action together", exercise: "Choose one value and one goal to guide August. Identify a small weekly action for each." },
    ],
  },
  {
    month: "August",
    theme: "Boundaries, balance and self-care",
    introduction:
      "This month looks at the practical balance between responsibilities, personal needs and recovery. You will explore boundaries, overcommitment, self-care and ways to protect the resources that help you function well.",
    learning:
      "Boundaries clarify what you can reasonably give and what you need to protect. Self-care is not limited to relaxation; it also includes practical decisions about time, responsibilities, support and personal limits.",
    practice:
      "Make small adjustments where possible. Communicate limits respectfully and remember that a sustainable routine needs flexibility.",
    days: [
      { title: "Understanding personal boundaries", focus: "What boundaries are designed to protect", exercise: "Identify one boundary related to time, energy, privacy or communication. Write why it matters." },
      { title: "Recognising overcommitment", focus: "When responsibilities exceed available capacity", exercise: "List your current commitments. Identify one that could be reduced, shared or rescheduled." },
      { title: "Practising a respectful no", focus: "Declining requests without unnecessary guilt", exercise: "Write a short response declining a request you cannot reasonably accept. Keep it polite and clear." },
      { title: "Understanding people-pleasing", focus: "When approval becomes more important than your needs", exercise: "Notice one situation where you agree automatically. Pause and consider what you actually want or can manage." },
      { title: "Protecting your personal time", focus: "Making space for recovery and interests", exercise: "Choose a short period this week that you will protect for rest or something meaningful." },
      { title: "Balancing giving and receiving", focus: "Making sure support is not entirely one-sided", exercise: "Reflect on where you give support and where you receive it. Identify one way to ask for a fairer balance." },
      { title: "Your balance check-in", focus: "How your responsibilities and needs are fitting together", exercise: "Review the week and rate your balance between effort, rest, connection and personal time. Choose one adjustment." },
      { title: "Making self-care practical", focus: "Choosing actions that meet real needs", exercise: "Identify your most important need today and choose one practical action that addresses it." },
      { title: "Reducing unnecessary obligations", focus: "Questioning commitments that no longer serve a purpose", exercise: "Review one recurring obligation. Consider whether it can be simplified or removed." },
      { title: "Managing interruptions", focus: "Protecting attention without becoming unavailable", exercise: "Choose one task and set a reasonable period when you will not respond to non-urgent interruptions." },
      { title: "Creating space between commitments", focus: "Avoiding a schedule with no breathing room", exercise: "Add a short transition or recovery period between two activities where practical." },
      { title: "Recognising emotional labour", focus: "Noticing the effort involved in managing other people's needs", exercise: "Reflect on one situation where you carry emotional responsibility. Identify what is yours to manage and what is not." },
      { title: "Asking others to share responsibility", focus: "Making practical expectations clearer", exercise: "Choose one responsibility that could be shared. Prepare a specific and respectful request." },
      { title: "Building a personal reset routine", focus: "Creating a reliable way to pause and regroup", exercise: "Design a short reset routine involving a change of position, a breath and one decision about what matters next." },
      { title: "Making room for unplanned rest", focus: "Allowing flexibility in your schedule", exercise: "Leave one small part of your day unallocated. Notice how it feels not to fill every available moment." },
      { title: "Recognising signs of overload", focus: "Identifying when your current pace is unsustainable", exercise: "List your early signs of overload. Decide what you can reduce when two or more appear together." },
      { title: "Setting digital boundaries", focus: "Choosing when technology deserves your attention", exercise: "Choose one digital boundary, such as a notification change or screen-free period, and try it today." },
      { title: "Creating a calmer home routine", focus: "Reducing friction in everyday responsibilities", exercise: "Choose one household routine and make it easier through preparation, sharing or a smaller standard." },
      { title: "Making space for your own interests", focus: "Maintaining activities that belong to you", exercise: "Schedule a small amount of time for an interest that is not connected to an obligation." },
      { title: "Responding to unreasonable demands", focus: "Recognising when a request exceeds your capacity", exercise: "Practise explaining what you can realistically offer and what you cannot take on." },
      { title: "Understanding rest without guilt", focus: "Letting recovery be worthwhile in itself", exercise: "Take a short rest without using it to catch up on another task. Notice any thoughts that make this difficult." },
      { title: "Creating a boundary follow-through plan", focus: "Maintaining limits when they are tested", exercise: "Choose a boundary you have communicated. Decide how you will respond calmly if it is challenged." },
      { title: "Balancing work and personal life", focus: "Creating clearer transitions between roles", exercise: "Choose one transition that separates work or responsibilities from personal time. Practise it today." },
      { title: "Recognising hidden expectations", focus: "The standards you assume you must meet", exercise: "Write down an expectation you rarely question. Consider whether it is necessary or whether a simpler standard would be enough." },
      { title: "Practising self-respect", focus: "Treating your needs as legitimate", exercise: "Make one decision today that respects a genuine personal need while remaining considerate of others." },
      { title: "Making a realistic care plan", focus: "Preparing for periods when capacity is limited", exercise: "Write a short plan for a low-energy day, including essentials, support and one comforting activity." },
      { title: "Recognising when to renegotiate", focus: "Updating agreements as circumstances change", exercise: "Identify one arrangement that no longer works well. Consider how you could raise a practical adjustment." },
      { title: "Finding balance without perfection", focus: "Accepting that different days require different approaches", exercise: "Describe what a balanced day would look like during a busy period and during a quieter period." },
      { title: "Choosing what to protect", focus: "Identifying the routines and relationships that matter most", exercise: "Choose three things you want to protect in your life. Write one practical way to make each more secure." },
      { title: "Your August review", focus: "Creating a more sustainable relationship with your time and energy", exercise: "Choose one boundary, one self-care habit and one responsibility to review during September." },
    ],
  },
  {
    month: "September",
    theme: "Adaptability and new challenges",
    introduction:
      "Life changes continually. This month focuses on adjusting to new circumstances, managing transitions and responding constructively when plans or expectations change.",
    learning:
      "Adaptability does not mean agreeing to every change or ignoring its impact. It means understanding what has changed, identifying what remains important and choosing a workable response.",
    practice:
      "Use reflection to distinguish what needs acceptance, what needs action and what needs support. Give yourself time to adjust.",
    days: [
      { title: "Understanding how you respond to change", focus: "Your usual reactions when circumstances shift", exercise: "Think of a recent change. Record your first reaction, what concerned you and what eventually helped." },
      { title: "Identifying what remains steady", focus: "Finding continuity during changing circumstances", exercise: "List three routines, relationships or values that can provide stability during a period of change." },
      { title: "Making sense of transitions", focus: "Recognising that change can involve mixed feelings", exercise: "Write about a transition you are experiencing. Give space to both the opportunities and the things you may miss." },
      { title: "Managing the unknown", focus: "Responding when information is incomplete", exercise: "Separate what is confirmed from what is still uncertain. Identify when you will next review the situation." },
      { title: "Preparing for a new situation", focus: "Building confidence through sensible preparation", exercise: "Choose an upcoming change. Identify what you can prepare and what you will learn as you go." },
      { title: "Letting go of an outdated plan", focus: "Adapting without treating change as failure", exercise: "Review a plan that no longer fits. Write what you can preserve and what needs to change." },
      { title: "Your adaptability check-in", focus: "How you have responded to changing circumstances", exercise: "Identify one recent adjustment you made. Record what helped and what you would repeat next time." },
      { title: "Approaching a challenge gradually", focus: "Breaking unfamiliar situations into manageable steps", exercise: "Choose an unfamiliar task. Identify one small step that will help you become more comfortable with it." },
      { title: "Learning from new experiences", focus: "Using curiosity instead of demanding immediate competence", exercise: "Try one unfamiliar activity or approach. Record what surprised you and what you learned." },
      { title: "Managing competing possibilities", focus: "Making a decision when several options seem possible", exercise: "Compare two options using your values, practical needs and available information." },
      { title: "Responding to unexpected feedback", focus: "Remaining open without accepting every judgement", exercise: "Consider feedback you have received. Identify any useful information and any part you can reasonably set aside." },
      { title: "Adjusting your expectations", focus: "Allowing a new situation to have a different rhythm", exercise: "Identify one expectation that may not fit current circumstances. Rewrite it in a more flexible form." },
      { title: "Finding stability in routine", focus: "Using familiar habits during periods of uncertainty", exercise: "Choose one simple routine to maintain even when other parts of life are changing." },
      { title: "Building confidence in unfamiliar settings", focus: "Giving yourself permission to learn", exercise: "Choose one situation where you feel inexperienced. Prepare one question you could ask to help you learn." },
      { title: "Managing change-related stress", focus: "Recognising the effort involved in adjustment", exercise: "List the changes currently requiring your attention. Choose one area where you can reduce additional pressure." },
      { title: "Creating options rather than ultimatums", focus: "Finding more than one way forward", exercise: "Take a difficult decision and generate three possible routes, including a temporary or trial option." },
      { title: "Recognising what you have outgrown", focus: "Noticing when an old approach no longer fits", exercise: "Identify one habit, assumption or commitment that may no longer serve you. Consider a small experiment with an alternative." },
      { title: "Making peace with imperfect timing", focus: "Accepting that progress does not follow a perfect schedule", exercise: "Choose a delayed goal. Decide whether to restart, revise the timing or release the expectation." },
      { title: "Finding support during transitions", focus: "Communicating what would make change easier", exercise: "Identify one person who could support you through a current transition. Decide what practical help to request." },
      { title: "Practising flexibility with plans", focus: "Responding calmly when the day changes", exercise: "When a plan changes today, pause and identify the next useful action rather than trying to restore the entire original plan." },
      { title: "Recognising hidden opportunities", focus: "Remaining open to positive possibilities", exercise: "Consider whether a recent change has created any new options. Record one possibility without forcing yourself to feel positive." },
      { title: "Handling disappointment during change", focus: "Acknowledging losses while moving forward", exercise: "Write about something you hoped would happen. Acknowledge the disappointment and identify what still matters." },
      { title: "Strengthening your learning mindset", focus: "Seeing ability as something that can develop", exercise: "Choose a skill you find difficult. Write what practice, feedback or support could help you improve." },
      { title: "Creating a change response plan", focus: "Knowing what to do when circumstances shift", exercise: "Write a four-step plan: pause, understand the change, identify options and choose the next practical action." },
      { title: "Revisiting your priorities", focus: "Checking whether your priorities still fit", exercise: "Review your main priorities. Identify one that has become more important and one that may need less attention." },
      { title: "Managing several changes at once", focus: "Reducing overload during multiple transitions", exercise: "List the changes affecting you. Choose the one that requires attention first and postpone non-essential decisions." },
      { title: "Accepting a slower adjustment", focus: "Giving yourself time to settle", exercise: "Identify one area where you expect yourself to adapt quickly. Set a more compassionate and realistic timeframe." },
      { title: "Recognising your ability to begin again", focus: "Using previous experience to support a fresh start", exercise: "Write about a time you started again after disruption. Identify one lesson you can use now." },
      { title: "Finding direction after change", focus: "Choosing a next step when the old plan has ended", exercise: "Write what you want to preserve, what you want to leave behind and one new direction to explore." },
      { title: "Your September review", focus: "The skills that help you adapt", exercise: "Choose three principles for responding to future change. Keep them somewhere you can revisit." },
    ],
  },
  {
    month: "October",
    theme: "Connection, compassion and belonging",
    introduction:
      "This month brings attention to kindness, compassion, belonging and the way you relate to yourself and others. It explores how supportive connections and everyday acts of care can contribute to a steadier life.",
    learning:
      "Compassion combines understanding with a willingness to respond helpfully. It does not require ignoring difficult behaviour or abandoning boundaries. Belonging grows through safe, meaningful and reciprocal connection.",
    practice:
      "Practise small expressions of kindness while maintaining your own needs. Notice where connection feels genuine and where additional boundaries are necessary.",
    days: [
      { title: "Understanding self-compassion", focus: "Responding to yourself with fairness and care", exercise: "Write what you would say to a friend facing your current difficulty. Offer yourself the same realistic kindness." },
      { title: "Recognising shared human experience", focus: "Remembering that difficulty is part of being human", exercise: "Think of a struggle you feel alone with. Consider how many other people may experience something similar." },
      { title: "Practising everyday kindness", focus: "Small actions that communicate care", exercise: "Choose one thoughtful action for another person that is appropriate and manageable." },
      { title: "Understanding belonging", focus: "Where you feel accepted and able to be yourself", exercise: "Identify a place or relationship where you feel you belong. Write what creates that feeling." },
      { title: "Building a kinder inner voice", focus: "Replacing harsh judgement with useful guidance", exercise: "Rewrite one self-critical statement as a supportive but honest instruction." },
      { title: "Recognising loneliness", focus: "Understanding the difference between being alone and feeling disconnected", exercise: "Notice whether you need company, understanding or a stronger sense of participation. Choose one small action." },
      { title: "Your connection check-in", focus: "The relationships and communities that support you", exercise: "Reflect on where you feel most connected. Identify one opportunity to strengthen that connection." },
      { title: "Practising appreciation", focus: "Noticing the people and experiences you value", exercise: "Write three specific things you appreciate today. Include ordinary experiences rather than only major events." },
      { title: "Showing compassion without overextending", focus: "Caring while respecting your own capacity", exercise: "Consider a situation where you want to help. Decide what you can offer without neglecting your own needs." },
      { title: "Understanding different life experiences", focus: "Approaching differences with curiosity", exercise: "Listen to a viewpoint or experience different from your own. Identify one thing you learned without needing to agree with everything." },
      { title: "Reducing harsh self-judgement", focus: "Separating accountability from self-punishment", exercise: "Choose one thing you regret. Identify a constructive lesson and one way to stop repeating unnecessary criticism." },
      { title: "Creating moments of connection", focus: "Giving attention to ordinary shared experiences", exercise: "Spend time with someone without multitasking. Notice what makes the interaction feel genuine." },
      { title: "Understanding the need for solitude", focus: "Recognising when time alone is restorative", exercise: "Choose a short period of intentional solitude. Notice whether it helps you feel clearer or more settled." },
      { title: "Offering encouragement", focus: "Helping others recognise their own progress", exercise: "Offer someone specific encouragement about an effort or quality you have genuinely noticed." },
      { title: "Accepting care from others", focus: "Allowing yourself to receive support", exercise: "When someone offers appropriate help or kindness, practise accepting it without immediately dismissing the gesture." },
      { title: "Repairing your relationship with yourself", focus: "Responding to past choices with understanding", exercise: "Write a short compassionate note about a past version of yourself who was doing their best with the resources available." },
      { title: "Recognising safe connection", focus: "The qualities of respectful and supportive relationships", exercise: "List the behaviours that help you feel emotionally safe with someone. Compare them with your current connections." },
      { title: "Practising gratitude without pressure", focus: "Acknowledging positive experiences alongside difficulty", exercise: "Identify one thing you appreciate while also allowing any difficult feelings you may be experiencing." },
      { title: "Making space for shared joy", focus: "Creating opportunities for enjoyable connection", exercise: "Plan one simple shared activity that does not need to be expensive or elaborate." },
      { title: "Understanding compassion fatigue", focus: "Recognising when caring responsibilities become draining", exercise: "Notice whether supporting others has affected your energy. Identify one boundary or recovery action that may help." },
      { title: "Treating mistakes with understanding", focus: "Responding to imperfection without humiliation", exercise: "Write a fair account of a recent mistake. Include what you can learn and what you can forgive yourself for." },
      { title: "Strengthening community connection", focus: "Finding opportunities to participate and contribute", exercise: "Identify one group, community or shared interest you could explore at a comfortable pace." },
      { title: "Listening to understand", focus: "Allowing another person's experience to be different from yours", exercise: "Ask someone an open question and listen to their answer without immediately relating it to your own experience." },
      { title: "Making room for vulnerability", focus: "Sharing honestly when it is safe and appropriate", exercise: "Consider one thing you could share with a trusted person to help them understand you better." },
      { title: "Recognising your worth beyond usefulness", focus: "Valuing yourself beyond what you do for others", exercise: "Write five qualities you value in yourself that are not based on productivity or service." },
      { title: "Practising compassionate boundaries", focus: "Combining kindness with clear limits", exercise: "Write a boundary statement that communicates care while making your limit clear." },
      { title: "Understanding relationship repair", focus: "Small actions that rebuild trust", exercise: "Identify one relationship where a respectful conversation or simple gesture could improve connection." },
      { title: "Creating a personal kindness habit", focus: "Making compassion part of ordinary life", exercise: "Choose one repeatable act of kindness towards yourself or another person." },
      { title: "Recognising where you belong", focus: "Identifying environments that allow you to be yourself", exercise: "Write what you need from a supportive environment and one way to move towards it." },
      { title: "Your October review", focus: "The role of compassion and connection in your wellbeing", exercise: "Choose one self-compassion practice and one relationship habit to continue in November." },
    ],
  },
  {
    month: "November",
    theme: "Sustaining progress and preventing overload",
    introduction:
      "This month focuses on maintaining the changes you have made, recognising early signs of pressure and responding when old patterns return. Progress becomes more sustainable when it includes flexibility and recovery.",
    learning:
      "Habits are more likely to last when they are realistic, personally meaningful and easy to restart. Setbacks are information about circumstances and strategies, not proof that progress has disappeared.",
    practice:
      "Review what works, simplify what does not and prepare for difficult periods. Aim for a system you can return to rather than a perfect routine you cannot maintain.",
    days: [
      { title: "Reviewing your progress so far", focus: "Recognising changes across the year", exercise: "Look back at your earlier reflections. Identify three changes in awareness, behaviour or confidence." },
      { title: "Understanding what makes habits last", focus: "The role of cues, repetition and realistic effort", exercise: "Choose one habit you want to maintain. Identify its cue, smallest version and a simple way to track it." },
      { title: "Recognising early warning signs", focus: "Noticing when your wellbeing needs attention", exercise: "Write down your personal early warning signs. Choose one response for the first sign you notice." },
      { title: "Creating a plan for difficult weeks", focus: "Maintaining essentials when capacity is low", exercise: "Create a reduced routine containing only the actions that most support your wellbeing." },
      { title: "Making habits easier to restart", focus: "Removing the pressure to make up for missed days", exercise: "Choose one interrupted habit. Define a restart action that takes no more than five minutes." },
      { title: "Recognising unhelpful routines", focus: "Identifying habits that no longer serve you", exercise: "Notice one repeated behaviour that leaves you worse off. Identify the situation that triggers it and an alternative response." },
      { title: "Your sustainability check-in", focus: "Whether your current approach is manageable", exercise: "Review your routines and rate how sustainable they feel. Simplify one that requires too much effort." },
      { title: "Protecting the habits that matter", focus: "Prioritising a small number of useful routines", exercise: "Choose three habits that make the greatest positive difference. Decide how to protect them during busy periods." },
      { title: "Planning around predictable pressure", focus: "Preparing for recurring demanding periods", exercise: "Identify a time or situation when pressure usually increases. Prepare one practical adjustment in advance." },
      { title: "Understanding the cost of overthinking", focus: "Recognising when reflection becomes repetitive", exercise: "Notice one issue you repeatedly think about. Decide whether it needs action, a decision or permission to wait." },
      { title: "Managing your expectations of progress", focus: "Allowing development to be uneven", exercise: "Write what progress realistically looks like over the next month, including the possibility of difficult days." },
      { title: "Creating a personal warning system", focus: "Connecting signs of overload with useful responses", exercise: "Pair three warning signs with three specific actions you can take when they appear." },
      { title: "Keeping support accessible", focus: "Making it easier to reach out before pressure grows", exercise: "Update your list of supportive people and practical resources. Decide how you would contact one of them." },
      { title: "Reviewing your digital habits", focus: "Maintaining healthy technology boundaries", exercise: "Identify one digital habit that has returned. Choose a realistic adjustment rather than imposing an extreme restriction." },
      { title: "Protecting sleep during busy periods", focus: "Maintaining supportive sleep routines", exercise: "Choose one evening habit that helps you wind down and make it easier to repeat this week." },
      { title: "Recognising when to ask for more help", focus: "Knowing when self-help is not enough", exercise: "Consider whether a current difficulty would benefit from professional, practical or personal support. Identify an appropriate route." },
      { title: "Letting go of unnecessary tracking", focus: "Keeping reflection useful rather than burdensome", exercise: "Review what you track. Keep only the information that genuinely helps you understand or improve your wellbeing." },
      { title: "Maintaining motivation through meaning", focus: "Reconnecting with the reason behind a habit", exercise: "Choose one habit that has become repetitive. Write why it matters and how you could make it more enjoyable." },
      { title: "Responding when old patterns return", focus: "Using awareness instead of self-criticism", exercise: "Identify an old pattern that has reappeared. Write what may have triggered it and one response you can try." },
      { title: "Creating a balanced review", focus: "Evaluating progress without focusing only on gaps", exercise: "Write what is working, what needs adjustment and what you are ready to stop doing." },
      { title: "Strengthening your recovery routine", focus: "Returning to balance after demanding experiences", exercise: "Choose three actions that help you recover after a difficult day. Practise one today." },
      { title: "Making realistic commitments", focus: "Choosing fewer commitments and following through", exercise: "Review one promise you have made to yourself. Adjust its size or timing so it fits your current circumstances." },
      { title: "Recognising signs of renewed balance", focus: "Noticing when your routines are supporting you", exercise: "Identify three signs that tell you life is feeling more manageable. Consider what is contributing to them." },
      { title: "Preparing for unexpected disruption", focus: "Keeping flexibility in your wellbeing plan", exercise: "Write a simple alternative for one important habit in case your usual routine becomes unavailable." },
      { title: "Maintaining meaningful connection", focus: "Preventing responsibilities from crowding out relationships", exercise: "Choose one small action to maintain an important connection during a busy week." },
      { title: "Revisiting personal boundaries", focus: "Checking whether limits still fit your circumstances", exercise: "Review one boundary. Decide whether it needs strengthening, communicating or adjusting." },
      { title: "Recognising the value of consistency", focus: "Appreciating repeated small actions", exercise: "Write down a small action you have repeated. Describe its cumulative value rather than judging any single day." },
      { title: "Creating a personal maintenance plan", focus: "Choosing what to continue after this programme", exercise: "List the routines, reflections and support systems you want to maintain over the coming months." },
      { title: "Making peace with unfinished goals", focus: "Separating unfinished work from personal failure", exercise: "Choose one unfinished goal. Decide whether to continue, revise, pause or release it." },
      { title: "Your November review", focus: "Making your progress sustainable", exercise: "Choose three habits to maintain and one early warning sign to monitor during December." },
    ],
  },
  {
    month: "December",
    theme: "Integration and your next chapter",
    introduction:
      "The final month brings together the awareness, skills and routines developed throughout the year. It is an opportunity to recognise your progress, consider what has changed and create a realistic plan for the future.",
    learning:
      "Lasting development is not a finished state. It involves returning to useful skills, adapting to changing circumstances and seeking support when needed. Your progress is measured by how you learn and respond, not by never struggling again.",
    practice:
      "Use this month to consolidate rather than rush. Choose the lessons that matter most, recognise the effort you have made and create a personal approach you can continue beyond the programme.",
    days: [
      { title: "Looking back with perspective", focus: "Seeing the year as a whole", exercise: "Write a short account of where you began and what has happened since. Include both difficult and positive experiences." },
      { title: "Recognising your personal growth", focus: "Identifying changes in how you understand yourself", exercise: "List five things you understand about yourself now that were less clear at the beginning of the year." },
      { title: "Reviewing your emotional skills", focus: "The ways you now respond to feelings", exercise: "Choose three emotional skills you have practised. Describe a real situation where each could help." },
      { title: "Recognising changes in your thinking", focus: "Noticing more balanced ways of interpreting experiences", exercise: "Compare an earlier thought pattern with how you might approach the same situation now." },
      { title: "Reviewing your daily foundations", focus: "The routines that support your wellbeing", exercise: "Identify the daily habits that have made the greatest difference. Decide which are realistic to maintain." },
      { title: "Celebrating your persistence", focus: "Recognising the effort involved in continuing", exercise: "Write about a time you continued despite difficulty. Acknowledge the decisions and support that helped." },
      { title: "Your integration check-in", focus: "What you want to carry into the future", exercise: "Choose three lessons from the year that feel particularly important. Explain how each could remain part of your life." },
      { title: "Revisiting your values", focus: "Checking what matters most now", exercise: "Review the values you identified earlier in the year. Note anything that has changed or become clearer." },
      { title: "Reviewing your relationships", focus: "The connections you want to nurture", exercise: "Identify the relationships and communities that support your wellbeing. Choose one way to maintain each important connection." },
      { title: "Recognising your boundaries", focus: "What you have learned about protecting your needs", exercise: "Write three boundaries that help you live more sustainably. Consider how you will communicate them in future." },
      { title: "Understanding your resilience", focus: "How you recover and adapt", exercise: "Choose a difficult experience from the year. Record what helped you recover and what you would remember next time." },
      { title: "Revisiting your goals", focus: "Deciding which ambitions still matter", exercise: "Review your goals and sort them into continue, change, pause or release. Do not keep a goal simply because you once chose it." },
      { title: "Recognising the support you need", focus: "Understanding when and how to reach out", exercise: "Update your personal support plan. Include trusted people, practical help and professional support where appropriate." },
      { title: "Creating your personal wellbeing principles", focus: "Turning your learning into simple guidance", exercise: "Write five short principles you want to use when making decisions about your wellbeing." },
      { title: "Preparing for a difficult day", focus: "Using your skills when life becomes demanding", exercise: "Create a one-page difficult-day plan with warning signs, helpful actions and people you can contact." },
      { title: "Choosing what to stop carrying", focus: "Releasing expectations that no longer serve you", exercise: "Identify one unrealistic expectation or unnecessary pressure you are willing to reconsider." },
      { title: "Recognising what you enjoy", focus: "Protecting positive experiences in everyday life", exercise: "List five activities or experiences you want to make more room for. Choose one to schedule." },
      { title: "Building a flexible weekly rhythm", focus: "Combining responsibility, connection and recovery", exercise: "Sketch a realistic week that includes important responsibilities, rest, movement and meaningful connection." },
      { title: "Planning for continued learning", focus: "Keeping curiosity and development alive", exercise: "Choose one area you would like to keep exploring. Identify a small way to learn more over the next month." },
      { title: "Recognising your changing needs", focus: "Allowing your wellbeing plan to evolve", exercise: "Write how your needs might change during different life circumstances. Identify what you will review when that happens." },
      { title: "Creating a personal reset", focus: "Knowing how to return to helpful routines", exercise: "Design a short reset routine for when you feel disconnected from your priorities or habits." },
      { title: "Acknowledging what remains difficult", focus: "Being honest about areas that still need attention", exercise: "Identify one challenge that has not disappeared. Consider what additional support or a different approach might be useful." },
      { title: "Recognising the progress you cannot measure", focus: "Internal changes that may not appear in a checklist", exercise: "Write about a change in patience, awareness, self-respect or communication that matters to you." },
      { title: "Creating a three-month direction", focus: "Turning your learning into a manageable next chapter", exercise: "Choose one priority for the next three months and identify a small action for the first week." },
      { title: "Making a commitment to yourself", focus: "Choosing a promise that respects your capacity", exercise: "Write one realistic commitment to your wellbeing. Include how you will respond if circumstances make it difficult." },
      { title: "Preparing for future uncertainty", focus: "Remembering the skills you can use when answers are unclear", exercise: "Write a reminder of how you can pause, assess what you know, identify options and take the next useful step." },
      { title: "Recognising your own support needs", focus: "Understanding that independence and support can work together", exercise: "Identify what you can manage independently and where support makes life healthier or more sustainable." },
      { title: "Writing a letter to your future self", focus: "Remembering what you have learned", exercise: "Write a letter to yourself six months from now. Include what matters, what you have learned and what you hope to remember." },
      { title: "Bringing your skills together", focus: "Combining awareness, emotional skills and practical habits", exercise: "Choose one realistic challenge and write how you could use three skills from this programme to respond." },
      { title: "Your year of wellbeing review", focus: "Recognising the journey you have completed", exercise: "Review the year and write your five most important discoveries. Give yourself credit for the effort involved." },
      { title: "Your next chapter", focus: "Moving forward with awareness, flexibility and self-trust", exercise: "Write a personal plan for the next stage of your life. Choose what to continue, what to develop and where you will seek support when needed." },
    ],
  },
];

function buildLessons(): ProgrammeLesson[] {
  const lessons: ProgrammeLesson[] = [];
  let day = 1;

  for (const month of months) {
    for (const plan of month.days) {
      lessons.push({
        programmeId: "365-day",
        day,
        title: plan.title,
        subtitle: `${month.theme} · ${plan.focus}`,
        duration: 12,
        introduction:
          `${month.introduction}\n\nToday you will explore ${plan.focus.toLowerCase()}. There is no need to make a dramatic change. The purpose is to understand your experience and choose one useful action.`,
        education: [
          {
            heading: `Understanding ${plan.focus.toLowerCase()}`,
            body:
              `${month.learning}\n\nIn today's lesson, the important point is to notice how ${plan.focus.toLowerCase()} affects your everyday experience. Your circumstances are individual, so use the ideas here as prompts for reflection rather than fixed rules.`,
          },
          {
            heading: "Putting the learning into practice",
            body:
              `${month.practice}\n\nA useful approach is to start small, notice what happens and make adjustments based on your experience. If an exercise does not suit your circumstances, adapt it or leave it aside. Progress should support your wellbeing, not become another source of pressure.`,
          },
          {
            heading: "Building lasting understanding",
            body:
              `This is part of your wider work on ${month.theme.toLowerCase()}. Consider how today's learning connects with previous experiences. You may notice patterns becoming clearer as you revisit these ideas throughout the year.`,
          },
        ],
        exercise: {
          title: plan.exercise.includes(".")
            ? "Your daily practice"
            : "Your daily practice",
          instructions: [
            plan.exercise,
            "Take a moment afterwards to notice what you experienced. There is no required result.",
            "If the exercise feels unsuitable today, make it smaller or choose a gentler alternative.",
          ],
        },
        reflection:
          `What have you noticed about ${plan.focus.toLowerCase()} today? What felt useful, difficult or unexpected? What is one small thing you would like to remember?`,
        takeaway:
          `Today is an opportunity to understand ${plan.focus.toLowerCase()} a little better. Small, thoughtful actions can contribute to lasting change when they fit your real life.`,
      });

      day += 1;
    }
  }

  return lessons;
}

const lessons = buildLessons();

export const programme365Day: ProgrammeLessonCollection = {
  programmeId: "365-day",
  duration: 365,
  lessons,
};

export function get365DayLesson(day: number): ProgrammeLesson | undefined {
  return lessons.find((lesson) => lesson.day === day);
}
