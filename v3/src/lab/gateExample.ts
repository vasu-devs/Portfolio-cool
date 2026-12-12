// Shared by the interactive filter and its script-free version.
export const gateExample = {
  name: 'JustHireMe job filter',
  intro: 'Try a sample job or paste a listing. JustHireMe scores it in your browser and shows which details helped or hurt it.',
  heading: 'When does a job listing go stale?',
  steps: 'Choose “Backend engineer” and set Posted to 7 days ago. The sample scores 91. Change just the date to 8 days ago and the score drops to 56, below the 60 points needed to make the list.',
  explanation: 'JustHireMe counts full days. Once eight have passed, it deducts 35 points. The same job also scores 56 if you choose “no date”. Check the reason below the score to tell a missing date from an old listing.',
  source: 'https://github.com/vasu-devs/JustHireMe/blob/v1.7.0/backend/discovery/quality_gate.py',
  evidence: 'This browser demo matched the Python filter on the verdict, score and reason for 10 sample listings.',
} as const;
