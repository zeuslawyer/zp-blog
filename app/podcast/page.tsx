import type { Metadata } from 'next';
import type { IconType } from 'react-icons';
import { FaYoutube, FaSpotify, FaApple } from 'react-icons/fa6';
import { listLinkClass } from '../content-list';

export const metadata: Metadata = {
  title: 'Podcasts',
  description:
    'Easier Said Than Done, a podcast by Zubin Pratap, and the podcasts and videos he has been a guest on.',
  alternates: {
    canonical: '/podcast'
  }
};

type LinkItem = { name: string; url: string };
type IconLinkItem = LinkItem & { Icon: IconType };

const podcastLinks: IconLinkItem[] = [
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@zubinpratap/podcasts',
    Icon: FaYoutube
  },
  {
    name: 'Spotify',
    url: 'https://open.spotify.com/show/1WMi6AmVFjpmCpF95XjaBJ',
    Icon: FaSpotify
  },
  {
    name: 'Apple Podcasts',
    url: 'https://podcasts.apple.com/us/podcast/easier-said-than-done-career-change-how-to-do-it/id1735263970',
    Icon: FaApple
  }
];

// Newest first; entries without a known date follow. Only links that were found are listed.
const guestAppearances: { title: string; links: LinkItem[] }[] = [
  {
    title: 'The freeCodeCamp Podcast: First developer job at age 38 (2026)',
    links: [
      { name: 'Spotify', url: 'https://open.spotify.com/episode/4lG0RGpzriG5vXRMgza05C' },
      { name: 'YouTube', url: 'https://youtu.be/DzVm161M4Kk' }
    ]
  },
  {
    title: 'Commercial Property Show Australia: AI and property (2025)',
    links: [
      { name: 'Spotify', url: 'https://open.spotify.com/episode/4YZAI410QyAPY7b2Rc2qrr' }
    ]
  },
  {
    title: 'GRTiQ Podcast: Software Engineer & Developer Relations Engineer at Chainlink Labs (2024)',
    links: [
      { name: 'Spotify', url: 'https://open.spotify.com/episode/0e4iG5P1RIkKAqsxy6tNnS' }
    ]
  },
  {
    title: 'Develop Yourself #107: Becoming a Google Coder from zero at 38 (2024)',
    links: [
      { name: 'Spotify', url: 'https://open.spotify.com/episode/1qGKuVcW228StIzoGr4hb4' }
    ]
  },
  {
    title: 'Exponential Growth EG19: Lawyer to Google Engineer and Beyond (2023)',
    links: [{ name: 'YouTube', url: 'https://www.youtube.com/watch?v=GOuK4QnGq5U' }]
  },
  {
    title: 'Lessons from a Quitter Ep 207: Career change for mid-career folks (2022)',
    links: [
      { name: 'Spotify', url: 'https://open.spotify.com/episode/0osdBVHJi0n2WTI8Xlq4qF' }
    ]
  },
  {
    title: 'The freeCodeCamp Podcast Ep 53: From Lawyer to Developer (2019)',
    links: [
      {
        name: 'Apple Podcasts',
        url: 'https://podcasts.apple.com/au/podcast/ep-53-zubin-pratap-from-lawyer-to-developer/id1313660749?i=1000431046274'
      }
    ]
  },
  {
    title: 'Clement Mihailescu (AlgoExpert): Career change to code and Google engineering',
    links: [{ name: 'YouTube', url: 'https://www.youtube.com/watch?v=bmvcZUqXI_w' }]
  },
  {
    title: 'Kadima Careers Ep 93: How to effectively pivot careers',
    links: [{ name: 'YouTube', url: 'https://www.youtube.com/watch?v=biGl9IgSLf0' }]
  },
  {
    title: 'Coding Chats: The truths about learning to code and "salary porn"',
    links: [{ name: 'YouTube', url: 'https://www.youtube.com/watch?v=gBvB5hoUXfs' }]
  },
  {
    title: "Dude, Where's My Code? S2E8: Engineering leaders aren't special",
    links: [{ name: 'YouTube', url: 'https://www.youtube.com/watch?v=NFymv3cdE1U' }]
  },
  {
    title: 'Code Ryan: Software engineering myths with an ex-Google engineer',
    links: [{ name: 'YouTube', url: 'https://www.youtube.com/watch?v=Ol3H63vzXQA' }]
  },
  {
    title: 'codebasics: Learning to code at any age, plus interview strategy',
    links: [{ name: 'YouTube', url: 'https://www.youtube.com/watch?v=Ll1BLZBSLQ8' }]
  },
  {
    title: 'freeCodeCamp Talks: Lawyer turned Google Software Engineer, Ask Me Anything',
    links: [{ name: 'YouTube', url: 'https://www.youtube.com/watch?v=ZTB_QCn7040' }]
  },
  {
    title: 'Holberton Bootcamp Podcast: Career change to code risks',
    links: [
      { name: 'Spotify', url: 'https://open.spotify.com/episode/5B4D8HI01BuEN2FoWlGMbm' }
    ]
  },
  {
    title: 'The Smart Community Podcast: Unlocking the possible with diversity of thought',
    links: [{ name: 'Listen', url: 'https://globalplayer.com/podcasts/episodes/7DreEaz' }]
  }
];

export default function PodcastPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight pt-12 mb-10">
        Podcasts
      </h1>
      <div className="space-y-12">
        <div className="space-y-6">
          <h2 className="text-xl font-semibold tracking-tight">
            My Podcast - Easier Said Than Done
          </h2>
          <ul className="flex flex-wrap gap-3">
            {podcastLinks.map(({ name, url, Icon }) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline px-4 py-1.5 text-sm text-fg hover:text-link hover:border-link transition-colors"
                >
                  <Icon aria-hidden="true" />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6 border-t border-hairline pt-12">
          <h2 className="text-xl font-semibold tracking-tight">
            As a Podcast Guest
          </h2>
          <ul className="space-y-4">
            {guestAppearances.map((item) => (
              <li key={item.title} className="space-y-1">
                <p>{item.title}</p>
                <p className="flex gap-4 text-sm">
                  {item.links.map((link) => (
                    <ExternalLink key={link.url} link={link} />
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/**
 * A link that opens in a new tab, styled like the other list links on the site.
 * link: the visible text (name) and the destination (url).
 */
function ExternalLink({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={listLinkClass}
    >
      {link.name}
    </a>
  );
}
