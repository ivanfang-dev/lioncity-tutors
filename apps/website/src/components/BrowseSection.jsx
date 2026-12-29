import Link from 'next/link';
import { levels, subjects } from '@/data/navigation';

// Levels flatten their O/N-Level children so every page is one tap away.
const GROUPS = [
  { title: 'Level', links: levels.flatMap((l) => [{ name: l.name, path: l.path }, ...(l.submenu ?? [])]) },
  { title: 'Subject', links: subjects },
];

/** Every level and subject page as a tappable pill, on the same grid as the FAQ above it. */
export default function BrowseSection() {
  return (
    <section className="section-padding bg-background-default">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
        <h2 className="text-balance text-gray-900 lg:col-span-4">Find tutors by level or subject</h2>
        <div className="space-y-8 lg:col-span-8">
          {GROUPS.map((group) => (
            <nav key={group.title} aria-label={`Tutors by ${group.title.toLowerCase()}`}>
              <h3 className="text-base font-semibold text-gray-900">{group.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {group.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      className="flex min-h-11 items-center rounded-full border border-gray-300 bg-white px-5 font-medium text-gray-800 transition-colors duration-200 hover:border-primary hover:bg-primary/5 hover:text-primary-deep"
                    >
                      {link.name.replace(/ Tuition$/, '')}
                      <span className="sr-only">&nbsp;Tuition</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </section>
  );
}
