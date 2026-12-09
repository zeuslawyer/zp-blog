import { ImageResponse } from 'next/og';
import { findPostBySlug, posts } from '../../posts';
import { SITE_NAME } from '../../site';

// One share image per post, built at build time: the post title on a dark card.
export const dynamic = 'force-static';

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = findPostBySlug(slug)?.title ?? SITE_NAME;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#111',
          color: '#eee',
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.2 }}>{title}</div>
        <div style={{ fontSize: 32, color: '#999' }}>{SITE_NAME}</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
