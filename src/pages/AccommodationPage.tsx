import React, { useState } from 'react';
import { X } from 'lucide-react';
import { SuiteFloorplanSvg } from '../components/ArchitecturalPlates';
import { EditorialImage } from '../components/EditorialImage';
import {
  ACCOMMODATIONS,
  Accommodation,
  AccommodationCategory,
  PROPERTIES,
  formatJpy,
  getPropertyById,
} from '../data/hospitality';
import { Link } from '../lib/router';

export function AccommodationPage() {
  const [propertyFilter, setPropertyFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<'All' | AccommodationCategory>('All');
  const [floorplanSuite, setFloorplanSuite] = useState<Accommodation | null>(null);

  const filtered = ACCOMMODATIONS.filter((suite) => {
    const matchProp = propertyFilter === 'all' || suite.propertyId === propertyFilter;
    const matchCat = categoryFilter === 'All' || suite.category === categoryFilter;
    return matchProp && matchCat;
  });

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
      <header className="space-y-6 border-b border-[#171816]/12 pb-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Accommodation</p>
          <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-tight text-[#171816]">
            Pavilions, Suites, and Private Residences.
          </h1>
          <p className="text-base leading-relaxed text-[#5C5E58]">
            Each room category is dimensioned around natural tatami proportions, dedicated outdoor verandahs, and private soaking baths in hinoki wood, basalt, or granite.
          </p>
        </div>

        <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter by sanctuary"
            className="flex flex-wrap items-center gap-1 bg-[#ECEAE2] p-1"
          >
            <button
              type="button"
              onClick={() => setPropertyFilter('all')}
              className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                propertyFilter === 'all'
                  ? 'bg-[#2B3B34] text-[#F6F5F0]'
                  : 'text-[#5C5E58] hover:text-[#171816]'
              }`}
            >
              All Sanctuaries
            </button>
            {PROPERTIES.map((prop) => (
              <button
                key={prop.id}
                type="button"
                onClick={() => setPropertyFilter(prop.id)}
                className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  propertyFilter === prop.id
                    ? 'bg-[#2B3B34] text-[#F6F5F0]'
                    : 'text-[#5C5E58] hover:text-[#171816]'
                }`}
              >
                {prop.name.replace('Kiriya ', '')}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Filter by accommodation type"
            className="flex flex-wrap items-center gap-1 bg-[#ECEAE2] p-1 self-start sm:self-auto"
          >
            {(['All', 'Pavilion', 'Suite', 'Residence'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  categoryFilter === cat
                    ? 'bg-[#171816] text-[#F6F5F0]'
                    : 'text-[#5C5E58] hover:text-[#171816]'
                }`}
              >
                {cat === 'All' ? 'All Categories' : `${cat}s`}
              </button>
            ))}
          </div>
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="my-16 border border-[#171816]/12 bg-[#ECEAE2] p-12 text-center space-y-4">
          <p className="font-serif text-2xl text-[#171816]">
            No accommodations matched that combination.
          </p>
          <button
            type="button"
            onClick={() => {
              setPropertyFilter('all');
              setCategoryFilter('All');
            }}
            className="bg-[#2B3B34] px-5 py-2.5 text-xs font-medium text-[#F6F5F0]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-14 space-y-16">
          {filtered.map((suite) => {
            const prop = getPropertyById(suite.propertyId);
            return (
              <article
                key={suite.id}
                className="grid grid-cols-1 items-stretch gap-8 border-b border-[#171816]/12 pb-14 lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  <EditorialImage
                    src={suite.image}
                    alt={suite.imageAlt}
                    aspectClassName="aspect-[4/3] lg:h-full"
                  />
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171816]/10 pb-3">
                      <span className="text-xs text-[#5C5E58]">
                        {prop?.name} · {suite.category}
                      </span>
                      <span className="font-mono text-xs text-[#171816] tabular-nums">
                        Indicative {formatJpy(suite.indicativeNightlyJpy)} / night
                      </span>
                    </div>

                    <h2 className="font-serif text-3xl font-normal text-[#171816]">
                      {suite.name}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#5C5E58]">{suite.summary}</p>
                    <p className="text-sm leading-relaxed text-[#171816]">{suite.spatialNotes}</p>

                    <dl className="grid grid-cols-2 gap-4 border-t border-[#171816]/10 pt-4 text-xs sm:grid-cols-4">
                      <div>
                        <dt className="text-[#5C5E58]">Interior</dt>
                        <dd className="mt-1 font-mono text-[#171816] tabular-nums">
                          {suite.areaSqm} m²
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#5C5E58]">Verandah</dt>
                        <dd className="mt-1 font-mono text-[#171816] tabular-nums">
                          {suite.terraceSqm} m²
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#5C5E58]">Occupancy</dt>
                        <dd className="mt-1 font-mono text-[#171816] tabular-nums">
                          Up to {suite.maxGuests}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#5C5E58]">Bedding</dt>
                        <dd className="mt-1 text-[#171816]">{suite.bedding}</dd>
                      </div>
                    </dl>

                    <div className="pt-2">
                      <p className="text-xs text-[#5C5E58]">
                        Private Bath: <span className="text-[#171816]">{suite.privateBath}</span>
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#5C5E58]">
                        {suite.inclusions.map((inc) => (
                          <li key={inc}>· {inc}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      to="/reservations"
                      prefill={{ propertyId: suite.propertyId, accommodationId: suite.id }}
                      className="bg-[#2B3B34] px-5 py-2.5 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27] transition-colors whitespace-nowrap"
                    >
                      Request This Suite
                    </Link>
                    <button
                      type="button"
                      onClick={() => setFloorplanSuite(suite)}
                      className="border border-[#171816]/20 px-4 py-2.5 text-xs font-medium text-[#171816] hover:bg-[#ECEAE2] transition-colors whitespace-nowrap"
                    >
                      Inspect Floorplan
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {floorplanSuite && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Floorplan for ${floorplanSuite.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161715]/80 p-6"
          onClick={() => setFloorplanSuite(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#F6F5F0] p-6 lg:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#5C5E58]">
                  {getPropertyById(floorplanSuite.propertyId)?.name} · {floorplanSuite.category}
                </p>
                <h3 className="font-serif text-2xl text-[#171816]">{floorplanSuite.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setFloorplanSuite(null)}
                aria-label="Close floorplan dialog"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#171816]/15 text-[#171816] hover:bg-[#ECEAE2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <SuiteFloorplanSvg
              layout={floorplanSuite.floorplanLayout}
              areaSqm={floorplanSuite.areaSqm}
              terraceSqm={floorplanSuite.terraceSqm}
              suiteName={floorplanSuite.name}
            />

            <p className="text-xs leading-relaxed text-[#5C5E58]">
              {floorplanSuite.spatialNotes}
            </p>

            <div className="flex items-center justify-end gap-4 pt-2">
              <button
                type="button"
                onClick={() => setFloorplanSuite(null)}
                className="px-4 py-2 text-xs text-[#5C5E58] hover:text-[#171816]"
              >
                Close
              </button>
              <Link
                to="/reservations"
                prefill={{
                  propertyId: floorplanSuite.propertyId,
                  accommodationId: floorplanSuite.id,
                }}
                onClick={() => setFloorplanSuite(null)}
                className="bg-[#2B3B34] px-5 py-2.5 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27]"
              >
                Proceed to Stay Request
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
