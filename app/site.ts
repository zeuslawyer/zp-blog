import type { Metadata } from 'next';
import { posts } from './posts';

// The one place that names the site's domain. Change it here when the blog moves to its own domain.
export const SITE_URL = 'https://zp-blog.vercel.app';
export const SITE_NAME = 'Zubin Pratap';
export const X_HANDLE = '@zubinpratap';

type PostMetadata = {
  title: string;
  description?: string;
  alternates: { canonical: string };
};

/**
 * Add the tags that X, LinkedIn, Slack and Google read when someone shares a post:
 * title, description, publish date, author and a preview image.
 * meta: the post's own metadata from its page.mdx. Its canonical path (/writing/<slug>)
 * finds the post's date in app/posts.ts and its image at /og/<slug>.
 * Returns the same metadata plus `openGraph` and `twitter`.
 */
export function addShareTagsToPostMetadata(meta: PostMetadata): Metadata {
  const slug = meta.alternates.canonical.replace(/^\/writing\//, '');
  const post = posts.find((p) => p.slug === slug);
  const image = `/og/${slug}`;
  return {
    ...meta,
    openGraph: {
      type: 'article',
      siteName: SITE_NAME,
      title: meta.title,
      description: meta.description,
      url: meta.alternates.canonical,
      publishedTime: post?.date,
      authors: [SITE_NAME],
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      creator: X_HANDLE,
      title: meta.title,
      description: meta.description,
      images: [image],
    },
  };
}
