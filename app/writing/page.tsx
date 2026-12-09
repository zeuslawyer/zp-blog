import { Suspense } from 'react';
import type { Metadata } from 'next';
import { listPublishedPosts } from '../posts';
import { PostList, PostListView } from './post-list';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Posts on tech, leadership, and everything in between.',
  alternates: {
    canonical: '/writing',
  },
};

export default function WritingPage() {
  const posts = listPublishedPosts();

  // The prebuilt HTML shows page 1 of all posts; the browser then applies ?tag= and ?page=.
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight pt-12 mb-10">Writing</h1>
      <Suspense fallback={<PostListView posts={posts} tag={null} page={1} />}>
        <PostList posts={posts} />
      </Suspense>
    </section>
  );
}
