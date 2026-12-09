'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { TAGS, type Post, type Tag } from '../posts';
import { listLinkClass } from '../content-list';

const POSTS_PER_PAGE = 15;

/** Builds a /writing link that keeps the tag filter. Page 1 and "all tags" stay out of the URL. */
function buildWritingHref(tag: Tag | null, page: number) {
  const params = new URLSearchParams();
  if (tag) params.set('tag', tag);
  if (page > 1) params.set('page', String(page));
  const query = params.toString();
  return query ? `/writing?${query}` : '/writing';
}

/**
 * The /writing post list: tag filter buttons, one page of posts, and Previous/Next links.
 * posts: published posts, newest first.
 * tag: show only posts with this tag; null shows all.
 * page: 1-based page number; out-of-range values are clamped.
 * Only tags that at least one post has get a button.
 */
export function PostListView({
  posts,
  tag,
  page,
}: {
  posts: Post[];
  tag: Tag | null;
  page: number;
}) {
  const tagsInUse = TAGS.filter((t) => posts.some((p) => p.tags.includes(t)));
  const filtered = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;
  const pageCount = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const current = Math.min(Math.max(1, page), pageCount);
  const shown = filtered.slice((current - 1) * POSTS_PER_PAGE, current * POSTS_PER_PAGE);

  const buildFilterLinkClass = (active: boolean) =>
    `capitalize ${active ? 'text-link underline underline-offset-4' : 'text-muted hover:text-link'}`;

  return (
    <>
      <nav aria-label="Filter by tag" className="flex gap-4 text-sm mb-8">
        <Link href={buildWritingHref(null, 1)} className={buildFilterLinkClass(tag === null)}>
          all
        </Link>
        {tagsInUse.map((t) => (
          <Link key={t} href={buildWritingHref(t, 1)} className={buildFilterLinkClass(tag === t)}>
            {t}
          </Link>
        ))}
      </nav>

      <div className="space-y-6">
        {shown.map((post) => (
          <div key={post.slug}>
            <Link href={`/writing/${post.slug}`} className={`font-medium ${listLinkClass}`}>
              {post.title}
            </Link>
            <div className="text-sm text-muted">
              {post.date}
              {post.tags.length > 0 && ` · ${post.tags.join(', ')}`}
            </div>
          </div>
        ))}
      </div>

      {pageCount > 1 && (
        <nav aria-label="Pages" className="flex justify-between text-sm mt-10">
          {current > 1 ? (
            <Link href={buildWritingHref(tag, current - 1)} className="text-link hover:underline">
              ← Newer
            </Link>
          ) : (
            <span />
          )}
          <span className="text-muted tabular-nums">
            Page {current} of {pageCount}
          </span>
          {current < pageCount ? (
            <Link href={buildWritingHref(tag, current + 1)} className="text-link hover:underline">
              Older →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </>
  );
}

/** Reads ?tag= and ?page= from the URL and renders PostListView. Unknown tags show all posts. */
export function PostList({ posts }: { posts: Post[] }) {
  const params = useSearchParams();
  const tagParam = params.get('tag');
  const tag = posts.some((p) => p.tags.includes(tagParam as Tag)) ? (tagParam as Tag) : null;
  const page = Number(params.get('page')) || 1;

  return <PostListView posts={posts} tag={tag} page={page} />;
}
