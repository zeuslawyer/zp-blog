'use client';

import { usePathname } from 'next/navigation';
import { posts } from './posts';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/**
 * Small date line shown under a post's title, read from the post's `date` in app/posts.ts,
 * so each post's date lives in one place.
 * Takes no props: finds the post from the current URL (/writing/<slug>).
 * Returns nothing on pages that are not posts (e.g. the home page, which also has an h1).
 */
export function PostDate() {
  const slug = usePathname().replace(/^\/writing\//, '');
  const post = posts.find((p) => p.slug === slug);
  if (!post) return null;

  // Split the ISO string instead of new Date(): avoids timezone shifts to the day before.
  const [year, month, day] = post.date.split('-').map(Number);
  return (
    <time dateTime={post.date} className="block mt-2 mb-6 text-sm text-muted tabular-nums">
      {day} {MONTHS[month - 1]} {year}
    </time>
  );
}
