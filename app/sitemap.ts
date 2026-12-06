import { promises as fs } from 'fs';
import path from 'path';
import { posts as allPosts } from './posts';

const SITE_URL = 'https://zp-blog.vercel.app';

async function getPostSlugs(dir: string) {
  const entries = await fs.readdir(dir, {
    recursive: true,
    withFileTypes: true
  });
  return entries
    .filter((entry) => entry.isFile() && entry.name === 'page.mdx')
    .map((entry) => {
      const relativePath = path.relative(
        dir,
        path.join(entry.parentPath, entry.name)
      );
      return path.dirname(relativePath);
    })
    .map((slug) => slug.replace(/\\/g, '/'));
}

export default async function sitemap() {
  const writingDirectory = path.join(process.cwd(), 'app', 'writing');
  const drafts = new Set(allPosts.filter((p) => p.draft).map((p) => p.slug));
  const slugs = (await getPostSlugs(writingDirectory)).filter(
    (slug) => !drafts.has(slug)
  );

  const posts = slugs.map((slug) => ({
    url: `${SITE_URL}/writing/${slug}`,
    lastModified: new Date().toISOString()
  }));

  const routes = ['', '/writing', '/content', '/podcast'].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date().toISOString()
  }));

  return [...routes, ...posts];
}
