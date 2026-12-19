import { MATCH_TIME } from '@/data/promises';
import { IN_PERSON_TUTORS } from '@/data/tutorMap';
import TutorMapHero from '@/components/TutorMapHero';

/**
 * The tutor pool on the map, replaying real requests: the speed, shown before the shortlist it produces.
 * Mirrors ShortlistSection's grid with the sides swapped, so the two read as one sequence.
 */
export default function MapSection({ onRequestArea }) {
  return (
    <section className="section-padding bg-background-subtle/40">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-x-16">
        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <h2 className="text-gray-900 text-balance">Your request goes straight to tutors near you.</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-gray-600 text-pretty">
            {IN_PERSON_TUTORS} active tutors teach in person across Singapore. When you ask, we message the ones who
            cover your area, level and subject. Watch four real requests go from first message to profiles sent, each
            well inside {MATCH_TIME}.
          </p>
        </div>

        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
          <TutorMapHero onRequestArea={onRequestArea} />
        </div>
      </div>
    </section>
  );
}
