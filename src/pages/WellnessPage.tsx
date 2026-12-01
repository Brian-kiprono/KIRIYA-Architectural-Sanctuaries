import React from 'react';
import { EditorialImage } from '../components/EditorialImage';
import {
  IMAGES,
  THERMAL_PROFILES,
  WELLNESS_TREATMENTS,
  formatJpy,
  getPropertyById,
} from '../data/hospitality';
import { Link } from '../lib/router';

export function WellnessPage() {
  return (
    <div>
      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Thermal & Restorative Wellness</p>
              <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-tight text-[#171816]">
                Volcanic mineral springs, cypress steam, and floor-level stillness.
              </h1>
              <p className="text-sm leading-relaxed text-[#5C5E58]">
                Across our four sanctuaries, bathing is treated as an unhurried daily architecture rather than a separate spa wing. Mineral springs are cooled naturally through cedar air channels, preserving full silicate and magnesium balance.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 border-t border-[#171816]/12 pt-6">
              <Link
                to="/reservations"
                className="bg-[#2B3B34] px-5 py-2.5 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27] transition-colors"
              >
                Request Stay with Wellness
              </Link>
              <Link
                to="/contact"
                className="text-xs font-medium text-[#171816] hover:text-[#2B3B34]"
              >
                Consult Spa Concierge →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EditorialImage
              src={IMAGES.hakoneOnsen}
              alt="Open-air carved volcanic stone bath steaming in Hakone mountain mist"
              aspectClassName="aspect-[16/10] lg:h-full"
              priority
            />
          </div>
        </div>
      </section>

      {/* Water Chemistry & Bathhouse Table */}
      <section className="border-y border-[#171816]/10 bg-[#ECEAE2]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-20">
          <div className="mb-8 space-y-2">
            <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Hydrology Ledger</p>
            <h2 className="font-serif text-3xl font-normal text-[#171816]">
              Source Chemistry & Bathhouse Architecture
            </h2>
          </div>

          <div className="overflow-x-auto border border-[#171816]/12 bg-[#F6F5F0]">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#171816]/12 text-xs text-[#5C5E58]">
                  <th className="px-6 py-4 font-medium">Sanctuary</th>
                  <th className="px-6 py-4 font-medium">Water Source</th>
                  <th className="px-6 py-4 font-medium">Temperature</th>
                  <th className="px-6 py-4 font-medium">Acidity</th>
                  <th className="px-6 py-4 font-medium">Mineral Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171816]/10">
                {THERMAL_PROFILES.map((profile) => {
                  const prop = getPropertyById(profile.propertyId);
                  return (
                    <tr key={profile.propertyId} className="align-top">
                      <td className="px-6 py-5 font-serif text-lg text-[#171816] whitespace-nowrap">
                        {prop?.name}
                      </td>
                      <td className="px-6 py-5">
                        <p className="font-medium text-[#171816]">{profile.sourceName}</p>
                        <p className="mt-1 text-xs text-[#5C5E58]">{profile.bathArchitecture}</p>
                      </td>
                      <td className="px-6 py-5 font-mono text-xs text-[#171816] tabular-nums whitespace-nowrap">
                        {profile.temperatureC}
                      </td>
                      <td className="px-6 py-5 font-mono text-xs text-[#171816] tabular-nums whitespace-nowrap">
                        {profile.phValue}
                      </td>
                      <td className="px-6 py-5 text-xs leading-relaxed text-[#5C5E58]">
                        {profile.mineralComposition}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Treatments Catalog */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        <div className="mb-10 max-w-2xl space-y-2">
          <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Private Rituals</p>
          <h2 className="font-serif text-3xl font-normal text-[#171816]">
            Tatami Bodywork & Botanical Therapies
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {WELLNESS_TREATMENTS.map((treatment) => {
            const prop = getPropertyById(treatment.propertyId);
            return (
              <article
                key={treatment.id}
                className="flex flex-col justify-between border border-[#171816]/12 bg-[#F6F5F0] p-6 lg:p-8 space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#171816]/10 pb-3">
                    <span className="text-xs text-[#5C5E58]">
                      {prop?.name} · {treatment.modality}
                    </span>
                    <span className="font-mono text-xs text-[#171816] tabular-nums">
                      {treatment.durationMinutes} min · {formatJpy(treatment.indicativeFeeJpy)}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#171816]">{treatment.title}</h3>
                  <p className="text-sm leading-relaxed text-[#5C5E58]">{treatment.description}</p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-[#5C5E58]">In-suite or private pavilion</span>
                  <Link
                    to="/reservations"
                    prefill={{ propertyId: treatment.propertyId, wellnessId: treatment.id }}
                    className="bg-[#2B3B34] px-4 py-2 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27] transition-colors whitespace-nowrap"
                  >
                    Add to Stay Request
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
