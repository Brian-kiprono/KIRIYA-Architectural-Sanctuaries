import React, { useEffect, useMemo, useState } from 'react';
import { Check, Info, Search } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import {
  ACCOMMODATIONS,
  EXPERIENCES,
  PROPERTIES,
  WELLNESS_TREATMENTS,
  formatJpy,
} from '../data/hospitality';
import { Link, useRouter } from '../lib/router';

interface BookingStatusInfo {
  mode: string;
  pmsConnected: boolean;
  paymentGatewayConnected: boolean;
  currency: string;
  disclosure: string;
}

interface PricingEstimate {
  currency: 'JPY';
  nightlyBaseJpy: number;
  seasonalAdjustmentJpy: number;
  enhancementsJpy: number;
  serviceChargeJpy: number;
  localTaxJpy: number;
  indicativeTotalJpy: number;
  indicativeOnly: true;
}

interface AvailabilityResult {
  status: 'indicative_open' | 'unavailable_dates' | 'capacity_exceeded';
  available: boolean;
  pmsVerified: boolean;
  nights: number;
  propertyName?: string;
  accommodationName?: string;
  pricingEstimate?: PricingEstimate;
  message: string;
}

interface ReservationRecord {
  reference: string;
  status: 'pending_concierge_verification' | 'withdrawn_by_guest';
  createdAt: string;
  propertyName: string;
  accommodationName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  guest: {
    fullName: string;
    email: string;
    phone: string;
    country: string;
    specialRequests: string;
  };
  pricingEstimate: PricingEstimate;
  pmsVerified: boolean;
  paymentCaptured: boolean;
}

export function ReservationsPage() {
  const { prefill, clearPrefill } = useRouter();
  const [activeTab, setActiveTab] = useState<'new' | 'lookup'>('new');
  const [bookingStatus, setBookingStatus] = useState<BookingStatusInfo | null>(null);

  // Stay selection state
  const [propertyId, setPropertyId] = useState<string>(
    prefill?.propertyId || PROPERTIES[0].id,
  );
  const propertySuites = useMemo(
    () => ACCOMMODATIONS.filter((a) => a.propertyId === propertyId),
    [propertyId],
  );
  const [accommodationId, setAccommodationId] = useState<string>(
    prefill?.accommodationId || ACCOMMODATIONS[0].id,
  );
  const [checkIn, setCheckIn] = useState<string>(prefill?.checkIn || '2026-12-10');
  const [checkOut, setCheckOut] = useState<string>(prefill?.checkOut || '2026-12-13');
  const [guests, setGuests] = useState<number>(prefill?.guests || 2);
  const [enhancementIds, setEnhancementIds] = useState<string[]>(() => {
    const initial: string[] = [];
    if (prefill?.experienceId) initial.push(prefill.experienceId);
    if (prefill?.wellnessId) initial.push(prefill.wellnessId);
    return initial;
  });

  // Availability check state
  const [checking, setChecking] = useState(false);
  const [availability, setAvailability] = useState<AvailabilityResult | null>(null);
  const [availError, setAvailError] = useState<string | null>(null);

  // Guest details & submission state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [acknowledgedNonBinding, setAcknowledgedNonBinding] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedRequest, setConfirmedRequest] = useState<ReservationRecord | null>(null);

  // Lookup / Withdraw state
  const [lookupRef, setLookupRef] = useState('');
  const [lookupEmail, setLookupEmail] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<ReservationRecord | null>(null);

  // Fetch honest system status
  useEffect(() => {
    fetch('/api/booking-status')
      .then((r) => r.json())
      .then((data: BookingStatusInfo) => setBookingStatus(data))
      .catch(() => {});
  }, []);

  // Apply prefill on mount if provided, then clear
  useEffect(() => {
    if (!prefill) return;
    if (prefill.propertyId) setPropertyId(prefill.propertyId);
    if (prefill.accommodationId) setAccommodationId(prefill.accommodationId);
    if (prefill.checkIn) setCheckIn(prefill.checkIn);
    if (prefill.checkOut) setCheckOut(prefill.checkOut);
    if (prefill.guests) setGuests(prefill.guests);
    clearPrefill();
  }, [prefill, clearPrefill]);

  // Keep accommodationId synced when property changes
  useEffect(() => {
    const valid = propertySuites.some((s) => s.id === accommodationId);
    if (!valid && propertySuites[0]) {
      setAccommodationId(propertySuites[0].id);
    }
  }, [propertySuites, accommodationId]);

  const selectedProperty = PROPERTIES.find((p) => p.id === propertyId) ?? PROPERTIES[0];
  const selectedSuite =
    ACCOMMODATIONS.find((a) => a.id === accommodationId) ?? propertySuites[0];

  const propertyExperiences = EXPERIENCES.filter((e) => e.propertyId === propertyId);
  const propertyWellness = WELLNESS_TREATMENTS.filter((w) => w.propertyId === propertyId);

  const toggleEnhancement = (id: string) => {
    setEnhancementIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setAvailability(null);
  };

  const runAvailabilityCheck = async () => {
    setAvailError(null);
    setChecking(true);
    try {
      const res = await fetch('/api/availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId,
          accommodationId,
          checkIn,
          checkOut,
          guests,
          enhancementIds,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAvailError(data.error || 'Could not validate dates.');
        setAvailability(null);
      } else {
        setAvailability(data as AvailabilityResult);
      }
    } catch {
      setAvailError('Unable to reach availability verification service.');
    } finally {
      setChecking(false);
    }
  };

  // Run initial check when selection is ready
  useEffect(() => {
    setAvailability(null);
  }, [propertyId, accommodationId, checkIn, checkOut, guests]);

  const handleReservationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId,
          accommodationId,
          checkIn,
          checkOut,
          guests,
          enhancementIds,
          fullName,
          email,
          phone,
          country,
          specialRequests,
          acknowledgedNonBinding,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || 'Unable to log reservation request.');
      } else {
        setConfirmedRequest(data.reservation as ReservationRecord);
      }
    } catch {
      setSubmitError('Network error submitting reservation request.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    setLookupResult(null);
    setLookupLoading(true);
    try {
      const params = new URLSearchParams({ email: lookupEmail.trim() });
      const res = await fetch(
        `/api/reservations/${encodeURIComponent(lookupRef.trim().toUpperCase())}?${params.toString()}`,
      );
      const data = await res.json();
      if (!res.ok) {
        setLookupError(data.error || 'Request not found.');
      } else {
        setLookupResult(data.reservation as ReservationRecord);
      }
    } catch {
      setLookupError('Unable to query reservation request.');
    } finally {
      setLookupLoading(false);
    }
  };

  const handleWithdraw = async () => {
    if (!lookupResult) return;
    setLookupLoading(true);
    try {
      const params = new URLSearchParams({ email: lookupResult.guest.email });
      const res = await fetch(
        `/api/reservations/${encodeURIComponent(lookupResult.reference)}?${params.toString()}`,
        { method: 'DELETE' },
      );
      const data = await res.json();
      if (res.ok) {
        setLookupResult(data.reservation as ReservationRecord);
      }
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
      <header className="flex flex-col gap-6 border-b border-[#171816]/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Reservations Desk</p>
          <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-tight text-[#171816]">
            Stay Request & Availability Verification
          </h1>
          <p className="text-sm leading-relaxed text-[#5C5E58]">
            Configure your sanctuary stay, run a calendar check against held requests, and submit a non-binding reservation request directly to our Kyoto Concierge Desk.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-[#ECEAE2] p-1 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('new')}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'new'
                ? 'bg-[#2B3B34] text-[#F6F5F0]'
                : 'text-[#5C5E58] hover:text-[#171816]'
            }`}
          >
            New Stay Request
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('lookup')}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'lookup'
                ? 'bg-[#2B3B34] text-[#F6F5F0]'
                : 'text-[#5C5E58] hover:text-[#171816]'
            }`}
          >
            Lookup Existing Request
          </button>
        </div>
      </header>

      {/* Honest Booking Provider Transparency Notice */}
      <aside
        aria-label="Booking system integration disclosure"
        className="mt-8 border border-[#171816]/15 bg-[#ECEAE2] p-5 lg:p-6 flex items-start gap-4"
      >
        <Info className="h-5 w-5 text-[#2B3B34] shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs leading-relaxed text-[#171816]">
          <p className="font-medium">
            Transparent Reservation Status: Concierge Request Mode (Live PMS & Payment Settlement Not Connected)
          </p>
          <p className="text-[#5C5E58]">
            {bookingStatus?.disclosure ||
              'Actual room inventory, guaranteed dynamic pricing, and online payment capture require an external Property Management System (PMS) and payment gateway. This experience validates dates and capacity honestly on our server and records a non-binding reservation request without collecting payment card numbers.'}
          </p>
        </div>
      </aside>

      {activeTab === 'lookup' ? (
        <section className="mt-12 max-w-2xl space-y-8">
          <form
            onSubmit={handleLookup}
            className="border border-[#171816]/12 bg-[#F6F5F0] p-6 lg:p-8 space-y-5"
          >
            <h2 className="font-serif text-2xl text-[#171816]">
              Inspect or Withdraw a Stay Request
            </h2>
            <p className="text-xs text-[#5C5E58]">
              Enter the reference code issued upon submission (e.g. REQ-KRY-XXXXXX) and the matching guest email address.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171816]">Reference Code</span>
                <input
                  type="text"
                  required
                  value={lookupRef}
                  onChange={(e) => setLookupRef(e.target.value)}
                  placeholder="REQ-KRY-A1B2C3"
                  className="w-full border border-[#171816]/20 bg-white px-3.5 py-2.5 font-mono text-sm text-[#171816] uppercase"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171816]">Guest Email</span>
                <input
                  type="email"
                  required
                  value={lookupEmail}
                  onChange={(e) => setLookupEmail(e.target.value)}
                  placeholder="guest@example.com"
                  className="w-full border border-[#171816]/20 bg-white px-3.5 py-2.5 text-sm text-[#171816]"
                />
              </label>
            </div>
            {lookupError && (
              <p role="alert" className="text-xs text-[#7C2D12]">
                {lookupError}
              </p>
            )}
            <button
              type="submit"
              disabled={lookupLoading}
              className="inline-flex items-center gap-2 bg-[#2B3B34] px-5 py-2.5 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27] disabled:opacity-50"
            >
              <Search className="h-3.5 w-3.5" />
              <span>{lookupLoading ? 'Searching...' : 'Retrieve Request'}</span>
            </button>
          </form>

          {lookupResult && (
            <div className="border border-[#171816]/15 bg-[#ECEAE2] p-6 lg:p-8 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171816]/12 pb-4">
                <div>
                  <p className="font-mono text-xs text-[#5C5E58]">{lookupResult.reference}</p>
                  <h3 className="font-serif text-2xl text-[#171816]">
                    {lookupResult.propertyName} — {lookupResult.accommodationName}
                  </h3>
                </div>
                <span className="font-mono text-xs font-medium text-[#2B3B34]">
                  {lookupResult.status === 'pending_concierge_verification'
                    ? 'Status: Pending Concierge Verification'
                    : 'Status: Withdrawn by Guest'}
                </span>
              </div>

              <dl className="grid grid-cols-2 gap-4 text-xs sm:grid-cols-4">
                <div>
                  <dt className="text-[#5C5E58]">Arrival</dt>
                  <dd className="mt-1 font-mono text-[#171816]">{lookupResult.checkIn}</dd>
                </div>
                <div>
                  <dt className="text-[#5C5E58]">Departure</dt>
                  <dd className="mt-1 font-mono text-[#171816]">{lookupResult.checkOut}</dd>
                </div>
                <div>
                  <dt className="text-[#5C5E58]">Nights · Guests</dt>
                  <dd className="mt-1 font-mono text-[#171816] tabular-nums">
                    {lookupResult.nights} · {lookupResult.guests}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5C5E58]">Indicative Estimate</dt>
                  <dd className="mt-1 font-mono text-[#171816] tabular-nums">
                    {formatJpy(lookupResult.pricingEstimate.indicativeTotalJpy)}
                  </dd>
                </div>
              </dl>

              <p className="text-xs text-[#5C5E58]">
                Payment Captured: None (No payment processor connected) · PMS Confirmed: No
              </p>

              {lookupResult.status === 'pending_concierge_verification' && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleWithdraw}
                    disabled={lookupLoading}
                    className="border border-[#7C2D12]/40 px-4 py-2 text-xs font-medium text-[#7C2D12] hover:bg-[#7C2D12]/10"
                  >
                    Withdraw Stay Request
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      ) : confirmedRequest ? (
        <section className="mt-12 max-w-3xl border border-[#2B3B34]/35 bg-[#ECEAE2] p-8 lg:p-10 space-y-6">
          <div className="flex items-center gap-3 text-[#2B3B34]">
            <Check className="h-5 w-5" />
            <span className="text-xs font-medium tracking-[0.1em]">
              Reservation Request Logged (Awaiting PMS Verification)
            </span>
          </div>

          <div className="space-y-2 border-b border-[#171816]/12 pb-6">
            <p className="font-mono text-xs text-[#5C5E58]">
              Reference: {confirmedRequest.reference}
            </p>
            <h2 className="font-serif text-3xl text-[#171816]">
              {confirmedRequest.propertyName} — {confirmedRequest.accommodationName}
            </h2>
            <p className="text-sm leading-relaxed text-[#5C5E58]">
              We have recorded your stay request for {confirmedRequest.guest.fullName}. No payment has been charged and this is not yet a binding hotel confirmation. Our Kyoto Concierge Desk will verify live room inventory and send an official confirmation & secure settlement link to{' '}
              <span className="text-[#171816] font-medium">{confirmedRequest.guest.email}</span>.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-6 text-xs sm:grid-cols-4">
            <div>
              <dt className="text-[#5C5E58]">Check-In</dt>
              <dd className="mt-1 font-mono text-sm text-[#171816]">{confirmedRequest.checkIn}</dd>
            </div>
            <div>
              <dt className="text-[#5C5E58]">Check-Out</dt>
              <dd className="mt-1 font-mono text-sm text-[#171816]">{confirmedRequest.checkOut}</dd>
            </div>
            <div>
              <dt className="text-[#5C5E58]">Guests</dt>
              <dd className="mt-1 font-mono text-sm text-[#171816] tabular-nums">
                {confirmedRequest.guests}
              </dd>
            </div>
            <div>
              <dt className="text-[#5C5E58]">Indicative Total</dt>
              <dd className="mt-1 font-mono text-sm text-[#171816] tabular-nums">
                {formatJpy(confirmedRequest.pricingEstimate.indicativeTotalJpy)}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-4 border-t border-[#171816]/12 pt-6">
            <button
              type="button"
              onClick={() => {
                setLookupRef(confirmedRequest.reference);
                setLookupEmail(confirmedRequest.guest.email);
                setLookupResult(confirmedRequest);
                setConfirmedRequest(null);
                setActiveTab('lookup');
              }}
              className="bg-[#2B3B34] px-5 py-2.5 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27]"
            >
              Manage This Request
            </button>
            <Link
              to="/"
              className="border border-[#171816]/25 px-5 py-2.5 text-xs font-medium text-[#171816] hover:bg-[#F6F5F0]"
            >
              Return Home
            </Link>
          </div>
        </section>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 7 Columns: Steps 1-3 */}
          <div className="lg:col-span-7 space-y-10">
            {/* Step 01: Sanctuary & Suite */}
            <section className="border border-[#171816]/12 bg-[#F6F5F0] p-6 lg:p-8 space-y-6">
              <div className="border-b border-[#171816]/10 pb-3">
                <p className="text-xs text-[#5C5E58]">01. Sanctuary & Accommodation</p>
                <h2 className="mt-1 font-serif text-2xl text-[#171816]">Select Your Stay</h2>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#171816]">Sanctuary</span>
                  <select
                    value={propertyId}
                    onChange={(e) => setPropertyId(e.target.value)}
                    className="w-full border border-[#171816]/20 bg-white px-3.5 py-2.5 text-sm text-[#171816]"
                  >
                    {PROPERTIES.map((prop) => (
                      <option key={prop.id} value={prop.id}>
                        {prop.name} ({prop.locationLine})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#171816]">Suite or Residence</span>
                  <select
                    value={accommodationId}
                    onChange={(e) => setAccommodationId(e.target.value)}
                    className="w-full border border-[#171816]/20 bg-white px-3.5 py-2.5 text-sm text-[#171816]"
                  >
                    {propertySuites.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {formatJpy(s.indicativeNightlyJpy)}/night (Max {s.maxGuests})
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#171816]">Check-In</span>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full border border-[#171816]/20 bg-white px-3.5 py-2.5 font-mono text-sm text-[#171816] tabular-nums"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#171816]">Check-Out</span>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full border border-[#171816]/20 bg-white px-3.5 py-2.5 font-mono text-sm text-[#171816] tabular-nums"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#171816]">Guests</span>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full border border-[#171816]/20 bg-white px-3.5 py-2.5 font-mono text-sm text-[#171816] tabular-nums"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Optional Enhancements */}
              <div className="border-t border-[#171816]/10 pt-5 space-y-3">
                <p className="text-xs font-medium text-[#171816]">
                  Optional Guided Excursions & Thermal Rituals
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {propertyExperiences.map((exp) => {
                    const checked = enhancementIds.includes(exp.id);
                    return (
                      <label
                        key={exp.id}
                        className={`flex cursor-pointer items-start gap-3 border p-3 text-xs transition-colors ${
                          checked
                            ? 'border-[#2B3B34] bg-[#ECEAE2]'
                            : 'border-[#171816]/12 hover:bg-[#ECEAE2]/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleEnhancement(exp.id)}
                          className="mt-0.5 accent-[#2B3B34]"
                        />
                        <div className="space-y-0.5">
                          <span className="font-medium text-[#171816] block">{exp.title}</span>
                          <span className="font-mono text-[#5C5E58] tabular-nums">
                            +{formatJpy(exp.indicativeFeeJpy)} · {exp.duration}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                  {propertyWellness.map((well) => {
                    const checked = enhancementIds.includes(well.id);
                    return (
                      <label
                        key={well.id}
                        className={`flex cursor-pointer items-start gap-3 border p-3 text-xs transition-colors ${
                          checked
                            ? 'border-[#2B3B34] bg-[#ECEAE2]'
                            : 'border-[#171816]/12 hover:bg-[#ECEAE2]/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleEnhancement(well.id)}
                          className="mt-0.5 accent-[#2B3B34]"
                        />
                        <div className="space-y-0.5">
                          <span className="font-medium text-[#171816] block">{well.title}</span>
                          <span className="font-mono text-[#5C5E58] tabular-nums">
                            +{formatJpy(well.indicativeFeeJpy)} · {well.durationMinutes} min
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#171816]/10 pt-5">
                <p className="text-xs text-[#5C5E58]">
                  Run server validation before submitting guest details.
                </p>
                <button
                  type="button"
                  onClick={runAvailabilityCheck}
                  disabled={checking}
                  className="bg-[#2B3B34] px-5 py-2.5 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27] disabled:opacity-50 transition-colors"
                >
                  {checking ? 'Checking Calendar...' : 'Check Indicative Availability'}
                </button>
              </div>

              {availError && (
                <p role="alert" className="border border-[#7C2D12]/30 bg-[#7C2D12]/8 p-3 text-xs text-[#7C2D12]">
                  {availError}
                </p>
              )}

              {availability && (
                <div
                  className={`border p-4 text-xs leading-relaxed ${
                    availability.available
                      ? 'border-[#2B3B34]/35 bg-[#ECEAE2] text-[#171816]'
                      : 'border-[#7C2D12]/35 bg-[#7C2D12]/8 text-[#7C2D12]'
                  }`}
                >
                  <p className="font-medium">
                    {availability.available
                      ? `Indicatively Open (${availability.nights} nights · Not Yet PMS-Locked)`
                      : 'Dates or Capacity Unavailable'}
                  </p>
                  <p className="mt-1 opacity-90">{availability.message}</p>
                </div>
              )}
            </section>

            {/* Step 02: Guest Details & Honest Request Submission */}
            <form
              onSubmit={handleReservationSubmit}
              className="border border-[#171816]/12 bg-[#F6F5F0] p-6 lg:p-8 space-y-6"
            >
              <div className="border-b border-[#171816]/10 pb-3">
                <p className="text-xs text-[#5C5E58]">02. Guest Details & Request</p>
                <h2 className="mt-1 font-serif text-2xl text-[#171816]">
                  Complete Stay Request
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#171816]">Primary Guest Name</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Sora Takahashi"
                    className="w-full border border-[#171816]/20 bg-white px-3.5 py-2.5 text-sm text-[#171816]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#171816]">Email Address</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="guest@example.com"
                    className="w-full border border-[#171816]/20 bg-white px-3.5 py-2.5 text-sm text-[#171816]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#171816]">Telephone</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+81 75 000 0000"
                    className="w-full border border-[#171816]/20 bg-white px-3.5 py-2.5 font-mono text-sm text-[#171816]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#171816]">Country / Residence</span>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Japan"
                    className="w-full border border-[#171816]/20 bg-white px-3.5 py-2.5 text-sm text-[#171816]"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171816]">
                  Dietary Requirements, Bedding & Arrival Notes
                </span>
                <textarea
                  rows={3}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Optional: allergies, arrival train time, or twin futon configuration..."
                  className="w-full border border-[#171816]/20 bg-white px-3.5 py-2.5 text-sm text-[#171816]"
                />
              </label>

              <div className="border border-[#171816]/12 bg-[#ECEAE2] p-4 space-y-3">
                <p className="text-xs font-medium text-[#171816]">
                  No Payment Collected Online
                </p>
                <p className="text-xs leading-relaxed text-[#5C5E58]">
                  Because no external payment gateway or live PMS is connected, we do not ask for card numbers here. Once our Concierge Desk confirms live inventory, we issue an official contract and secure settlement link.
                </p>
                <label className="flex items-start gap-3 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    required
                    checked={acknowledgedNonBinding}
                    onChange={(e) => setAcknowledgedNonBinding(e.target.checked)}
                    className="mt-0.5 accent-[#2B3B34]"
                  />
                  <span className="text-xs text-[#171816]">
                    I understand this submits a non-binding reservation request; actual availability, final tariffs, and payment confirmation require direct concierge verification.
                  </span>
                </label>
              </div>

              {submitError && (
                <p role="alert" className="border border-[#7C2D12]/30 bg-[#7C2D12]/8 p-3 text-xs text-[#7C2D12]">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting || !acknowledgedNonBinding}
                className="w-full bg-[#2B3B34] px-6 py-3.5 text-xs font-medium tracking-wide text-[#F6F5F0] hover:bg-[#1F2D27] disabled:opacity-50 transition-colors"
              >
                {submitting ? 'Logging Stay Request...' : 'Submit Non-Binding Stay Request'}
              </button>
            </form>
          </div>

          {/* Right 5 Columns: Live Stay Summary & Indicative Estimate */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 border border-[#171816]/12 bg-[#ECEAE2] p-6 lg:p-8 space-y-6">
              {selectedSuite && (
                <>
                  <EditorialImage
                    src={selectedSuite.image}
                    alt={selectedSuite.imageAlt}
                    aspectClassName="aspect-[16/10]"
                  />
                  <div className="space-y-1 border-b border-[#171816]/12 pb-4">
                    <p className="text-xs text-[#5C5E58]">
                      {selectedProperty.name} · {selectedSuite.category}
                    </p>
                    <h3 className="font-serif text-2xl text-[#171816]">{selectedSuite.name}</h3>
                    <p className="font-mono text-xs text-[#5C5E58] tabular-nums">
                      {selectedSuite.areaSqm} m² + {selectedSuite.terraceSqm} m² deck · Max {selectedSuite.maxGuests} guests
                    </p>
                  </div>
                </>
              )}

              {availability?.available && availability.pricingEstimate ? (
                <div className="space-y-3 text-xs">
                  <div className="flex items-baseline justify-between">
                    <span className="font-medium text-[#171816]">
                      Indicative Estimate ({availability.nights} nights)
                    </span>
                    <span className="text-[#5C5E58]">Subject to PMS</span>
                  </div>

                  <div className="space-y-2 border-y border-[#171816]/12 py-3 tabular-nums font-mono">
                    <div className="flex justify-between">
                      <span className="font-sans text-[#5C5E58]">
                        Suite Base ({formatJpy(availability.pricingEstimate.nightlyBaseJpy)} × {availability.nights})
                      </span>
                      <span>
                        {formatJpy(
                          availability.pricingEstimate.nightlyBaseJpy * availability.nights,
                        )}
                      </span>
                    </div>
                    {availability.pricingEstimate.seasonalAdjustmentJpy > 0 && (
                      <div className="flex justify-between">
                        <span className="font-sans text-[#5C5E58]">Peak Season Adjustment</span>
                        <span>{formatJpy(availability.pricingEstimate.seasonalAdjustmentJpy)}</span>
                      </div>
                    )}
                    {availability.pricingEstimate.enhancementsJpy > 0 && (
                      <div className="flex justify-between">
                        <span className="font-sans text-[#5C5E58]">Selected Rituals / Excursions</span>
                        <span>{formatJpy(availability.pricingEstimate.enhancementsJpy)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="font-sans text-[#5C5E58]">Service Charge (10%)</span>
                      <span>{formatJpy(availability.pricingEstimate.serviceChargeJpy)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-sans text-[#5C5E58]">Local Accommodation Tax</span>
                      <span>{formatJpy(availability.pricingEstimate.localTaxJpy)}</span>
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between pt-1">
                    <span className="text-sm font-medium text-[#171816]">Indicative Total</span>
                    <span className="font-mono text-lg font-medium text-[#171816] tabular-nums">
                      {formatJpy(availability.pricingEstimate.indicativeTotalJpy)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 text-xs text-[#5C5E58]">
                  <p className="font-medium text-[#171816]">
                    Guide Tariff: {selectedSuite ? formatJpy(selectedSuite.indicativeNightlyJpy) : ''} / night
                  </p>
                  <p className="leading-relaxed">
                    Click “Check Indicative Availability” to compute exact night count, seasonal rate adjustments, and tax estimates from our backend service.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
