/**
 * "Worth reading": posts by other people that I recommend.
 * Add one object per post. Newest additions at the top.
 *
 * Example:
 * {
 *   title: 'How we built X',
 *   author: 'Jane Doe',
 *   url: 'https://example.com/post',
 *   why: 'Best explanation of Y I have read.',
 * },
 */
export interface Reading {
  title: string;
  author: string;
  url: string;
  /** One short line on why it's worth reading. Optional. */
  why?: string;
}

export const reading: Reading[] = [
  {
    title: 'How to fix your entire life in 1 day',
    author: 'Dan Koe',
    url: 'https://x.com/thedankoe/status/2010751592346030461',
  },
  {
    title: 'How Discord Stores Trillions of Messages',
    author: 'Discord Engineering',
    url: 'https://discord.com/blog/how-discord-stores-trillions-of-messages',
  },
  {
    title: 'Attention Is All You Need',
    author: 'Vaswani et al.',
    url: 'https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf',
  },
];
