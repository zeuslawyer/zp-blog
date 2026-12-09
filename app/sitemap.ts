import type { MetadataRoute } from 'next';
import { listPublishedPosts } from './posts';
import { SITE_URL } from './site';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = listPublishedPosts();

  // Each post's date from app/posts.ts, so Google sees real publish dates, not the build time.
  const postEntries = posts.map((post) => ({
    url: `${SITE_URL}/writing/${post.slug}`,
    lastModified: post.date,
  }));

  // List pages change when the newest post appears.
  const routes = ['', '/writing', '/content', '/podcast'].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: posts[0]?.date,
  }));

  return [...routes, ...postEntries];
}
