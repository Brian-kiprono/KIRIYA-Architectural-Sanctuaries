import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { Lightbox } from '../components/Lightbox';
import {
  ACCOMMODATIONS,
  DINING_VENUES,
  EXPERIENCES,
  LandscapeType,
  PROPERTIES,
  THERMAL_PROFILES,
  formatJpy,
} from '../data/hospitality';
import { Link } from '../lib/router';

const LANDSCAPE_FILTERS: Array<'All' | LandscapeType> = [
  'All',
  'Valley',
  'Coastal',
  'Caldera',
  'Rainforest',
];

export function PropertiesPage() {
  const [landscape, setLandscape] = useState<'All' | LandscapeType>('All');

  const filtered =
    landscape === 'All'
      ? PROPERTIES
      : PROPERTIES.filter((p) => p.landscape === landscape);

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
      <header className="flex flex-col gap-8 border-b border-[#171816]/12 pb-12 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Property Collection</p>
          <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-tight text-[#171816]">
            Forty-four suites across four architectural sanctuaries.
          </h1>
          <p className="text-base leading-relaxed text-[#5C5E58]">
            Each Kiriya property is intentionally small in key count, designed in collaboration with regional Japanese architectural practices and master timberwrights.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter properties by landscape"
          className="flex flex-wrap items-center gap-1 bg-[#ECEAE2] p-1 self-start lg:self-auto"
        >
          {LANDSCAPE_FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLandscape(item)}
              className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                landscape === item
                  ? 'bg-[#2B3B34] text-[#F6F5F0]'
                  : 'text-[#5C5E58] hover:text-[#171816]'
              }`}
            >
              {item === 'All' ? 'All Sanctuaries' : item}
            </button>
          ))}
        </div>
      </header>

      <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-2">
        {filtered.map((property) => {
          const propSuites = ACCOMMODATIONS.filter((a) => a.propertyId === property.id);
          const minRate = Math.min(...propSuites.map((s) => s.indicativeNightlyJpy));
          return (
            <article
              key={property.id}
              className="flex flex-col justify-between border border-[#171816]/10 bg-[#F6F5F0]"
            >
              <div>
                <Link to={`/properties/${property.slug}`} className="block">
                  <EditorialImage
                    src={property.heroImage}
                    alt={property.heroImageAlt}
                    aspectClassName="aspect-[16/10]"
                  />
                </Link>
                <div className="p-6 lg:p-8 space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-xs text-[#5C5E58]">
                      {property.locationLine} · {property.japaneseName}
                    </span>
                    <span className="font-mono text-xs text-[#5C5E58] tabular-nums">
                      From {formatJpy(minRate)} / night
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl font-normal text-[#171816]">
                    <Link to={`/properties/${property.slug}`} className="hover:text-[#2B3B34] transition-colors">
                      {property.name}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-[#5C5E58]">{property.description}</p>
                  <div className="grid grid-cols-2 gap-4 border-t border-[#171816]/10 pt-4 text-xs">
                    <div>
                      <span className="text-[#5C5E58]">Lead Architect</span>
                      <p className="mt-1 font-medium text-[#171816]">{property.architect}</p>
                    </div>
                    <div>
                      <span className="text-[#5C5E58]">Scale</span>
                      <p className="mt-1 font-mono text-[#171816] tabular-nums">
                        {property.suiteCount} Keys · {property.acreage}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#171816]/10 px-6 py-4 lg:px-8">
                <Link
                  to={`/properties/${property.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#2B3B34] hover:opacity-75"
                >
                  <span>Full Presentation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/reservations"
                  prefill={{ propertyId: property.id }}
                  className="text-xs font-medium text-[#171816] hover:text-[#2B3B34]"
                >
                  Request Dates →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function PropertyDetailPage({ slug }: { slug: string }) {
  const property = PROPERTIES.find((p) => p.slug === slug) ?? PROPERTIES[0];
  const suites = ACCOMMODATIONS.filter((a) => a.propertyId === property.id);
  const dining = DINING_VENUES.find((d) => d.propertyId === property.id);
  const thermal = THERMAL_PROFILES.find((t) => t.propertyId === property.id);
  const experiences = EXPERIENCES.filter((e) => e.propertyId === property.id);

  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-6 pt-12 pb-14 lg:px-12 lg:pt-16">
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 text-xs text-[#5C5E58] hover:text-[#171816] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Sanctuaries</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs tracking-[0.14em] text-[#5C5E58]">
              {property.locationLine} · {property.japaneseName} · Opened {property.yearOpened}
            </p>
            <h1 className="font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-normal leading-tight text-[#171816]">
              {property.name}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#5C5E58]">
              {property.description}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              to="/reservations"
              prefill={{ propertyId: property.id }}
              className="inline-flex items-center gap-2 bg-[#2B3B34] px-6 py-3 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27] transition-colors whitespace-nowrap"
            >
              <span>Check Dates for {property.name}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-10">
          <EditorialImage
            src={property.heroImage}
            alt={property.heroImageAlt}
            aspectClassName="aspect-[16/9] max-h-[600px]"
            onClick={() =>
              setLightboxImage({
                src: property.heroImage,
                alt: property.heroImageAlt,
                caption: `${property.name} — ${property.locationLine}`,
              })
            }
            priority
          />
        </div>

        {/* Full-Width Key Specs Row */}
        <div className="mt-8 grid grid-cols-2 gap-6 border-y border-[#171816]/12 py-6 md:grid-cols-4">
          {property.highlights.map((h) => (
            <div key={h.label}>
              <p className="text-xs text-[#5C5E58]">{h.label}</p>
              <p className="mt-1 font-serif text-xl text-[#171816]">{h.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Architectural Thesis & Gallery */}
      <section className="border-b border-[#171816]/10 bg-[#ECEAE2]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Architectural Monograph</p>
              <h2 className="font-serif text-3xl font-normal text-[#171816]">
                Designed by {property.architect}
              </h2>
              <p className="text-sm leading-relaxed text-[#5C5E58]">
                {property.architecturalThesis}
              </p>
              <div className="border-t border-[#171816]/12 pt-5 space-y-3">
                <h3 className="text-xs font-medium text-[#5C5E58]">Primary Material Palette</h3>
                <ul className="space-y-1.5 text-sm text-[#171816]">
                  {property.materialsUsed.map((mat) => (
                    <li key={mat}>· {mat}</li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-[#171816]/12 pt-5 space-y-2">
                <h3 className="text-xs font-medium text-[#5C5E58]">Arrival & Timings</h3>
                <p className="text-sm leading-relaxed text-[#5C5E58]">{property.arrivalProtocol}</p>
                <p className="font-mono text-xs text-[#171816] tabular-nums">
                  Check-in {property.checkInTime} · Check-out {property.checkOutTime}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {property.galleryImages.map((img, i) => (
                <div
                  key={img.caption}
                  className={i === 0 ? 'sm:col-span-2' : ''}
                >
                  <EditorialImage
                    src={img.src}
                    alt={img.alt}
                    caption={img.caption}
                    aspectClassName={i === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                    onClick={() => setLightboxImage(img)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Suites & Residences at This Sanctuary */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        <div className="mb-10 flex items-end justify-between border-b border-[#171816]/12 pb-6">
          <div>
            <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Accommodation</p>
            <h2 className="mt-2 font-serif text-3xl font-normal text-[#171816]">
              Suites & Residences at {property.name}
            </h2>
          </div>
          <Link to="/accommodation" className="text-xs font-medium text-[#2B3B34] hover:opacity-75">
            Compare all accommodations →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {suites.map((suite) => (
            <article key={suite.id} className="border border-[#171816]/12 bg-[#F6F5F0]">
              <EditorialImage
                src={suite.image}
                alt={suite.imageAlt}
                aspectClassName="aspect-[16/10]"
              />
              <div className="p-6 lg:p-8 space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs text-[#5C5E58]">
                    {suite.category} · {suite.areaSqm} m² + {suite.terraceSqm} m² deck
                  </span>
                  <span className="font-mono text-xs text-[#171816] tabular-nums">
                    From {formatJpy(suite.indicativeNightlyJpy)} / night
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-[#171816]">{suite.name}</h3>
                <p className="text-sm leading-relaxed text-[#5C5E58]">{suite.summary}</p>
                <p className="text-xs text-[#5C5E58]">
                  Max {suite.maxGuests} guests · {suite.privateBath}
                </p>
                <div className="flex items-center gap-6 pt-3 border-t border-[#171816]/10">
                  <Link
                    to="/reservations"
                    prefill={{ propertyId: property.id, accommodationId: suite.id }}
                    className="bg-[#2B3B34] px-4 py-2 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27] transition-colors"
                  >
                    Request This Suite
                  </Link>
                  <Link
                    to="/accommodation"
                    className="text-xs font-medium text-[#5C5E58] hover:text-[#171816]"
                  >
                    View floorplan
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Dining, Thermal & Experiences Cross-Links */}
      <section className="border-t border-[#171816]/10 bg-[#ECEAE2]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-3 lg:px-12">
          {dining && (
            <div className="border border-[#171816]/12 bg-[#F6F5F0] p-6 space-y-3">
              <p className="text-xs text-[#5C5E58]">Dining · {dining.cuisineStyle}</p>
              <h3 className="font-serif text-2xl text-[#171816]">{dining.name}</h3>
              <p className="text-sm leading-relaxed text-[#5C5E58]">{dining.philosophy}</p>
              <Link to="/dining" className="inline-block pt-2 text-xs font-medium text-[#2B3B34]">
                View seasonal menu →
              </Link>
            </div>
          )}

          {thermal && (
            <div className="border border-[#171816]/12 bg-[#F6F5F0] p-6 space-y-3">
              <p className="text-xs text-[#5C5E58]">Thermal Bathhouse</p>
              <h3 className="font-serif text-2xl text-[#171816]">{thermal.sourceName}</h3>
              <p className="text-sm leading-relaxed text-[#5C5E58]">{thermal.bathArchitecture}</p>
              <p className="font-mono text-xs text-[#171816] tabular-nums">
                {thermal.temperatureC} · {thermal.phValue}
              </p>
              <Link to="/wellness" className="inline-block pt-2 text-xs font-medium text-[#2B3B34]">
                Explore wellness rituals →
              </Link>
            </div>
          )}

          <div className="border border-[#171816]/12 bg-[#F6F5F0] p-6 space-y-3">
            <p className="text-xs text-[#5C5E58]">Private Excursions</p>
            <h3 className="font-serif text-2xl text-[#171816]">Guided Experiences</h3>
            <ul className="space-y-2 text-sm text-[#5C5E58]">
              {experiences.map((exp) => (
                <li key={exp.id}>· {exp.title} ({exp.duration})</li>
              ))}
            </ul>
            <Link to="/experiences" className="inline-block pt-2 text-xs font-medium text-[#2B3B34]">
              Explore experiences →
            </Link>
          </div>
        </div>
      </section>

      <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </div>
  );
}
