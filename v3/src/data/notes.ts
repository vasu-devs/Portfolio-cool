import { benchmark } from './benchmark.ts';
import { work } from './work.ts';

const graph = 'https://github.com/vasu-devs/Waldo/blob/a01dfd7c64594ab6155aa181273c43dc21becaa7/backend/GraphBrain/graph.py';
const waldo = {
  path: '/notes/waldo-pdf-rag',
  title: 'Testing PDF RAG with two charts in Waldo | Vasudev Siddh',
  heading: 'Where did the second chart go?',
  description: 'A controlled test of Waldo’s PDF search shows how a one-figure limit changes the evidence a language model sees when asked to compare two charts.',
  date: '2026-12-12',
  intro: 'Ask a PDF assistant to compare two charts. Search finds both, and both pass the relevance check. Can the model still see both charts when it writes the answer?',
  setup: 'I built Waldo to answer questions about PDFs, including charts and tables. I wanted to keep its answers readable by showing one figure at a time. In the version I tested, that choice also removed evidence before the answer model saw it.',
  caption: 'Waldo · Figure descriptions in the answer prompt',
  columns: ['Question', 'Search order', 'Relevance checks', 'Sent to model'],
  rows: [
    ['Compare Figure 2 with Figure 3.', '2, 3', '2 passed', '2 only'],
    ['Compare Figure 2 with Figure 3.', '3, 2', '2 passed', '3 only'],
    ['Describe Figure 2 and Figure 3.', '2, 3', 'Skipped', '2 and 3'],
  ],
  sections: [
    {
      heading: 'Isolating the missing evidence',
      text: [
        'In retrieval-augmented generation (RAG), the search results pass through several decisions before a model writes anything. To find the step that dropped the chart, I gave Waldo two synthetic figure records. Each carried a distinct text marker in the field that normally holds a description of the image.',
        'I ran the retrieval, grading, routing and prompt-building code from the public revision linked below. I supplied fixed search results and made the grading calls return “visual” for intent and “yes” for each figure. Then I counted the markers in the document section of the outgoing prompt. Looking only there matters because the question itself names both figures.',
      ],
    },
    {
      heading: 'Why order changed the result',
      text: [
        'Waldo keeps a flag that records whether it has already accepted a figure. The first relevant figure sets that flag. The second can get a “yes” from the grader and still be skipped. Reversing the search results flips which description survives.',
        'The retry decision checks whether the list of relevant documents is empty. One surviving figure is enough to continue. At that point, the code builds the answer prompt from the filtered list and has no way to recover the other description.',
      ],
    },
    {
      heading: 'Why “describe” behaved differently',
      text: [
        'Waldo treats “describe” as a general request. That branch accepts every retrieved record before the figure limit runs. It passed both descriptions through, but it also skipped the relevance checks. Changing a verb can expose a different code path even when the search results stay the same.',
      ],
    },
    {
      heading: 'The test I’d keep',
      text: [
        'For a question that names two figures, I’d check that both requested descriptions reach the answer prompt in either search order. I’d test the number of thumbnails separately. A reader could then see a single preview while the model still has the information it needs to compare both charts.',
        'That’s a proposed change. This test isolates the evidence available to the model. It uses no live PDF, vector database or model response, so it can’t establish how often this happens in real documents or how accurate an answer would be.',
      ],
    },
  ],
  sources: [
    { label: 'Waldo’s one-figure design', url: graph.replace('backend/GraphBrain/graph.py', 'README.md#L563-L570') },
    { label: 'Retrieval and record fields', url: graph + '#L121-L171' },
    { label: 'The general request shortcut', url: graph + '#L198-L214' },
    { label: 'Figure selection', url: graph + '#L289-L315' },
    { label: 'Building the answer prompt', url: graph + '#L340-L401' },
    { label: 'Retry decision', url: graph + '#L546-L565' },
  ],
} as const;

const project = (id: number) => {
  const item = work.find((w) => w.id === id);
  if (!item) throw new Error(`Missing project for article: ${id}`);
  return item;
};

export const notes = [
  { ...waldo, project: project(7), name: 'Waldo', label: 'Waldo retrieval test', topic: '/expertise/rag', more: 'More document search work' },
  { ...benchmark, project: project(11), name: 'Svara', label: 'Svara CPU benchmark', topic: '/expertise/voice-ai', more: 'More voice AI work' },
] as const;
export type Note = (typeof notes)[number];
export const notePages = Object.fromEntries(notes.map((note) => [note.path, note])) as Record<Note['path'], Note>;
export const noteFor = (path: string) => notes.find((note) => note.path === path);
