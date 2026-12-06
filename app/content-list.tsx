import type { ContentItem } from './speaking-content';

const linkClass =
  'text-gray-900 dark:text-zinc-100 hover:text-blue-500 dark:hover:text-blue-400';

/**
 * Show talks and resources from speaking-content.ts. Used on /speaking and the landing page.
 * items: the entries to show. Items with a youtubeId become a grid of thumbnail cards;
 * the rest become a plain link list. All links open in a new tab.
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
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {item.title}
              </a>
              {item.note && (
                <span className="text-sm text-gray-500 dark:text-zinc-400">
                  {' '}
                  ({item.note})
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** One video: a 16:9 YouTube thumbnail with its title below; opens YouTube in a new tab. */
function VideoCard({ item }: { item: ContentItem }) {
  return (
    <div>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`group block ${linkClass}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          className="w-full aspect-video object-cover rounded-lg bg-gray-100 dark:bg-zinc-900"
        />
        <span className="block mt-2 text-sm font-medium">{item.title}</span>
      </a>
      {(item.note || item.eventUrl) && (
        <div className="text-sm text-gray-500 dark:text-zinc-400">
          {item.note}
          {item.note && item.eventUrl && ' · '}
          {item.eventUrl && (
            <a
              href={item.eventUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500"
            >
              event page
            </a>
          )}
        </div>
      )}
    </div>
  );
}
