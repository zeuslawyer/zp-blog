import type { Metadata } from 'next';
import {
  contentSections,
  buildAnchorId,
  listAllItems,
  pickFeaturedItems,
  removeFeaturedItems,
  type ContentSection
} from '../content-sections';
import { ExternalLink, ItemList } from '../content-list';

export const metadata: Metadata = {
  title: 'Developer Content',
  description:
    'Conference talks, voice AI agent tutorials, Web3 videos, and third party publications by Zubin Pratap.',
  alternates: {
    canonical: '/content'
  }
};

export default function ContentPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight pt-12 mb-10">
        Developer Content
      </h1>
      <div className="space-y-12">
        {contentSections.map((section) => (
          <div key={section.title} className="space-y-6">
            <h2
              id={buildAnchorId(section.title)}
              className="text-xl font-semibold tracking-tight scroll-mt-8"
            >
              {section.title}
            </h2>
            {section.playlist && (
              <ExternalLink
                href={section.playlist.url}
                className="inline-block mb-2 text-sm text-link hover:underline underline-offset-4"
              >
                Full &quot;{section.playlist.title}&quot; playlist →
              </ExternalLink>
            )}
            {section.featured ? (
              <>
                <ItemList items={pickFeaturedItems(section)} />
                <MoreItems section={section} />
              </>
            ) : (
              <SectionItems section={section} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * A section's items, then each subsection under its own heading.
 * section: what to show. Subsections left with no items are skipped.
 */
function SectionItems({ section }: { section: ContentSection }) {
  return (
    <>
      {section.items && <ItemList items={section.items} />}
      {section.subsections
        ?.filter((sub) => sub.items.length > 0)
        .map((sub) => (
          <div key={sub.title} className="space-y-4">
            <h3 className="font-medium text-muted">{sub.title}</h3>
            <ItemList items={sub.items} />
          </div>
        ))}
    </>
  );
}

/**
 * A "More →" toggle (native <details>, no JS) holding the section's non-featured items,
 * grouped under their subsection headings. Renders nothing if every item is featured.
 */
function MoreItems({ section }: { section: ContentSection }) {
  const rest: ContentSection = {
    title: section.title,
    items: section.items && removeFeaturedItems(section.items, section),
    subsections: section.subsections?.map((sub) => ({
      title: sub.title,
      items: removeFeaturedItems(sub.items, section)
    }))
  };
  if (listAllItems(rest).length === 0) return null;

  return (
    <details className="space-y-6">
      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden text-sm text-link hover:underline underline-offset-4">
        More →
      </summary>
      <SectionItems section={rest} />
    </details>
  );
}
