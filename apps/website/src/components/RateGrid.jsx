'use client';

import { useState } from 'react';
import { RATE_CARD, TUTOR_TYPES } from '@/app/tuition-rates/rates.mjs';

const LEVEL_NAMES = { primary: 'Primary', secondary: 'Secondary', jc: 'JC' };
const TYPE_NAMES = {
  'Undergraduate': 'Undergraduate',
  'Full-Time Tutor': 'Full-time tutor',
  'MOE-Trained Teacher': 'MOE-trained teacher',
};

const LEVELS = RATE_CARD.filter((band) => LEVEL_NAMES[band.id]);
const rateOf = (band, type) => {
  const { min, max } = band.rates.find((r) => r.type === type);
  return `$${min}–${max}`;
};

/** Hourly rates by level and tutor type: a table from sm up, one level at a time on phones. */
export default function RateGrid() {
  const [levelId, setLevelId] = useState(LEVELS[0].id);
  const selected = LEVELS.find((band) => band.id === levelId);

  return (
    <>
      <div className="sm:hidden">
        <div role="group" aria-label="Level" className="grid grid-cols-3 rounded-full bg-gray-200 p-1">
          {LEVELS.map((band) => (
            <button
              key={band.id}
              type="button"
              aria-pressed={band.id === levelId}
              onClick={() => setLevelId(band.id)}
              className={`min-h-11 rounded-full text-[15px] transition-colors duration-200 ${
                band.id === levelId ? 'bg-white font-semibold text-gray-900 shadow-sm' : 'font-medium text-gray-600'
              }`}
            >
              {LEVEL_NAMES[band.id]}
            </button>
          ))}
        </div>
        <dl className="mt-3 divide-y divide-gray-300" aria-live="polite">
          {TUTOR_TYPES.map((type) => (
            <div key={type} className="flex items-baseline justify-between gap-4 py-4">
              <dt className="text-gray-600">{TYPE_NAMES[type]}</dt>
              <dd className="text-2xl font-bold tracking-tight text-gray-900 tabular-nums">{rateOf(selected, type)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <table className="hidden w-full text-left sm:table">
        <caption className="sr-only">Tutor rates per hour, by level and tutor type</caption>
        <thead>
          <tr className="text-sm text-gray-500">
            <th scope="col" className="pb-3 font-normal">Per hour</th>
            {TUTOR_TYPES.map((type) => (
              <th key={type} scope="col" className="pb-3 pl-4 text-right font-normal">{TYPE_NAMES[type]}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-300 border-t border-gray-300">
          {LEVELS.map((band) => (
            <tr key={band.id}>
              <th scope="row" className="py-5 align-baseline font-semibold text-gray-900">{LEVEL_NAMES[band.id]}</th>
              {TUTOR_TYPES.map((type) => (
                <td key={type} className="whitespace-nowrap py-5 pl-4 text-right align-baseline text-xl font-semibold tracking-tight text-gray-900 tabular-nums">
                  {rateOf(band, type)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
