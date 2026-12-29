'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { MEASURED_AS_OF } from '@/data/promises';
import { DURATION, EASE_STANDARD } from '@/lib/motion';

// Gap between messages that scroll into view together, in ms.
const MESSAGE_GAP = 220;

const BUBBLE = 'max-w-[92%] rounded-2xl px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.08)]';

/**
 * A parent's request and the shortlist that comes back, drawn as the WhatsApp chat it happens in.
 *
 * @param {{ request: { message: string }, tutors: object[] }} shortlist - see src/data/shortlists.js
 * @param {string} subject - pool name for the caption, e.g. "physics"
 */
export default function ShortlistChat({ shortlist, subject }) {
  const listRef = useRef(null);

  // Messages pop in as they scroll into view. Anything on screen at load stays still.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let first = true;
    const observer = new IntersectionObserver((entries) => {
      const arriving = entries.filter((entry) => entry.isIntersecting);
      arriving.forEach(({ target }, i) => {
        observer.unobserve(target);
        if (first) return;
        target.animate(
          { opacity: [0, 1], transform: ['translateY(16px) scale(0.94)', 'none'] },
          {
            duration: DURATION.base * 1000,
            delay: i * MESSAGE_GAP,
            easing: `cubic-bezier(${EASE_STANDARD})`,
            fill: 'backwards',
          }
        );
      });
      first = false;
    });
    for (const message of listRef.current.children) observer.observe(message);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="mx-auto w-full max-w-lg">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-background-subtle shadow-[0_8px_24px_rgba(0,0,0,0.10)]">
        <div className="flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3">
          <Image src="/favicon.png" alt="" width={32} height={32} />
          <p className="flex-1 font-semibold text-gray-900">LionCity Tutors</p>
          <span className="text-xs text-gray-500">Example chat</span>
        </div>

        <ol ref={listRef} className="flex flex-col items-start gap-2.5 p-4 sm:p-5">
          <li className={`${BUBBLE} origin-bottom-right self-end rounded-br-md bg-[#D9FDD3] text-gray-900`}>
            {shortlist.request.message}
          </li>
          <li className="my-1.5 self-center rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-primary-deep shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
            About 2 hours later
          </li>
          <li className={`${BUBBLE} origin-bottom-left rounded-bl-md bg-white text-gray-900`}>
            Here are {shortlist.tutors.length} tutors who fit, best match first.
          </li>
          {shortlist.tutors.map((tutor) => (
            <li key={tutor.headline} className={`${BUBBLE} w-full origin-bottom-left rounded-bl-md bg-white`}>
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-semibold leading-snug text-gray-900">{tutor.headline}</p>
                <p className="shrink-0 font-semibold text-gray-900 tabular-nums">{tutor.rate}</p>
              </div>
              <p className="mt-1 text-sm leading-normal text-gray-600 text-pretty">{tutor.evidence}</p>
            </li>
          ))}
        </ol>
      </div>

      <figcaption className="mt-3 text-xs leading-relaxed text-gray-500 text-pretty">
        Real tutors from our {subject} pool, names withheld; results as they state them. Time is our median, {MEASURED_AS_OF}.
      </figcaption>
    </figure>
  );
}
