import React, { useState } from 'react';
import { EditorialImage } from '../components/EditorialImage';
import { IMAGES, MATERIALS_LIBRARY, PROPERTIES } from '../data/hospitality';
import { Link } from '../lib/router';

const PILLARS = [
  {
    number: '01',
    title: 'Interval Over Ornament (Ma)',
    body: 'We measure architecture by the calm space left unfilled between columns, eaves, and garden stones. Rooms remain deliberately free of visual noise so natural daylight and sound carry presence.',
  },
  {
    number: '02',
    title: 'Honest Aging Materials',
    body: 'Instead of sealed synthetic veneers that deteriorate, we build in kiln-charred cedar, unvarnished Kiso cypress, lime plaster, and volcanic basalt designed to gain character from rain and salt.',
  },
  {
    number: '03',
    title: 'Small Key Counts & Land Stewardship',
    body: 'With no more than fourteen pavilions at any sanctuary, over eighty-five percent of every estate remains undisturbed forest, moss garden, or coastal pine reserve.',
  },
];

export function AboutPage() {
  const [activeMaterialId, setActiveMaterialId] = useState<string>(MATERIALS_LIBRARY[0].id);
  const activeMaterial =
    MATERIALS_LIBRARY.find((m) => m.id === activeMaterialId) ?? MATERIALS_LIBRARY[0];

  return (
    <div>
      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <p className="text-xs tracking-[0.14em] text-[#5C5E58]">About Kiriya</p>
              <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-tight text-[#171816]">
                A house of paulownia wood, seasonal measure, and unhurried hospitality.
              </h1>
              <p className="text-base leading-relaxed text-[#5C5E58]">
                Founded in Kyoto in 2021 by a collective of architects, timberwrights, and regional hosts, Kiriya builds intimate sanctuaries that belong wholly to their terrain. We never replicate a standard hotel blueprint; each house answers its valley, cove, volcanic caldera, or cedar gorge.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t border-[#171816]/12 pt-6">
              <div>
                <p className="font-mono text-2xl text-[#171816] tabular-nums">4</p>
                <p className="mt-1 text-xs text-[#5C5E58]">Sanctuaries</p>
              </div>
              <div>
                <p className="font-mono text-2xl text-[#171816] tabular-nums">44</p>
                <p className="mt-1 text-xs text-[#5C5E58]">Total Suites</p>
              </div>
              <div>
                <p className="font-mono text-2xl text-[#171816] tabular-nums">24.5 ha</p>
                <p className="mt-1 text-xs text-[#5C5E58]">Preserved Grounds</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={IMAGES.yakushimaForest}
              alt="Mossy cedar path leading to timber tea house in Yakushima"
              aspectClassName="aspect-[4/3] lg:h-full"
              priority
            />
          </div>
        </div>
      </section>

      {/* Three Architectural Pillars */}
      <section className="border-y border-[#171816]/10 bg-[#ECEAE2]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-20">
          <div className="mb-12 max-w-xl space-y-2">
            <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Guiding Principles</p>
            <h2 className="font-serif text-3xl font-normal text-[#171816]">
              Restraint as a Measure of Care
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="border border-[#171816]/12 bg-[#F6F5F0] p-6 lg:p-8 space-y-4"
              >
                <span className="font-mono text-xs text-[#5C5E58]">{pillar.number}.</span>
                <h3 className="font-serif text-2xl text-[#171816]">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-[#5C5E58]">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Material Provenance Library */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Material Provenance</p>
            <h2 className="font-serif text-3xl font-normal text-[#171816]">
              Touchstones of Timber, Earth, and Stone
            </h2>
            <p className="text-sm leading-relaxed text-[#5C5E58]">
              Inspect the primary materials milled, quarried, and troweled across our four sanctuaries.
            </p>
            <div className="divide-y divide-[#171816]/10 border-y border-[#171816]/10">
              {MATERIALS_LIBRARY.map((mat) => {
                const selected = mat.id === activeMaterial.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setActiveMaterialId(mat.id)}
                    className={`flex w-full items-center justify-between py-4 px-2 text-left transition-colors ${
                      selected ? 'bg-[#ECEAE2]' : 'hover:bg-[#ECEAE2]/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-block h-4 w-4 border border-[#171816]/20"
                        style={{ backgroundColor: mat.swatchHex }}
                      />
                      <span className="font-serif text-xl text-[#171816]">{mat.name}</span>
                    </div>
                    <span className="text-xs text-[#5C5E58]">{mat.japanese}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#171816]/12 bg-[#ECEAE2] p-8 lg:p-10 flex flex-col justify-between space-y-8">
            <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[#171816]/12 pb-6">
              <div>
                <p className="text-xs text-[#5C5E58]">{activeMaterial.japanese}</p>
                <h3 className="mt-1 font-serif text-3xl text-[#171816]">{activeMaterial.name}</h3>
              </div>
              <div
                aria-hidden="true"
                className="h-16 w-28 border border-[#171816]/20"
                style={{ backgroundColor: activeMaterial.swatchHex }}
              />
            </div>

            <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 text-sm">
              <div>
                <dt className="text-xs text-[#5C5E58]">Regional Origin</dt>
                <dd className="mt-1 text-[#171816]">{activeMaterial.origin}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#5C5E58]">Surface Craft</dt>
                <dd className="mt-1 text-[#171816]">{activeMaterial.finish}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#5C5E58]">Architectural Role</dt>
                <dd className="mt-1 leading-relaxed text-[#171816]">{activeMaterial.role}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#5C5E58]">Tactile Signature</dt>
                <dd className="mt-1 italic font-serif text-lg text-[#171816]">
                  {activeMaterial.grainNote}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-4 border-t border-[#171816]/12 pt-6 text-xs">
              {PROPERTIES.map((p) => (
                <Link
                  key={p.id}
                  to={`/properties/${p.slug}`}
                  className="text-[#2B3B34] hover:underline"
                >
                  {p.name} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
