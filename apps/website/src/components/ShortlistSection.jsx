import { MATCH_TIME } from '@/data/promises';
import { PHYSICS_SHORTLIST } from '@/data/shortlists';
import ShortlistChat from '@/components/ShortlistChat';

/**
 * The home page's answer to "are these tutors any good?": the shortlist a parent receives.
 * On phones the chat sits between the claim and the reassurance.
 */
export default function ShortlistSection() {
  return (
    <section className="section-padding bg-background-default">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-6">
        <div className="lg:col-span-5 lg:row-start-1 lg:self-end">
          <h2 className="text-gray-900 text-balance">This is what lands on your WhatsApp.</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-gray-600 text-pretty">
            Two or three tutors who fit, with their rates, within {MATCH_TIME}.
          </p>
        </div>

        <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <ShortlistChat shortlist={PHYSICS_SHORTLIST} subject="physics" />
        </div>

        <p className="max-w-xl text-lg leading-relaxed text-gray-600 text-pretty lg:col-span-5 lg:row-start-2 lg:self-start">
          <span className="font-semibold text-gray-900">Every tutor is interviewed and reference-checked.</span>{' '}
          Not the right fit? We&rsquo;ll send more, free.
        </p>
      </div>
    </section>
  );
}
