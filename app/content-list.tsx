import type { ContentItem } from './content-sections';

// Faint underline so list titles read as links on touch screens (no hover there).
export const listLinkClass =
  'text-fg underline decoration-muted/50 underline-offset-4 hover:text-link hover:decoration-link transition-colors';

/**
 * A link to another site. It opens in a new tab so the reader keeps their place here.
 * rel="noopener noreferrer" stops the new page from controlling this tab through window.opener.
 */
export function ExternalLink({
  href,
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<'a'>) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>
      {children}
    </a>
  );
}

/**
 * Show talks and resources from content-sections.ts. Used on /content and the landing page.
 * items: the entries to show. Items with a youtubeId become a grid of thumbnail cards;
 * the rest become a plain link list.
 */
export function ItemList({ items }: { items: ContentItem[] }) {
  const videos = items.filter((item) => item.youtubeId);
  const links = items.filter((item) => !item.youtubeId);

  return (
    <>
      {videos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {videos.map((item) => (
            <VideoCard key={item.url} item={item} />
          ))}
        </div>
      )}

      {links.length > 0 && (
        <ul className="space-y-2">
          {links.map((item) => (
            <li key={item.url}>
              <ExternalLink href={item.url} className={listLinkClass}>
                {item.title}
              </ExternalLink>
              {item.note && <span className="text-sm text-muted"> ({item.note})</span>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** One video: a 16:9 YouTube thumbnail with its title below. */
function VideoCard({ item }: { item: ContentItem }) {
  return (
    <div>
      <ExternalLink
        href={item.url}
        className="group block text-fg hover:text-link transition-colors"
      >
        {/* biome-ignore lint/performance/noImgElement: YouTube thumbnails; next/image would need remote-image config for no gain. */}
        <img
          src={`https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          className="w-full aspect-video object-cover rounded-xl bg-surface group-hover:opacity-80 transition-opacity"
        />
        <span className="block mt-2 text-sm font-medium">{item.title}</span>
      </ExternalLink>

      {(item.note || item.eventUrl) && (
        <div className="text-sm text-muted">
          {item.note}
          {item.note && item.eventUrl && ' · '}
          {item.eventUrl && (
            <ExternalLink href={item.eventUrl} className="hover:text-link transition-colors">
              event page
            </ExternalLink>
          )}
        </div>
      )}
    </div>
  );
}
