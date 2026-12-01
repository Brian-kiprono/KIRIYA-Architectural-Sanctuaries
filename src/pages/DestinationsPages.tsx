import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { DestinationContourSvg } from '../components/ArchitecturalPlates';
import { EditorialImage } from '../components/EditorialImage';
import {
  DESTINATIONS,
  EXPERIENCES,
  PROPERTIES,
  formatJpy,
} from '../data/hospitality';
import { Link } from '../lib/router';

export function DestinationsPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
      <header className="max-w-3xl space-y-4 border-b border-[#171816]/12 pb-12">
        <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Destinations</p>
        <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-tight text-[#171816]">
          Four micro-climates selected for quietude and natural water.
        </h1>
        <p className="text-base leading-relaxed text-[#5C5E58]">
          From Kyoto’s northern temple valleys to the primeval cedars of Yakushima, each sanctuary is sited where geography dictates a slower daily cadence.
        </p>
      </header>

      <div className="mt-16 space-y-20">
        {DESTINATIONS.map((dest, idx) => {
          const property = PROPERTIES.find((p) => p.destinationId === dest.id);
          return (
            <article
              key={dest.id}
              className="grid grid-cols-1 items-stretch gap-10 border-b border-[#171816]/10 pb-16 lg:grid-cols-12"
            >
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Link to={`/destinations/${dest.slug}`} className="block h-full">
                  <EditorialImage
                    src={dest.image}
                    alt={dest.imageAlt}
                    aspectClassName="aspect-[16/10] lg:h-full"
                  />
                </Link>
              </div>
              <div className={`flex flex-col justify-between lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="space-y-4">
                  <p className="font-mono text-xs text-[#5C5E58] tabular-nums">
                    0{idx + 1} · {dest.prefecture} · {dest.coordinates}
                  </p>
                  <h2 className="font-serif text-3xl font-normal text-[#171816]">
                    <Link to={`/destinations/${dest.slug}`} className="hover:text-[#2B3B34] transition-colors">
                      {dest.name}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-[#5C5E58]">{dest.editorialIntro}</p>
                  <dl className="grid grid-cols-2 gap-4 border-t border-[#171816]/10 pt-4 text-xs">
                    <div>
                      <dt className="text-[#5C5E58]">Elevation / Terrain</dt>
                      <dd className="mt-1 font-mono text-[#171816] tabular-nums">{dest.elevation}</dd>
                    </div>
                    <div>
                      <dt className="text-[#5C5E58]">Regional Craft</dt>
                      <dd className="mt-1 text-[#171816]">{dest.localCraft}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-6 pt-4">
                  <Link
                    to={`/destinations/${dest.slug}`}
                    className="inline-flex items-center gap-2 bg-[#2B3B34] px-5 py-2.5 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27] transition-colors"
                  >
                    <span>Explore {dest.regionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {property && (
                    <Link
                      to={`/properties/${property.slug}`}
                      className="text-xs font-medium text-[#171816] hover:text-[#2B3B34] transition-colors"
                    >
                      Visit {property.name} →
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function DestinationDetailPage({ slug }: { slug: string }) {
  const destination = DESTINATIONS.find((d) => d.slug === slug) ?? DESTINATIONS[0];
  const property = PROPERTIES.find((p) => p.destinationId === destination.id);
  const localExperiences = EXPERIENCES.filter((e) => e.destinationId === destination.id);

  return (
    <div>
      <section className="mx-auto max-w-[1440px] px-6 pt-12 pb-16 lg:px-12 lg:pt-16">
        <Link
          to="/destinations"
          className="inline-flex items-center gap-2 text-xs text-[#5C5E58] hover:text-[#171816] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Destinations</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs tracking-[0.14em] text-[#5C5E58]">
              {destination.prefecture} · {destination.regionLabel}
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-tight text-[#171816]">
              {destination.name}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#5C5E58]">
              {destination.editorialIntro}
            </p>
          </div>
          <div className="lg:col-span-5">
            <DestinationContourSvg
              regionName={destination.regionLabel}
              coordinates={destination.coordinates}
              elevation={destination.elevation}
            />
          </div>
        </div>

        <div className="mt-10">
          <EditorialImage
            src={destination.image}
            alt={destination.imageAlt}
            aspectClassName="aspect-[16/9] max-h-[580px]"
            priority
          />
        </div>
      </section>

      {/* Seasonal Rhythm Matrix */}
      <section className="border-y border-[#171816]/10 bg-[#ECEAE2]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-20">
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Seasonal Calendar</p>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#171816]">
                Climate & Atmosphere Across the Year
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#5C5E58]">
              {destination.climateNote}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destination.seasons.map((item) => (
              <div
                key={item.season}
                className="border border-[#171816]/12 bg-[#F6F5F0] p-6 space-y-3"
              >
                <div className="flex items-baseline justify-between border-b border-[#171816]/10 pb-2">
                  <h3 className="font-serif text-xl text-[#171816]">{item.season}</h3>
                  <span className="font-mono text-xs text-[#5C5E58] tabular-nums">
                    {item.temperatureC}
                  </span>
                </div>
                <p className="text-xs text-[#5C5E58]">{item.months}</p>
                <p className="text-sm leading-relaxed text-[#171816]">{item.atmosphere}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#171816]/10 pt-8 md:grid-cols-2">
            <div>
              <h3 className="text-xs font-medium text-[#5C5E58]">Private Arrival & Access</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#171816]">{destination.accessNote}</p>
            </div>
            <div>
              <h3 className="text-xs font-medium text-[#5C5E58]">Local Craft Lineage</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#171816]">{destination.localCraft}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Linked Sanctuary & Experiences */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {property && (
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Sanctuary in Residence</p>
              <EditorialImage
                src={property.heroImage}
                alt={property.heroImageAlt}
                aspectClassName="aspect-[16/10]"
              />
              <h2 className="font-serif text-3xl font-normal text-[#171816]">{property.name}</h2>
              <p className="text-sm leading-relaxed text-[#5C5E58]">{property.description}</p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to={`/properties/${property.slug}`}
                  className="bg-[#2B3B34] px-5 py-2.5 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27] transition-colors"
                >
                  Explore {property.name}
                </Link>
                <Link
                  to="/reservations"
                  prefill={{ propertyId: property.id }}
                  className="border border-[#171816]/25 px-5 py-2.5 text-xs font-medium text-[#171816] hover:bg-[#ECEAE2] transition-colors"
                >
                  Request Stay
                </Link>
              </div>
            </div>
          )}

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Regional Excursions</p>
            <h2 className="font-serif text-3xl font-normal text-[#171816]">
              Curated Field & Craft Encounters
            </h2>
            <div className="divide-y divide-[#171816]/10 border-y border-[#171816]/10">
              {localExperiences.map((exp) => (
                <div key={exp.id} className="py-5 space-y-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-xl text-[#171816]">{exp.title}</h3>
                    <span className="font-mono text-xs text-[#5C5E58] tabular-nums shrink-0">
                      {formatJpy(exp.indicativeFeeJpy)}
                    </span>
                  </div>
                  <p className="text-xs text-[#5C5E58]">
                    {exp.season} · {exp.duration} · {exp.groupLimit}
                  </p>
                  <p className="text-sm leading-relaxed text-[#5C5E58]">{exp.summary}</p>
                </div>
              ))}
            </div>
            <Link
              to="/experiences"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#2B3B34] hover:opacity-75"
            >
              <span>View all seasonal experiences</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
