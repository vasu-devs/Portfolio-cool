const source = 'https://github.com/vasu-devs/Svara/blob/6e4f3ebb538b838223868cefd8b9d8f2bc52145c';

// Keep the article, its plain-text export and its citations in sync.
export const benchmark = {
  path: '/notes/svara-linux-dictation',
  title: 'Moonshine vs faster-whisper on a Linux CPU | Vasudev Siddh',
  heading: 'What 54 ms means in Svara',
  description: 'Vasudev Siddh compares Moonshine and faster-whisper for offline dictation on Linux, with measured CPU latency, word error rates and links to the benchmark code.',
  date: '2026-12-12',
  intro: 'In my Linux dictation benchmark, Moonshine base processed the first slice of speech in 54 ms. That sounds like a promise about how soon you’ll see a word. The timer actually stops before I even check whether the decoder returned one.',
  setup: 'I was choosing a speech recognition engine for Svara, my offline dictation app. I ran the comparison on an Intel Core i7-13650HX CPU. Here are three of the configurations I tested with the same recordings.',
  caption: 'Svara Linux CPU benchmark',
  columns: ['Engine', 'First window median', 'Full clip p95', 'Word error rate'],
  rows: [
    ['Moonshine base', '54 ms', '708 ms', '5.56%'],
    ['faster-whisper base.en', '290 ms', '514 ms', '8.33%'],
    ['Moonshine base + Whisper small.en', '55 ms', '2283 ms', '4.17%'],
  ],
  sections: [
    {
      heading: 'Where the clock starts',
      text: [
        'For the first measurement, the audio is already in memory. I slice off the opening window, start a timer, call the streaming decoder and stop the timer as soon as it returns. The table shows the median across those calls. Recording the audio and typing into an editor both sit outside that interval.',
        'For the second measurement, the engine transcribes the entire clip. Here faster-whisper base.en finished ahead of Moonshine base at the 95th percentile. The live app can process just the remaining audio, so a whole-clip result can’t tell you how long you’ll wait after you stop speaking.',
      ],
    },
    {
      heading: 'Three clips, nine timings',
      text: [
        'The three recordings add up to 19.53 seconds. With the default three passes, the benchmark processes 58.59 seconds of audio. Replaying a recording gives me another timing for the same voice. It adds no new speech.',
        'That distinction matters for the slowest calls. With nine whole-clip timings, the code rounds the 95th percentile to the last item in the sorted list. One slow call sets the result.',
      ],
    },
    {
      heading: 'How much does one word cost?',
      text: [
        'I score the first full transcript of each clip and average the three word error rates. Each clip carries the same weight. One extra error in the eight-word clip adds 4.17 percentage points to the average. One extra error in the 30-word clip adds 1.11 points.',
        'The hybrid engine used Moonshine while I spoke and Whisper small.en for the full transcript. Its word error rate was 1.39 percentage points lower than Moonshine base alone. That gap is smaller than the effect of one error on the shortest clip. I chose Moonshine base for the CPU preview given its much shorter whole-clip time and similar first-window time.',
      ],
    },
    {
      heading: 'The test I’d run next',
      text: [
        'I’d record speech onset, the first word that stays on screen after revisions, and the final edit in the target app. I’d repeat that with different speakers, microphones, names and mid-sentence corrections. Those timestamps would let me separate the time spent listening, decoding and inserting text.',
        'To repeat the CPU comparison, pair each WAV file in bench/corpus with a matching reference transcript. Run ./run.sh --bench on the Linux preview for each engine with the same files. Keep the per-clip errors alongside the averages so you can see which sentences changed the result.',
      ],
    },
  ],
  sources: [
    { label: 'Linux settings and full results', url: source + '/LINUX.md#L55-L85' },
    { label: 'Decoder timing and error scoring', url: source + '/mywhisper/bench.py#L446-L531' },
    { label: 'Percentile calculation', url: source + '/mywhisper/bench.py#L311-L324' },
    { label: 'Reference audio and transcripts', url: source.replace('/blob/', '/tree/') + '/bench/corpus' },
    { label: 'Live final pass', url: source + '/mywhisper/asr/hybrid.py#L116-L138' },
  ],
} as const;
