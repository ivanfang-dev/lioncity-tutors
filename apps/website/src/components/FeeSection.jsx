import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { RATES_REVIEWED } from '@/app/tuition-rates/rates.mjs';
import { ICON_STROKE } from '@/components/guide';
import RateGrid from '@/components/RateGrid';

/**
 * The free-to-parents promise as one plain statement, with the rate card beside it
 * so "free" never reads as "cheap" or "hidden".
 */
export default function FeeSection() {
  return (
    <section className="section-padding bg-background-subtle">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="text-balance text-gray-900">
            You pay the tutor.
            <span className="block text-primary">Never us.</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-gray-600 text-pretty">
            Matching is free, with no agency fee on top. You pay the tutor&rsquo;s rate directly once lessons begin.
          </p>
        </div>

        <div className="lg:col-span-7">
          <RateGrid />
          <div className="mt-4 flex items-center justify-between gap-4 text-sm text-gray-600">
            <p><span className="sm:hidden">Per hour. </span>Reviewed {RATES_REVIEWED}.</p>
            <Link
              href="/tuition-rates"
              className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 font-medium text-primary-deep underline-offset-4 hover:underline sm:min-h-0"
            >
              Full rate card
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={ICON_STROKE} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
