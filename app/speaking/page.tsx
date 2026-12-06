import type { Metadata } from 'next';
import { speakingSections, buildSectionId } from '../speaking-content';
import { ItemList } from '../content-list';

export const metadata: Metadata = {
  title: 'Developer Education / DevX Content',
  description:
    'Conference talks, voice AI tutorials, Web3 videos, and handbooks by Zubin Pratap.',
  alternates: {
    canonical: '/speaking'
  }
};

export default function SpeakingPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight pt-12 mb-10">
        Developer Education / DevX Content
      </h1>
      <div className="space-y-12">
        {speakingSections.map((section) => (
          <div key={section.title} className="space-y-6">
            <h2
              id={buildSectionId(section.title)}
              className="text-lg font-semibold tracking-tight scroll-mt-8"
            >
              {section.title}
            </h2>
            {section.playlist && (
              <a
                href={section.playlist.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mb-2 text-sm text-link hover:underline underline-offset-4"
              >
                Full &quot;{section.playlist.title}&quot; playlist →
              </a>
            )}
            {section.items && <ItemList items={section.items} />}
            {section.subsections?.map((sub) => (
              <div key={sub.title} className="space-y-4">
                <h3 className="font-medium text-muted">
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
