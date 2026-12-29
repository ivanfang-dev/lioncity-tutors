import { ArrowUpRight, Star } from 'lucide-react';
import { REVIEWS, REVIEW_SOURCES } from '@/data/reviews.mjs';
import { ICON_STROKE } from '@/components/guide';

// Reviews that talk about a match, a tutor or a child, strongest first.
const SHOWN = ['M Rahmad', 'Amanda MB', 'Jharna']
  .map((author) => REVIEWS.find((r) => r.author === author))
  .filter(Boolean);

// The full quote, unedited, with its highlight in bold.
function Quote({ review }) {
  const { quote, highlight, truncated } = review;
  const end = truncated ? '…”' : '”';
  const at = highlight ? quote.indexOf(highlight) : -1;
  if (at < 0) return <>“{quote}{end}</>;
  return (
    <>
      “{quote.slice(0, at)}
      <strong className="font-semibold text-gray-900">{highlight}</strong>
      {quote.slice(at + highlight.length)}{end}
    </>
  );
}

function Attribution({ review }) {
  const source = REVIEW_SOURCES[review.source];
  return (
    <footer className="mt-auto pt-5 text-sm text-gray-500">
      <cite className="not-italic font-semibold text-gray-900">{review.author}</cite>
      {source && (
        <>
          {' · '}
          <a href={source.url} target="_blank" rel="noopener noreferrer" className="-my-3 inline-block py-3 underline-offset-4 hover:text-gray-800 hover:underline">
            {source.name} review
          </a>
        </>
      )}
    </footer>
  );
}

/**
 * Three verbatim reviews from src/data/reviews.mjs, each linked to where it was left.
 * Phones and tablets swipe; from lg they sit side by side.
 */
export default function ReviewsWall() {
  const google = REVIEW_SOURCES.google;
  const carousell = REVIEW_SOURCES.carousell;

  return (
    <section className="section-padding bg-background-default">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-balance text-gray-900">Parents, in their own words.</h2>
          <div className="flex items-center gap-4">
            <p className="flex items-center gap-2 text-5xl font-bold leading-none tracking-tight text-gray-900 tabular-nums">
              {google.rating}
              <Star className="h-8 w-8 fill-rating text-rating" aria-hidden="true" />
              <span className="sr-only">out of 5 on Google</span>
            </p>
            <p className="text-sm leading-relaxed text-gray-600">
              <a href={google.url} target="_blank" rel="noopener noreferrer" className="-my-1 inline-block py-1 font-medium text-primary-deep underline underline-offset-4">
                <span className="tabular-nums">{google.count}</span> Google reviews
              </a>
              <br />
              plus{' '}
              <a href={carousell.url} target="_blank" rel="noopener noreferrer" className="-my-1 inline-block py-1 font-medium text-primary-deep underline underline-offset-4">
                <span className="tabular-nums">{carousell.count}</span> on Carousell
              </a>
            </p>
          </div>
        </div>

        {/* Below lg: a row to swipe, with the next review peeking in. */}
        <div className="-mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-3 lg:gap-12 lg:overflow-visible lg:px-0 lg:pb-0">
          {SHOWN.map((review) => (
            <blockquote
              key={review.author}
              className="flex w-[82%] shrink-0 snap-start flex-col rounded-2xl border border-gray-200 bg-white p-5 sm:w-[46%] lg:w-auto lg:rounded-none lg:border-0 lg:border-t lg:p-0 lg:pt-6"
            >
              <p className="leading-relaxed text-gray-600 text-pretty lg:text-lg lg:leading-relaxed"><Quote review={review} /></p>
              <Attribution review={review} />
            </blockquote>
          ))}
        </div>

        <a
          href={google.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 inline-flex min-h-11 items-center gap-1.5 font-medium text-primary-deep underline-offset-4 hover:underline lg:mt-10"
        >
          Read every review on Google
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={ICON_STROKE} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
