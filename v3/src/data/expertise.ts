import { work } from './work.ts';

function study(id: number, name: string, detail: string) {
  const project = work.find((item) => item.id === id);
  if (!project) throw new Error(`Missing case study ${id} for ${name}`);
  return { project, name, detail };
}

// The routes, rendered pages and crawler exports all use these same project records.
export const expertise = {
  '/expertise/voice-ai': {
    heading: 'Voice AI',
    title: 'Voice AI Engineer | Speech & Agent Evaluation | Vasudev Siddh',
    description: 'How Vasudev Siddh builds real-time voice agents, tests prompts in simulated conversations and measures offline speech recognition on a CPU.',
    lead: 'An interviewer hears “I’ve fixed it” while the bug is still on screen. What should it say next?',
    approach: 'In Socratis, I give the interviewer a live view of the code. It can check the claim against the latest edit and stay quiet while the candidate is still typing. A bug, a stall or a change of approach can prompt a question.',
    question: 'What makes a voice agent better?',
    answer: 'I test speech recognition and conversation quality separately. Time to first word tells me how quickly a transcript starts. Word error rate tells me what it missed. Neither tells me whether the interviewer interrupted a good line of reasoning. For that, I need to replay a conversation and examine the decision to speak.',
    cases: [
      study(16, 'Socratis', 'I pass editor changes to a live voice interviewer so it can ask about the code the candidate actually wrote.'),
      study(13, 'Odeon', 'I simulate difficult callers and score each conversation against several criteria. A prompt revision has to clear every threshold, so a high average can’t hide a failing test.'),
      study(11, 'Svara', 'On the same Linux CPU, Moonshine base decoded the first audio window in a median 54 ms, compared with 290 ms for faster-whisper base.en. Across three clips, the mean word error rates were 5.56% and 8.33% respectively.'),
    ],
  },
  '/expertise/rag': {
    heading: 'Document search',
    title: 'RAG Engineer | Document Search & Citations | Vasudev Siddh',
    description: 'Vasudev Siddh builds retrieval-augmented generation (RAG) systems for scanned PDFs, charts and numbered clauses, with source review and human escalation.',
    lead: 'If a chart contains the only copy of a number, what will a text search find?',
    approach: 'I build retrieval-augmented generation (RAG) systems that preserve the evidence people need to check an answer. For a chart, that means making the labels and values searchable. For a law, it means keeping the section number attached to its text.',
    question: 'Where did the answer go wrong?',
    answer: 'Take a question about a fee deadline. First, check whether the date made it out of the scanned circular. Then look at which year’s circular the search returned. Finally, compare the answer with the cited passage. Each failure calls for a different change to the parser, the ranking or the answer review.',
    cases: [
      study(7, 'Waldo', 'I use OCR for scanned pages and a vision model to transcribe figures. The system grades retrieved passages and can rewrite an unsuccessful query within a retry limit.'),
      study(18, 'NyaySaathi', 'I keep statutory sections intact and give exact reference matches priority when ranking passages. Two adjacent sections can sound almost identical and say different things.'),
      study(17, 'PolySEE', 'I show campus administrators the source passages and confidence behind each proposed answer. They decide what goes live. Uncertain questions go to a person.'),
    ],
  },
  '/expertise/browser-automation': {
    heading: 'Browser automation',
    title: 'Browser Automation Engineer | Playwright & AI | Vasudev Siddh',
    description: 'How Vasudev Siddh uses Selenium for scheduled data collection and Playwright for AI browser agents that report ambiguous targets and changes to the page.',
    lead: 'A browser agent clicks “Next” and reports success. How do you know it collected the second page?',
    approach: 'I separate the action from the result. On a paginated table I’d compare the row identifiers before and after the click. If only a loading spinner changed, the agent still has no evidence that it reached new records.',
    question: 'When does a script need an agent?',
    answer: 'For a report that lives in the same place each morning, I can schedule a browser script and check the result. When a caller describes a goal in words, the harder problem is choosing a target. If two tables both have a “Next” button, the caller needs enough context to choose between them before the browser acts.',
    cases: [
      study(52, 'Scheduled retrieval', 'For a service without an API, I built a Selenium job that maintains its login between runs, retrieves the requested information and delivers it to a messaging channel.'),
      study(65, 'jevbrowse', 'My Playwright prototype matches an intent to elements on the live page. It returns alternatives for ambiguous targets and reports what changed after each action. Agents can call it through an SDK or MCP.'),
      study(69, 'ClientFinder', 'I’m building a workspace that checks promising freelance listings again before review. It ranks leads and leaves the decision to contact someone with me.'),
    ],
  },
};

export const topics = Object.entries(expertise).map(([path, topic]) => ({
  ...topic, path: path as keyof typeof expertise,
}));
export type Topic = (typeof topics)[number];
export const topicForProject = (slug: string) => topics.find((topic) => topic.cases.some(({ project }) => project.slug === slug));
export const topicFor = (path: string) => topics.find((topic) => topic.path === path);
