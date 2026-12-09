'use client';

import { usePathname } from 'next/navigation';
import { findPostBySlug } from './posts';
import { SITE_NAME, SITE_URL } from './site';

// timeZone UTC: a date-only string like "2026-11-28" parses as UTC midnight,
// so formatting in local time could show the day before.
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * Shown under every post's h1: the publish date for readers, and article data (JSON-LD)
 * that Google reads to show the date and author in search results.
 * Both come from the post's entry in app/posts.ts, found from the URL (/writing/<slug>),
 * because MDX headings cannot pass props. Renders nothing on pages that are not posts,
 * such as the home page, which also has an h1.
 */
export function PostDateAndArticleData() {
  const post = findPostBySlug(usePathname().replace(/^\/writing\//, ''));
  if (!post) return null;

  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    author: { '@type': 'Person', name: SITE_NAME, url: SITE_URL },
    url: `${SITE_URL}/writing/${post.slug}`,
    image: `${SITE_URL}/og/${post.slug}`,
  };
  // Escape "<" so a title can never close the script tag early.
  const articleJson = JSON.stringify(articleData).replace(/</g, '\\u003c');

  return (
    <>
      <time dateTime={post.date} className="block mt-2 mb-6 text-sm text-muted tabular-nums">
        {dateFormat.format(new Date(post.date))}
      </time>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be raw JSON; "<" is escaped above. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleJson }} />
    </>
  );
}
