import React, { useState } from 'react';
import { EditorialImage } from '../components/EditorialImage';
import {
  DESTINATIONS,
  EXPERIENCES,
  SeasonTag,
  formatJpy,
  getDestinationById,
  getPropertyById,
} from '../data/hospitality';
import { Link } from '../lib/router';

export function ExperiencesPage() {
  const [destFilter, setDestFilter] = useState<string>('all');
  const [seasonFilter, setSeasonFilter] = useState<'All' | SeasonTag>('All');

  const filtered = EXPERIENCES.filter((exp) => {
    const matchDest = destFilter === 'all' || exp.destinationId === destFilter;
    const matchSeason =
      seasonFilter === 'All' || exp.season === seasonFilter || exp.season === 'All Seasons';
    return matchDest && matchSeason;
  });

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
      <header className="space-y-6 border-b border-[#171816]/12 pb-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Experiences</p>
          <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-tight text-[#171816]">
            Private journeys led by botanists, ceramicists, and boat captains.
          </h1>
          <p className="text-base leading-relaxed text-[#5C5E58]">
            Arranged exclusively for in-house guests in small private cohorts, timed to tide tables, morning temple hours, and seasonal forest conditions.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter experiences by destination"
            className="flex flex-wrap items-center gap-1 bg-[#ECEAE2] p-1"
          >
            <button
              type="button"
              onClick={() => setDestFilter('all')}
              className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                destFilter === 'all'
                  ? 'bg-[#2B3B34] text-[#F6F5F0]'
                  : 'text-[#5C5E58] hover:text-[#171816]'
              }`}
            >
              All Regions
            </button>
            {DESTINATIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDestFilter(d.id)}
                className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  destFilter === d.id
                    ? 'bg-[#2B3B34] text-[#F6F5F0]'
                    : 'text-[#5C5E58] hover:text-[#171816]'
                }`}
              >
                {d.regionLabel}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Filter experiences by season"
            className="flex flex-wrap items-center gap-1 bg-[#ECEAE2] p-1 self-start sm:self-auto"
          >
            {(['All', 'Spring', 'Summer', 'Autumn', 'Winter'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSeasonFilter(s)}
                className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  seasonFilter === s
                    ? 'bg-[#171816] text-[#F6F5F0]'
                    : 'text-[#5C5E58] hover:text-[#171816]'
                }`}
              >
                {s === 'All' ? 'All Seasons' : s}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((exp) => {
          const dest = getDestinationById(exp.destinationId);
          const prop = getPropertyById(exp.propertyId);
          return (
            <article
              key={exp.id}
              className="flex flex-col justify-between border border-[#171816]/10 bg-[#F6F5F0]"
            >
              <div>
                <EditorialImage
                  src={exp.image}
                  alt={exp.imageAlt}
                  aspectClassName="aspect-[4/3]"
                />
                <div className="p-6 space-y-3">
                  <p className="text-xs text-[#5C5E58]">
                    {dest?.regionLabel} · {exp.season} · {exp.duration}
                  </p>
                  <h2 className="font-serif text-2xl font-normal text-[#171816]">
                    {exp.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#5C5E58]">{exp.summary}</p>
                  <p className="text-xs leading-relaxed text-[#171816] pt-1">{exp.narrative}</p>
                </div>
              </div>

              <div className="border-t border-[#171816]/10 px-6 py-4 flex items-center justify-between gap-4">
                <div className="text-xs">
                  <span className="text-[#5C5E58]">{exp.groupLimit}</span>
                  <p className="font-mono text-[#171816] tabular-nums">
                    {formatJpy(exp.indicativeFeeJpy)} indicative
                  </p>
                </div>
                <Link
                  to="/reservations"
                  prefill={{ propertyId: prop?.id, experienceId: exp.id }}
                  className="bg-[#2B3B34] px-4 py-2 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27] transition-colors whitespace-nowrap shrink-0"
                >
                  Include in Stay
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
