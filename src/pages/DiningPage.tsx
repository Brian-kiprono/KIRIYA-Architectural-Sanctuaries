import React, { useState } from 'react';
import { EditorialImage } from '../components/EditorialImage';
import { DINING_VENUES, IMAGES, getPropertyById } from '../data/hospitality';
import { Link } from '../lib/router';

type SeasonKey = 'Spring' | 'Summer' | 'Autumn' | 'Winter';

export function DiningPage() {
  const [selectedSeason, setSelectedSeason] = useState<SeasonKey>('Autumn');

  return (
    <div>
      <section className="border-b border-[#171816]/12 bg-[#161715] text-[#F6F5F0]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between px-6 py-16 lg:col-span-6 lg:px-12 lg:py-24">
            <div className="space-y-5">
              <p className="text-xs tracking-[0.14em] text-[#F6F5F0]/65">Culinary & Cellar</p>
              <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-tight text-[#F6F5F0]">
                Twenty-four micro-seasons served across timber and hearth.
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-[#F6F5F0]/80">
                Each Kiriya kitchen writes its own calendar around neighborhood fishermen, wild highland foragers, and soft subterranean spring water—never repeating the same menu across fifteen-day sekki intervals.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                to="/contact"
                className="bg-[#F6F5F0] px-5 py-2.5 text-xs font-medium text-[#171816] hover:bg-[#EAE8E1] transition-colors whitespace-nowrap"
              >
                Dietary & Table Enquiries
              </Link>
              <Link
                to="/reservations"
                className="text-xs font-medium text-[#F6F5F0] border-b border-[#F6F5F0]/45 pb-0.5 hover:border-[#F6F5F0]"
              >
                Pair dining with a stay →
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <EditorialImage
              src={IMAGES.kaisekiDining}
              alt="Kaiseki chef plating seasonal dish at raw-edge keyaki timber counter"
              className="h-full min-h-[360px]"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        <div className="mb-12 flex flex-col gap-6 border-b border-[#171816]/12 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Seasonal Tasting Notes</p>
            <h2 className="mt-2 font-serif text-3xl font-normal text-[#171816]">
              Four Sanctuaries, Four Regional Pantries
            </h2>
          </div>

          <div
            role="group"
            aria-label="Preview seasonal courses"
            className="flex flex-wrap items-center gap-1 bg-[#ECEAE2] p-1 self-start md:self-auto"
          >
            {(['Spring', 'Summer', 'Autumn', 'Winter'] as const).map((season) => (
              <button
                key={season}
                type="button"
                onClick={() => setSelectedSeason(season)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedSeason === season
                    ? 'bg-[#2B3B34] text-[#F6F5F0]'
                    : 'text-[#5C5E58] hover:text-[#171816]'
                }`}
              >
                {season}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {DINING_VENUES.map((venue) => {
            const prop = getPropertyById(venue.propertyId);
            const menu = venue.seasonalMenus.find((m) => m.season === selectedSeason);
            return (
              <article
                key={venue.id}
                className="border border-[#171816]/12 bg-[#F6F5F0] p-6 lg:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171816]/10 pb-3">
                    <span className="text-xs text-[#5C5E58]">
                      {prop?.name} · {venue.cuisineStyle}
                    </span>
                    <span className="font-mono text-xs text-[#5C5E58] tabular-nums">
                      {venue.seatCount} Seats
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl font-normal text-[#171816]">
                    {venue.name}
                  </h3>
                  <p className="text-xs text-[#5C5E58]">
                    {venue.chefName} · {venue.hours}
                  </p>
                  <p className="text-sm leading-relaxed text-[#5C5E58]">{venue.philosophy}</p>
                </div>

                {menu && (
                  <div className="border-t border-[#171816]/12 pt-5 space-y-3">
                    <p className="text-xs font-medium text-[#2B3B34]">
                      Sample {selectedSeason} Progression
                    </p>
                    <div className="divide-y divide-[#171816]/8">
                      {menu.courses.map((course) => (
                        <div key={course.dishTitle} className="py-2.5">
                          <div className="flex items-baseline justify-between gap-4">
                            <span className="font-mono text-[11px] text-[#5C5E58]">
                              {course.courseName}
                            </span>
                            <span className="text-xs text-[#5C5E58] text-right">
                              {course.provenance}
                            </span>
                          </div>
                          <p className="mt-0.5 font-serif text-lg text-[#171816]">
                            {course.dishTitle}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
