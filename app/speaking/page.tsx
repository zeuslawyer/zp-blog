import type { Metadata } from 'next';
import {
  speakingSections,
  type ContentItem
} from '../speaking-content';

export const metadata: Metadata = {
  title: 'Developer Education / DevX Content',
  description:
    'Conference talks, voice AI tutorials, Web3 videos, and handbooks by Zubin Pratap.',
  alternates: {
    canonical: '/speaking'
  }
};

const linkClass =
  'text-gray-900 dark:text-zinc-100 hover:text-blue-500 dark:hover:text-blue-400';

/** Show a list of items: videos as a grid of thumbnail cards, other items as a link list. */
function ItemList({ items }: { items: ContentItem[] }) {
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

export default function SpeakingPage() {
  return (
    <section>
      <h1 className="font-medium pt-12 mb-8">
        Developer Education / DevX Content
      </h1>
      <div className="space-y-12">
        {speakingSections.map((section) => (
          <div key={section.title} className="space-y-6">
            <h2 className="text-lg font-medium">{section.title}</h2>
            {section.playlist && (
              <a
                href={section.playlist.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-500"
              >
                Full &quot;{section.playlist.title}&quot; playlist →
              </a>
            )}
            {section.items && <ItemList items={section.items} />}
            {section.subsections?.map((sub) => (
              <div key={sub.title} className="space-y-4">
                <h3 className="font-medium text-gray-700 dark:text-zinc-300">
                  {sub.title}
                </h3>
                <ItemList items={sub.items} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
