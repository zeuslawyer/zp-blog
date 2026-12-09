'use client';

import Image, { type StaticImageData } from 'next/image';
import { useRef } from 'react';

/**
 * A sideways slider of images, for slide decks inside a post.
 * slides: images imported in the post, e.g. `import s1 from './slide-1.png'`.
 * alt: one description per slide, same order as slides.
 * Readers swipe or scroll sideways; the arrow buttons scroll one slide for
 * mouse users, who have no easy way to scroll sideways.
 */
export function Carousel({ slides, alt }: { slides: StaticImageData[]; alt: string[] }) {
  const track = useRef<HTMLDivElement>(null);
  const scrollBySlide = (direction: 1 | -1) =>
    track.current?.scrollBy({ left: direction * track.current.clientWidth, behavior: 'smooth' });

  return (
    <figure className="my-8">
      <div
        ref={track}
        className="flex overflow-x-auto snap-x snap-mandatory rounded-xl border border-hairline"
      >
        {slides.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide}
            alt={alt[i] ?? `Slide ${i + 1}`}
            placeholder="blur"
            sizes="(max-width: 768px) 100vw, 60ch"
            className="w-full shrink-0 snap-center h-auto"
          />
        ))}
      </div>
      <figcaption className="mt-2 flex items-center justify-between text-sm text-muted">
        <span>{slides.length} slides. Swipe or use the arrows.</span>
        <span className="flex gap-4">
          <button
            type="button"
            onClick={() => scrollBySlide(-1)}
            aria-label="Previous slide"
            className="hover:text-link"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollBySlide(1)}
            aria-label="Next slide"
            className="hover:text-link"
          >
            →
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
