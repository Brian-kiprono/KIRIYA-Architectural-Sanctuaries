import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router';

const PRIMARY_NAV = [
  { label: 'Destinations', to: '/destinations' },
  { label: 'Properties', to: '/properties' },
  { label: 'Accommodation', to: '/accommodation' },
  { label: 'Experiences', to: '/experiences' },
  { label: 'Journal', to: '/journal' },
];

const MOBILE_ALL_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Properties', to: '/properties' },
  { label: 'Accommodation', to: '/accommodation' },
  { label: 'Experiences', to: '/experiences' },
  { label: 'Dining', to: '/dining' },
  { label: 'Wellness', to: '/wellness' },
  { label: 'Journal', to: '/journal' },
  { label: 'Philosophy & About', to: '/about' },
  { label: 'Contact & Enquiries', to: '/contact' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (target: string) => {
    if (target === '/') return pathname === '/';
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#171816]">
      <header className="sticky top-0 z-40 h-16 border-b border-[#171816]/10 bg-[#F6F5F0]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-12">
          <Link
            to="/"
            className="font-serif text-xl font-medium tracking-[0.22em] text-[#171816] whitespace-nowrap shrink-0 transition-opacity hover:opacity-75"
          >
            KIRIYA
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-normal text-[#5C5E58]"
          >
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  ariaCurrent={active ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#171816] ${
                    active ? 'text-[#171816] font-medium' : ''
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[#2B3B34]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/reservations"
              className="hidden md:inline-flex items-center justify-center px-5 py-2 text-xs font-medium tracking-wide text-[#F6F5F0] bg-[#2B3B34] hover:bg-[#1F2D27] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Reserve
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden items-center justify-center h-11 w-11 text-[#171816] hover:bg-[#EAE8E1] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site directory"
          className="fixed inset-x-0 top-16 bottom-0 z-30 bg-[#F6F5F0] border-t border-[#171816]/10 overflow-y-auto px-6 py-8 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {MOBILE_ALL_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 border-b border-[#171816]/8 font-serif text-2xl transition-colors ${
                    active ? 'text-[#2B3B34] font-medium' : 'text-[#171816]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-8">
            <Link
              to="/reservations"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center py-3.5 px-6 text-sm font-medium text-[#F6F5F0] bg-[#2B3B34] hover:bg-[#1F2D27] transition-colors"
            >
              Plan Your Stay
            </Link>
          </div>
        </div>
      )}

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#171816]/12 bg-[#ECEAE2] text-[#171816]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-4 space-y-4">
              <Link
                to="/"
                className="inline-block font-serif text-2xl font-medium tracking-[0.22em] text-[#171816]"
              >
                KIRIYA
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-[#5C5E58]">
                A quiet collection of architectural sanctuaries across Kyoto, Naoshima, Hakone, and Yakushima—shaped by timber, stone, mineral water, and seasonal stillness.
              </p>
              <p className="font-mono text-xs text-[#5C5E58] tabular-nums">
                Kyoto Concierge Desk · Daily 08:00 – 20:00 JST
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h2 className="font-sans text-xs font-medium tracking-[0.12em] text-[#5C5E58]">
                Sanctuaries
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/destinations" className="hover:text-[#2B3B34] transition-colors">
                    Destinations
                  </Link>
                </li>
                <li>
                  <Link to="/properties" className="hover:text-[#2B3B34] transition-colors">
                    Properties
                  </Link>
                </li>
                <li>
                  <Link to="/accommodation" className="hover:text-[#2B3B34] transition-colors">
                    Accommodation
                  </Link>
                </li>
                <li>
                  <Link to="/reservations" className="hover:text-[#2B3B34] transition-colors">
                    Reservations
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="font-sans text-xs font-medium tracking-[0.12em] text-[#5C5E58]">
                Hospitality & Ritual
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/dining" className="hover:text-[#2B3B34] transition-colors">
                    Dining & Cellar
                  </Link>
                </li>
                <li>
                  <Link to="/wellness" className="hover:text-[#2B3B34] transition-colors">
                    Thermal Wellness
                  </Link>
                </li>
                <li>
                  <Link to="/experiences" className="hover:text-[#2B3B34] transition-colors">
                    Guided Experiences
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="font-sans text-xs font-medium tracking-[0.12em] text-[#5C5E58]">
                Monograph & Desk
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/journal" className="hover:text-[#2B3B34] transition-colors">
                    Kiriya Journal
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#2B3B34] transition-colors">
                    Philosophy & Materials
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#2B3B34] transition-colors">
                    Contact & Private Enquiries
                  </Link>
                </li>
                <li>
                  <Link to="/reservations" className="hover:text-[#2B3B34] transition-colors">
                    Lookup Stay Request
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-[#171816]/10 pt-8 text-xs text-[#5C5E58] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Kiriya Sanctuaries Hospitality. All rights reserved.</p>
            <p>
              Takagamine, Kita-ku, Kyoto 603-8458 · concierge@kiriya-sanctuaries.example
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
