import type { Metadata } from 'next';
import { findPostBySlug } from './posts';

// The one place that names the site's domain. Change it here when the blog moves to its own domain.
export const SITE_URL = 'https://zp-blog.vercel.app';
export const SITE_NAME = 'Zubin Pratap';
export const X_HANDLE = '@zubinpratap';

/**
 * Build a post's page metadata from its entry in app/posts.ts, so the title lives in one place.
 * slug: the post's folder name under app/writing.
 * description: the summary shown by search results and link previews.
 * Returns the title, description, canonical URL, and the tags that X, LinkedIn, Slack
 * and Google read when someone shares the post. The page's h1 reads `metadata.title`.
 * Throws if no post has this slug, so a typo fails the build instead of shipping a blank title.
 */
export function buildPostMetadata(
  slug: string,
  description?: string,
): Metadata & { title: string } {
  const post = findPostBySlug(slug);
  if (!post) throw new Error(`No post "${slug}" in app/posts.ts`);

  const url = `/writing/${slug}`;
  const image = `/og/${slug}`;

  return {
    title: post.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      siteName: SITE_NAME,
      title: post.title,
      description,
      url,
      publishedTime: post.date,
      authors: [SITE_NAME],
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      creator: X_HANDLE,
      title: post.title,
      description,
      images: [image],
    },
  };
}
