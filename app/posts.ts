export type Post = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
};

// Newest first. Add one entry here whenever you add a post under app/writing/<slug>.
export const posts: Post[] = [
  {
    slug: 'starting-new-roles',
    title: 'Starting New Roles: From Anxiety To Action',
    date: '2026-05-08',
    tags: ['leadership', 'career'],
  },
  {
    slug: '6-css-patterns',
    title: '6 CSS Patterns to Cut Boilerplate',
    date: '2026-06-30',
    tags: ['tech'],
  },
  {
    slug: '6-sneaky-javascript-patterns',
    title: '6 Sneaky JavaScript Patterns to Cut Boilerplate',
    date: '2026-06-30',
    tags: ['tech'],
  },
  {
    slug: '5-tiny-cli-tricks',
    title: '5 Tiny CLI Tricks You (Probably) Didn’t Know',
    date: '2026-06-30',
    tags: ['tech'],
  },
];
