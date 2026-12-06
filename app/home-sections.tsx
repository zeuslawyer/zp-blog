import Link from 'next/link';
import { listPublishedPosts } from './posts';
import {
  speakingSections,
  buildSectionId,
  pickSectionHighlights
} from './speaking-content';
import { ItemList } from './content-list';

const moreLinkClass =
  'text-sm text-blue-500 hover:text-blue-700 dark:hover:text-blue-400 whitespace-nowrap';

/** Landing page: the 5 newest published posts with their dates, then a link to /writing. */
export function LatestPosts() {
  const latest = listPublishedPosts().slice(0, 5);

  return (
    <div className="space-y-4">
      <ul className="space-y-3">
        {latest.map((post) => (
          <li
            key={post.slug}
            className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <Link
              href={`/writing/${post.slug}`}
              className="text-gray-900 dark:text-zinc-100 hover:text-blue-500 dark:hover:text-blue-400"
            >
              {post.title}
            </Link>
            <time
              dateTime={post.date}
              className="text-sm text-gray-500 dark:text-zinc-400 tabular-nums whitespace-nowrap"
            >
              {post.date}
            </time>
          </li>
        ))}
      </ul>
      <Link href="/writing" className={moreLinkClass}>
        All posts →
      </Link>
    </div>
  );
}

/**
 * Landing page: a short preview of each section on /speaking (talks, videos, written
 * resources), each with a "See all →" link to that section on /speaking.
 */
export function SpeakingHighlights() {
  return (
    <div className="space-y-10">
      {speakingSections.map((section) => (
        <div key={section.title} className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-medium text-gray-700 dark:text-zinc-300">
              {section.title}
            </h3>
            <Link
              href={`/speaking#${buildSectionId(section.title)}`}
              className={moreLinkClass}
            >
              See all →
            </Link>
          </div>
          <ItemList items={pickSectionHighlights(section)} />
        </div>
      ))}
    </div>
  );
}
