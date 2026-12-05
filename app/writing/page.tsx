import Link from 'next/link';
import type { Metadata } from 'next';
import { posts } from '../posts';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Posts on tech, leadership, and everything in between.',
  alternates: {
    canonical: '/writing',
  },
};

export default function WritingPage() {
  const sorted = posts
    .filter((post) => !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <section>
      <h1 className="font-medium pt-12 mb-8">Writing</h1>
      <div className="space-y-6">
        {sorted.map((post) => (
          <div key={post.slug}>
            <Link
              href={`/writing/${post.slug}`}
              className="text-gray-900 dark:text-zinc-100 hover:text-blue-500 dark:hover:text-blue-400 font-medium"
            >
              {post.title}
            </Link>
            <div className="text-sm text-gray-500 dark:text-zinc-400">
              {post.date} · {post.tags.join(', ')}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
