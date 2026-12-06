import type { Metadata } from 'next';
import { listLinkClass } from '../content-list';

export const metadata: Metadata = {
  title: 'Easier Said Than Done (Podcast)',
  description: 'Easier Said Than Done, a podcast by Zubin Pratap.',
  alternates: {
    canonical: '/podcast'
  }
};

const podcastLinks = [
  { name: 'YouTube', url: 'https://www.youtube.com/@zubinpratap/podcasts' },
  {
    name: 'Spotify',
    url: 'https://open.spotify.com/show/1WMi6AmVFjpmCpF95XjaBJ'
  },
  {
    name: 'Apple Podcasts',
    url: 'https://podcasts.apple.com/us/podcast/easier-said-than-done-career-change-how-to-do-it/id1735263970'
  }
];

export default function PodcastPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight pt-12 mb-2">
        Easier Said Than Done
      </h1>
      <p className="text-muted mb-10">Podcast</p>
      <ul className="space-y-2">
        {podcastLinks.map((link) => (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={listLinkClass}
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
