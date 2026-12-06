import Link from 'next/link';
import type { Metadata } from 'next';
import { listPublishedPosts } from '../posts';
import { listLinkClass } from '../content-list';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Posts on tech, leadership, and everything in between.',
  alternates: {
    canonical: '/writing',
  },
};

export default function WritingPage() {
  const sorted = listPublishedPosts();

  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight pt-12 mb-10">Writing</h1>
      <div className="space-y-6">
        {sorted.map((post) => (
          <div key={post.slug}>
            <Link
              href={`/writing/${post.slug}`}
              className={`font-medium ${listLinkClass}`}
            >
              {post.title}
            </Link>
            <div className="text-sm text-muted">
              {post.date}{post.tags.length > 0 && ` · ${post.tags.join(', ')}`}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
