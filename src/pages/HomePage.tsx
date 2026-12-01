import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import {
  DESTINATIONS,
  IMAGES,
  JOURNAL_ARTICLES,
  MATERIALS_LIBRARY,
  PROPERTIES,
  formatJpy,
} from '../data/hospitality';
import { Link, useRouter } from '../lib/router';

export function HomePage() {
  const { navigate } = useRouter();
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(PROPERTIES[0].id);
  const [checkIn, setCheckIn] = useState<string>('2026-12-10');
  const [checkOut, setCheckOut] = useState<string>('2026-12-13');
  const [guests, setGuests] = useState<number>(2);

  const handleAvailabilitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/reservations', {
      propertyId: selectedPropertyId,
      checkIn,
      checkOut,
      guests,
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[78vh] w-full overflow-hidden bg-[#161715] text-[#F6F5F0]">
        <img
          src={IMAGES.kyotoHero}
          alt="Kiriya Kyoto charred cedar pavilion overlooking still basalt water and moss garden at dawn"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#161715]/90 via-[#161715]/40 to-[#161715]/20"
        />
        <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-[1440px] flex-col justify-end px-6 pb-16 pt-28 lg:px-12 lg:pb-24">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs tracking-[0.16em] text-[#F6F5F0]/80">
              Kyoto · Naoshima · Hakone · Yakushima
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.06] tracking-tight text-[#F6F5F0]">
              Architecture shaped for stillness, mist, and seasonal return.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#F6F5F0]/85">
              Four intimate sanctuaries across Japan—each built in charred cedar, hand-troweled lime, and volcanic stone around natural water and quiet landscapes.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link
                to="/reservations"
                className="inline-flex items-center gap-2.5 bg-[#F6F5F0] px-6 py-3 text-xs font-medium tracking-wide text-[#171816] hover:bg-[#EAE8E1] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Plan Your Stay</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/properties"
                className="inline-flex items-center gap-2 border-b border-[#F6F5F0]/45 pb-1 text-xs font-medium tracking-wide text-[#F6F5F0] hover:border-[#F6F5F0] transition-colors whitespace-nowrap shrink-0"
              >
                Explore the Sanctuaries
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Inline Availability Bar */}
      <section aria-label="Quick stay availability check" className="border-b border-[#171816]/12 bg-[#ECEAE2]">
        <form
          onSubmit={handleAvailabilitySubmit}
          className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#171816]/10 md:grid-cols-5 md:divide-x md:divide-y-0"
        >
          <label className="flex flex-col justify-center px-6 py-4 lg:px-8">
            <span className="text-[11px] tracking-[0.1em] text-[#5C5E58]">Sanctuary</span>
            <select
              value={selectedPropertyId}
              onChange={(e) => setSelectedPropertyId(e.target.value)}
              className="mt-1 bg-transparent font-serif text-lg text-[#171816] focus:outline-none"
            >
              {PROPERTIES.map((prop) => (
                <option key={prop.id} value={prop.id}>
                  {prop.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col justify-center px-6 py-4 lg:px-8">
            <span className="text-[11px] tracking-[0.1em] text-[#5C5E58]">Arrival</span>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              required
              className="mt-1 bg-transparent font-mono text-sm text-[#171816] tabular-nums focus:outline-none"
            />
          </label>

          <label className="flex flex-col justify-center px-6 py-4 lg:px-8">
            <span className="text-[11px] tracking-[0.1em] text-[#5C5E58]">Departure</span>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              required
              className="mt-1 bg-transparent font-mono text-sm text-[#171816] tabular-nums focus:outline-none"
            />
          </label>

          <label className="flex flex-col justify-center px-6 py-4 lg:px-8">
            <span className="text-[11px] tracking-[0.1em] text-[#5C5E58]">Guests</span>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="mt-1 bg-transparent font-mono text-sm text-[#171816] tabular-nums focus:outline-none"
            >
              <option value={1}>1 Guest</option>
              <option value={2}>2 Guests</option>
              <option value={3}>3 Guests</option>
              <option value={4}>4 Guests</option>
            </select>
          </label>

          <div className="flex items-center px-6 py-4 lg:px-8">
            <button
              type="submit"
              className="w-full bg-[#2B3B34] px-5 py-3 text-xs font-medium tracking-wide text-[#F6F5F0] hover:bg-[#1F2D27] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Check Availability
            </button>
          </div>
        </form>
      </section>

      {/* Chapter 01: The Four Sanctuaries */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mb-14 flex flex-col gap-4 border-b border-[#171816]/12 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.14em] text-[#5C5E58]">01. The Collection</p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-tight text-[#171816]">
              Four landscapes, each answered by local timber and stone.
            </h2>
          </div>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#2B3B34] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
          >
            <span>View all sanctuaries</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
          {PROPERTIES.map((property) => (
            <article key={property.id} className="group flex flex-col">
              <Link to={`/properties/${property.slug}`} className="block">
                <EditorialImage
                  src={property.heroImage}
                  alt={property.heroImageAlt}
                  aspectClassName="aspect-[16/10]"
                />
              </Link>
              <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#171816]/10 pb-3">
                <Link
                  to={`/properties/${property.slug}`}
                  className="font-serif text-2xl font-normal text-[#171816] group-hover:text-[#2B3B34] transition-colors"
                >
                  {property.name}
                </Link>
                <span className="font-mono text-xs text-[#5C5E58] tabular-nums">
                  {property.suiteCount} Suites · {property.acreage}
                </span>
              </div>
              <p className="mt-2 text-xs text-[#5C5E58]">{property.locationLine}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5E58]">{property.tagline}</p>
              <div className="mt-4 flex items-center gap-6 text-xs font-medium text-[#2B3B34]">
                <Link
                  to={`/properties/${property.slug}`}
                  className="border-b border-transparent hover:border-[#2B3B34] transition-colors"
                >
                  Discover property
                </Link>
                <Link
                  to="/reservations"
                  prefill={{ propertyId: property.id }}
                  className="text-[#5C5E58] hover:text-[#171816] transition-colors"
                >
                  Request stay
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Chapter 02: Spatial Philosophy & Material Craft */}
      <section className="border-y border-[#171816]/10 bg-[#ECEAE2]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between px-6 py-16 lg:col-span-5 lg:px-12 lg:py-24">
            <div className="space-y-6">
              <p className="text-xs tracking-[0.14em] text-[#5C5E58]">02. Spatial Philosophy</p>
              <h2 className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-normal leading-tight text-[#171816]">
                The discipline of Ma: silence given architectural proportion.
              </h2>
              <p className="text-sm leading-relaxed text-[#5C5E58]">
                Every Kiriya suite is composed from unvarnished Kiso hinoki, slaked lime plaster, and locally quarried basalt. Rather than filling rooms with decorative objects, we calibrate thresholds, shoji paper screens, and garden eaves so natural light becomes the primary interior ornament.
              </p>
            </div>

            <div className="mt-10 space-y-5 border-t border-[#171816]/12 pt-8">
              <div className="grid grid-cols-2 gap-6">
                {MATERIALS_LIBRARY.slice(0, 4).map((mat) => (
                  <div key={mat.id} className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="inline-block h-3 w-3 border border-[#171816]/20"
                        style={{ backgroundColor: mat.swatchHex }}
                      />
                      <span className="text-xs font-medium text-[#171816]">{mat.name}</span>
                    </div>
                    <p className="text-xs text-[#5C5E58]">{mat.origin}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-6 pt-2 text-xs font-medium">
                <Link to="/about" className="text-[#2B3B34] hover:opacity-75 transition-opacity">
                  Read our philosophy →
                </Link>
                <Link to="/accommodation" className="text-[#5C5E58] hover:text-[#171816] transition-colors">
                  Explore suites & floorplans →
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EditorialImage
              src={IMAGES.hinokiSuite}
              alt="Hinoki wood joinery and shoji screen interior suite"
              className="h-full min-h-[380px]"
            />
          </div>
        </div>
      </section>

      {/* Chapter 03: Table & Thermal Waters (Atmospheric Charcoal Band) */}
      <section className="bg-[#161715] text-[#F6F5F0]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28">
          <div className="mb-14 max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.14em] text-[#F6F5F0]/65">03. Table & Thermal Waters</p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-tight text-[#F6F5F0]">
              Nourishment drawn directly from spring veins and morning harvests.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <article className="flex flex-col justify-between border border-[#F6F5F0]/12 p-6 lg:p-8">
              <div>
                <EditorialImage
                  src={IMAGES.kaisekiDining}
                  alt="Chef preparing seasonal kaiseki dish at keyaki timber counter"
                  aspectClassName="aspect-[4/3]"
                />
                <p className="mt-6 text-xs text-[#F6F5F0]/65">
                  Culinary · Twenty-Four Micro-Seasons
                </p>
                <h3 className="mt-2 font-serif text-2xl font-normal text-[#F6F5F0]">
                  Kaiseki & Charcoal Hearths
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F6F5F0]/75">
                  Eight-seat timber counters and sunken volcanic-stone hearths serving Menus rewritten every fifteen days around line-caught coastal fish, mountain shoots, and soft spring dashi.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#F6F5F0]/10">
                <Link
                  to="/dining"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#F6F5F0] hover:opacity-75 transition-opacity"
                >
                  <span>Explore dining rooms & seasonal menus</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>

            <article className="flex flex-col justify-between border border-[#F6F5F0]/12 p-6 lg:p-8">
              <div>
                <EditorialImage
                  src={IMAGES.hakoneOnsen}
                  alt="Carved volcanic basalt thermal bath steaming beside Hakone forest"
                  aspectClassName="aspect-[4/3]"
                />
                <p className="mt-6 text-xs text-[#F6F5F0]/65">
                  Thermal Wellness · Natural Geothermal Springs
                </p>
                <h3 className="mt-2 font-serif text-2xl font-normal text-[#F6F5F0]">
                  Basalt Onsen & Forest Bathing
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F6F5F0]/75">
                  Geothermal mineral waters cooled gently through grooved cedar channels, paired with floor-level Seitai bodywork, sahari bronze sound resonance, and wild camellia rituals.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#F6F5F0]/10">
                <Link
                  to="/wellness"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#F6F5F0] hover:opacity-75 transition-opacity"
                >
                  <span>Explore thermal waters & treatments</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Chapter 04: Destinations & Journal Editorial Grid */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs tracking-[0.14em] text-[#5C5E58]">04. Geography & Seasons</p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-normal leading-tight text-[#171816]">
              Regions defined by altitude, tide, and canopy.
            </h2>
            <p className="text-sm leading-relaxed text-[#5C5E58]">
              Travel across our sanctuaries following Japan’s shifting micro-climates—from spring moss in Kyoto to crisp autumn sea visibility across the Seto archipelago.
            </p>
            <div className="divide-y divide-[#171816]/10 border-y border-[#171816]/10">
              {DESTINATIONS.map((dest) => (
                <Link
                  key={dest.id}
                  to={`/destinations/${dest.slug}`}
                  className="flex items-center justify-between py-4 group"
                >
                  <div>
                    <p className="font-serif text-xl text-[#171816] group-hover:text-[#2B3B34] transition-colors">
                      {dest.name}
                    </p>
                    <p className="text-xs text-[#5C5E58]">
                      {dest.prefecture} · {dest.elevation}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#5C5E58] transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#2B3B34] hover:opacity-75 transition-opacity"
            >
              <span>All destinations & seasonal guide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-baseline justify-between border-b border-[#171816]/12 pb-4">
              <h3 className="font-serif text-2xl font-normal text-[#171816]">
                From the Kiriya Journal
              </h3>
              <Link to="/journal" className="text-xs font-medium text-[#2B3B34] hover:opacity-75">
                All essays →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {JOURNAL_ARTICLES.slice(0, 2).map((article) => (
                <article key={article.id} className="group flex flex-col">
                  <Link to={`/journal/${article.slug}`}>
                    <EditorialImage
                      src={article.image}
                      alt={article.imageAlt}
                      aspectClassName="aspect-[4/3]"
                    />
                  </Link>
                  <p className="mt-4 text-xs text-[#5C5E58]">
                    {article.category} · {article.publishedDate} · {article.readTime}
                  </p>
                  <Link
                    to={`/journal/${article.slug}`}
                    className="mt-2 font-serif text-xl leading-snug text-[#171816] group-hover:text-[#2B3B34] transition-colors"
                  >
                    {article.title}
                  </Link>
                  <p className="mt-2 text-sm text-[#5C5E58]">{article.subtitle}</p>
                </article>
              ))}
            </div>

            <div className="border border-[#171816]/12 bg-[#ECEAE2] p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="font-serif text-xl text-[#171816]">
                  Honest Concierge & Direct Stay Requests
                </p>
                <p className="text-xs text-[#5C5E58]">
                  Check real-time request availability and indicative seasonal tariffs without online card charges.
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <Link
                  to="/contact"
                  className="text-xs font-medium text-[#171816] hover:text-[#2B3B34] whitespace-nowrap"
                >
                  Contact Desk
                </Link>
                <Link
                  to="/reservations"
                  className="bg-[#2B3B34] px-5 py-2.5 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27] transition-colors whitespace-nowrap"
                >
                  Reservations
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
