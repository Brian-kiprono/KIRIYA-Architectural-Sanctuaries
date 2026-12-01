/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Layout } from './components/Layout';
import { Link, RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { AccommodationPage } from './pages/AccommodationPage';
import { ContactPage } from './pages/ContactPage';
import { DestinationDetailPage, DestinationsPage } from './pages/DestinationsPages';
import { DiningPage } from './pages/DiningPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { HomePage } from './pages/HomePage';
import { ArticleDetailPage, JournalPage } from './pages/JournalPages';
import { PropertiesPage, PropertyDetailPage } from './pages/PropertiesPages';
import { ReservationsPage } from './pages/ReservationsPage';
import { WellnessPage } from './pages/WellnessPage';

function RouteView() {
  const { pathname } = useRouter();
  const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'KIRIYA — Architectural Sanctuaries',
      '/destinations': 'Destinations · KIRIYA',
      '/properties': 'Properties · KIRIYA',
      '/accommodation': 'Accommodation · KIRIYA',
      '/experiences': 'Experiences · KIRIYA',
      '/dining': 'Dining & Cellar · KIRIYA',
      '/wellness': 'Thermal Wellness · KIRIYA',
      '/journal': 'Journal · KIRIYA',
      '/about': 'Philosophy & Materials · KIRIYA',
      '/contact': 'Contact & Enquiries · KIRIYA',
      '/reservations': 'Reservations · KIRIYA',
    };
    if (titles[cleanPath]) {
      document.title = titles[cleanPath];
    } else if (cleanPath.startsWith('/destinations/')) {
      document.title = 'Destination Dossier · KIRIYA';
    } else if (cleanPath.startsWith('/properties/')) {
      document.title = 'Sanctuary Presentation · KIRIYA';
    } else if (cleanPath.startsWith('/journal/')) {
      document.title = 'Journal Essay · KIRIYA';
    }
  }, [cleanPath]);

  if (cleanPath === '/') return <HomePage />;
  if (cleanPath === '/destinations') return <DestinationsPage />;
  if (cleanPath.startsWith('/destinations/')) {
    return <DestinationDetailPage slug={cleanPath.replace('/destinations/', '')} />;
  }
  if (cleanPath === '/properties') return <PropertiesPage />;
  if (cleanPath.startsWith('/properties/')) {
    return <PropertyDetailPage slug={cleanPath.replace('/properties/', '')} />;
  }
  if (cleanPath === '/accommodation') return <AccommodationPage />;
  if (cleanPath === '/experiences') return <ExperiencesPage />;
  if (cleanPath === '/dining') return <DiningPage />;
  if (cleanPath === '/wellness') return <WellnessPage />;
  if (cleanPath === '/journal') return <JournalPage />;
  if (cleanPath.startsWith('/journal/')) {
    return <ArticleDetailPage slug={cleanPath.replace('/journal/', '')} />;
  }
  if (cleanPath === '/about') return <AboutPage />;
  if (cleanPath === '/contact') return <ContactPage />;
  if (cleanPath === '/reservations') return <ReservationsPage />;

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12 text-center space-y-6">
      <p className="font-mono text-xs text-[#5C5E58]">404 · Page Not Found</p>
      <h1 className="font-serif text-4xl text-[#171816]">
        This path does not correspond to a sanctuary archive.
      </h1>
      <div>
        <Link
          to="/"
          className="inline-block bg-[#2B3B34] px-6 py-3 text-xs font-medium text-[#F6F5F0] hover:bg-[#1F2D27]"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Layout>
        <RouteView />
      </Layout>
    </RouterProvider>
  );
}
