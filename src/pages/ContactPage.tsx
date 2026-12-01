import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { PROPERTIES } from '../data/hospitality';
import { Link } from '../lib/router';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Private Stay & Itinerary');
  const [propertyId, setPropertyId] = useState('all');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    reference: string;
    createdAt: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, propertyId, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit your enquiry. Please check your details.');
      } else {
        setReceipt(data);
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setError('Network error reaching the Concierge Desk API. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
      <header className="max-w-3xl space-y-4 border-b border-[#171816]/12 pb-12">
        <p className="text-xs tracking-[0.14em] text-[#5C5E58]">Contact & Enquiries</p>
        <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-tight text-[#171816]">
          Speak directly with our Kyoto Concierge Desk.
        </h1>
        <p className="text-base leading-relaxed text-[#5C5E58]">
          Whether arranging private rail transfers, multi-sanctuary itineraries, dietary accommodations, or press photography access, every message is answered personally by our host team.
        </p>
      </header>

      <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12">
        {/* Enquiry Form */}
        <div className="lg:col-span-7">
          {receipt ? (
            <div className="border border-[#2B3B34]/30 bg-[#ECEAE2] p-8 space-y-5">
              <div className="flex items-center gap-3 text-[#2B3B34]">
                <Check className="h-5 w-5" />
                <span className="text-xs font-medium tracking-[0.1em]">Enquiry Recorded</span>
              </div>
              <h2 className="font-serif text-3xl text-[#171816]">
                Thank you. Your message has been logged.
              </h2>
              <p className="text-sm leading-relaxed text-[#5C5E58]">{receipt.message}</p>
              <div className="border-t border-[#171816]/12 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div>
                  <span className="text-[#5C5E58]">Enquiry Reference</span>
                  <p className="mt-1 font-mono text-base text-[#171816]">{receipt.reference}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="border border-[#171816]/25 px-4 py-2 text-xs font-medium text-[#171816] hover:bg-[#F6F5F0]"
                >
                  Send Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border border-[#171816]/12 bg-[#F6F5F0] p-6 lg:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#171816]">Full Name</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Kenji Watanabe"
                    className="w-full border border-[#171816]/20 bg-white px-4 py-3 text-sm text-[#171816] focus:border-[#2B3B34] focus:outline-none"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#171816]">Email Address</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="guest@example.com"
                    className="w-full border border-[#171816]/20 bg-white px-4 py-3 text-sm text-[#171816] focus:border-[#2B3B34] focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#171816]">Enquiry Subject</span>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full border border-[#171816]/20 bg-white px-4 py-3 text-sm text-[#171816] focus:border-[#2B3B34] focus:outline-none"
                  >
                    <option value="Private Stay & Itinerary">Private Stay & Itinerary</option>
                    <option value="Dining & Dietary Notes">Dining & Dietary Notes</option>
                    <option value="Private Transfer & Helicopter">Private Transfer & Boat Launch</option>
                    <option value="Press & Architectural Archive">Press & Architectural Archive</option>
                  </select>
                </label>

                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#171816]">Sanctuary of Interest</span>
                  <select
                    value={propertyId}
                    onChange={(e) => setPropertyId(e.target.value)}
                    className="w-full border border-[#171816]/20 bg-white px-4 py-3 text-sm text-[#171816] focus:border-[#2B3B34] focus:outline-none"
                  >
                    <option value="all">Across All Sanctuaries</option>
                    {PROPERTIES.map((prop) => (
                      <option key={prop.id} value={prop.id}>
                        {prop.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-2">
                <span className="text-xs font-medium text-[#171816]">Message</span>
                <textarea
                  required
                  minLength={10}
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred travel window, dietary notes, or questions for our architectural and culinary teams..."
                  className="w-full border border-[#171816]/20 bg-white px-4 py-3 text-sm text-[#171816] focus:border-[#2B3B34] focus:outline-none"
                />
              </label>

              {error && (
                <p role="alert" className="border border-[#7C2D12]/30 bg-[#7C2D12]/8 px-4 py-3 text-xs text-[#7C2D12]">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#5C5E58]">
                  Central desk responds within 24 hours · 08:00 – 20:00 JST
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#2B3B34] px-6 py-3 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27] disabled:opacity-50 transition-colors"
                >
                  {submitting ? 'Sending...' : 'Send Enquiry'}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Sanctuary Desks */}
        <aside className="lg:col-span-5 space-y-8">
          <div className="border border-[#171816]/12 bg-[#ECEAE2] p-6 lg:p-8 space-y-6">
            <h2 className="font-serif text-2xl text-[#171816]">Direct Sanctuary Desks</h2>
            <div className="divide-y divide-[#171816]/10">
              {PROPERTIES.map((prop) => (
                <div key={prop.id} className="py-4 space-y-1">
                  <div className="flex items-baseline justify-between">
                    <Link
                      to={`/properties/${prop.slug}`}
                      className="font-serif text-xl text-[#171816] hover:text-[#2B3B34]"
                    >
                      {prop.name}
                    </Link>
                    <span className="text-xs text-[#5C5E58]">{prop.japaneseName}</span>
                  </div>
                  <p className="text-xs text-[#5C5E58]">{prop.locationLine}</p>
                  <p className="font-mono text-xs text-[#171816] tabular-nums">
                    Check-in {prop.checkInTime} · Check-out {prop.checkOutTime}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#171816]/12 p-6 space-y-3">
            <h3 className="font-serif text-xl text-[#171816]">Looking to Check Dates?</h3>
            <p className="text-xs leading-relaxed text-[#5C5E58]">
              Use our interactive Reservations desk to verify local calendar openness, preview seasonal indicative tariffs, or inspect an existing stay request.
            </p>
            <Link
              to="/reservations"
              className="inline-block pt-1 text-xs font-medium text-[#2B3B34] hover:underline"
            >
              Go to Reservations →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
