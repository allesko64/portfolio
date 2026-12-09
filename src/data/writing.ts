/**
 * External writing that lives off-site (e.g. X Articles).
 * Shown under Blog → My writing, merged with local Markdown posts by date.
 * Newest first.
 */
export interface ExternalWriting {
  title: string;
  description: string;
  date: Date;
  url: string;
}

export const externalWriting: ExternalWriting[] = [
  {
    title: 'Entry-Level Hiring Is Down 65%. The Skill Nobody Teaches Is Building the Factory.',
    description:
      'An OpenAI team shipped ~1M lines with 0 written by hand — and what that means for the skill that actually gets you hired.',
    date: new Date('2026-12-07'),
    url: 'https://x.com/ayush__64/status/2130003044347822498',
  },
  {
    title: 'How to Become an AI Engineer Before You Graduate',
    description:
      'You don’t need to grow your own wheat to cook a great meal — a practical path into AI engineering without a PhD.',
    date: new Date('2026-11-23'),
    url: 'https://x.com/ayush__64/status/2124942905500647551',
  },
];
