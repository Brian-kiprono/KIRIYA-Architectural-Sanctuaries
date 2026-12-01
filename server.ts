import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import {
  ACCOMMODATIONS,
  EXPERIENCES,
  PROPERTIES,
  WELLNESS_TREATMENTS,
} from './src/data/hospitality.ts';

interface ReservationRecord {
  reference: string;
  status: 'pending_concierge_verification' | 'withdrawn_by_guest';
  createdAt: string;
  propertyId: string;
  propertyName: string;
  accommodationId: string;
  accommodationName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  enhancementIds: string[];
  guest: {
    fullName: string;
    email: string;
    phone: string;
    country: string;
    specialRequests: string;
  };
  pricingEstimate: {
    currency: 'JPY';
    nightlyBaseJpy: number;
    seasonalAdjustmentJpy: number;
    enhancementsJpy: number;
    serviceChargeJpy: number;
    localTaxJpy: number;
    indicativeTotalJpy: number;
    indicativeOnly: true;
  };
  pmsVerified: false;
  paymentCaptured: false;
}

interface InquiryRecord {
  reference: string;
  createdAt: string;
  name: string;
  email: string;
  topic: string;
  propertyId: string;
  message: string;
}

interface StoreData {
  reservations: ReservationRecord[];
  inquiries: InquiryRecord[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'concierge-store.json');

const MAINTENANCE_WINDOWS: Array<{
  accommodationId: string;
  start: string;
  end: string;
  reason: string;
}> = [
  {
    accommodationId: 'acc-kyoto-water-residence',
    start: '2026-12-20',
    end: '2026-12-24',
    reason: 'Seasonal winter garden & basalt pool maintenance',
  },
  {
    accommodationId: 'acc-hakone-ridge-villa',
    start: '2026-12-29',
    end: '2027-01-02',
    reason: 'Privately held over New Year period',
  },
];

function ensureStore(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: StoreData = { reservations: [], inquiries: [] };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      reservations: Array.isArray(parsed.reservations) ? parsed.reservations : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
  } catch {
    return { reservations: [], inquiries: [] };
  }
}

function saveStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function parseIsoDate(value: unknown): Date | null {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null;
  }
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

function rangesOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return aStart < bEnd && bStart < aEnd;
}

function computePricing(
  nightlyBase: number,
  checkIn: string,
  nights: number,
  guests: number,
  enhancementIds: string[],
) {
  const month = Number(checkIn.slice(5, 7));
  const isPeakSeason = month === 4 || month === 10 || month === 11 || month === 12;
  const roomSubtotal = nightlyBase * nights;
  const seasonalAdjustmentJpy = isPeakSeason ? Math.round(roomSubtotal * 0.12) : 0;

  let enhancementsJpy = 0;
  for (const eid of enhancementIds) {
    const exp = EXPERIENCES.find((e) => e.id === eid);
    if (exp) enhancementsJpy += exp.indicativeFeeJpy;
    const well = WELLNESS_TREATMENTS.find((w) => w.id === eid);
    if (well) enhancementsJpy += well.indicativeFeeJpy;
  }

  const serviceChargeJpy = Math.round((roomSubtotal + seasonalAdjustmentJpy) * 0.1);
  const localTaxJpy = guests * nights * 1000;
  const indicativeTotalJpy =
    roomSubtotal + seasonalAdjustmentJpy + enhancementsJpy + serviceChargeJpy + localTaxJpy;

  return {
    currency: 'JPY' as const,
    nightlyBaseJpy: nightlyBase,
    seasonalAdjustmentJpy,
    enhancementsJpy,
    serviceChargeJpy,
    localTaxJpy,
    indicativeTotalJpy,
    indicativeOnly: true as const,
  };
}

function isValidEmail(email: unknown): email is string {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function makeReference(prefix: string): string {
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-KRY-${token}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/booking-status', (_req, res) => {
    res.json({
      mode: 'concierge_request_hold',
      pmsConnected: false,
      paymentGatewayConnected: false,
      currency: 'JPY',
      disclosure:
        'Live Property Management System (PMS) inventory and payment settlement are not connected in this preview. Submitted stays are recorded by the Kiriya Concierge Desk API as non-binding reservation requests with indicative seasonal tariffs; no card is charged online.',
    });
  });

  app.post('/api/availability', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const propertyId = sanitizeText(body.propertyId, 64);
    const accommodationId = sanitizeText(body.accommodationId, 64);
    const checkIn = sanitizeText(body.checkIn, 16);
    const checkOut = sanitizeText(body.checkOut, 16);
    const guests = Number(body.guests);
    const enhancementIds = Array.isArray(body.enhancementIds)
      ? body.enhancementIds.filter((x): x is string => typeof x === 'string').slice(0, 10)
      : [];

    const property = PROPERTIES.find((p) => p.id === propertyId);
    const suite = ACCOMMODATIONS.find(
      (a) => a.id === accommodationId && a.propertyId === propertyId,
    );

    if (!property || !suite) {
      res.status(400).json({ error: 'Please select a valid sanctuary and suite.' });
      return;
    }

    const startDate = parseIsoDate(checkIn);
    const endDate = parseIsoDate(checkOut);
    if (!startDate || !endDate) {
      res.status(400).json({ error: 'Please enter valid check-in and check-out dates.' });
      return;
    }

    const nights = Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    if (nights < 1 || nights > 30) {
      res.status(400).json({ error: 'Stays must be between 1 and 30 nights.' });
      return;
    }

    if (!Number.isInteger(guests) || guests < 1) {
      res.status(400).json({ error: 'Guest count must be at least 1.' });
      return;
    }

    if (guests > suite.maxGuests) {
      res.json({
        status: 'capacity_exceeded',
        available: false,
        pmsVerified: false,
        nights,
        message: `${suite.name} accommodates up to ${suite.maxGuests} guests. Please select a Residence or adjust guest count.`,
      });
      return;
    }

    const maintenanceConflict = MAINTENANCE_WINDOWS.find(
      (w) => w.accommodationId === suite.id && rangesOverlap(checkIn, checkOut, w.start, w.end),
    );
    if (maintenanceConflict) {
      res.json({
        status: 'unavailable_dates',
        available: false,
        pmsVerified: false,
        nights,
        message: `These dates are currently closed (${maintenanceConflict.reason}: ${maintenanceConflict.start} to ${maintenanceConflict.end}).`,
      });
      return;
    }

    const store = ensureStore();
    const requestConflict = store.reservations.find(
      (r) =>
        r.status === 'pending_concierge_verification' &&
        r.accommodationId === suite.id &&
        rangesOverlap(checkIn, checkOut, r.checkIn, r.checkOut),
    );
    if (requestConflict) {
      res.json({
        status: 'unavailable_dates',
        available: false,
        pmsVerified: false,
        nights,
        message: `Another reservation request currently holds ${suite.name} across overlapping dates (${requestConflict.checkIn} to ${requestConflict.checkOut}).`,
      });
      return;
    }

    const pricingEstimate = computePricing(
      suite.indicativeNightlyJpy,
      checkIn,
      nights,
      guests,
      enhancementIds,
    );

    res.json({
      status: 'indicative_open',
      available: true,
      pmsVerified: false,
      nights,
      propertyName: property.name,
      accommodationName: suite.name,
      pricingEstimate,
      message:
        'Dates appear open in our local calendar. Final room allocation and rate confirmation are issued by our Kyoto Concierge Desk once verified against live property inventory.',
    });
  });

  app.post('/api/reservations', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const propertyId = sanitizeText(body.propertyId, 64);
    const accommodationId = sanitizeText(body.accommodationId, 64);
    const checkIn = sanitizeText(body.checkIn, 16);
    const checkOut = sanitizeText(body.checkOut, 16);
    const guests = Number(body.guests);
    const acknowledgedNonBinding = body.acknowledgedNonBinding === true;
    const enhancementIds = Array.isArray(body.enhancementIds)
      ? body.enhancementIds.filter((x): x is string => typeof x === 'string').slice(0, 10)
      : [];

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const phone = sanitizeText(body.phone, 40);
    const country = sanitizeText(body.country, 80);
    const specialRequests = sanitizeText(body.specialRequests, 1000);

    if (!acknowledgedNonBinding) {
      res.status(400).json({
        error: 'Please confirm that you understand this is a non-binding reservation request.',
      });
      return;
    }

    if (!fullName || !isValidEmail(email) || !phone) {
      res.status(400).json({
        error: 'Full name, valid email address, and telephone number are required.',
      });
      return;
    }

    const property = PROPERTIES.find((p) => p.id === propertyId);
    const suite = ACCOMMODATIONS.find(
      (a) => a.id === accommodationId && a.propertyId === propertyId,
    );
    if (!property || !suite) {
      res.status(400).json({ error: 'Selected sanctuary or suite could not be found.' });
      return;
    }

    const startDate = parseIsoDate(checkIn);
    const endDate = parseIsoDate(checkOut);
    if (!startDate || !endDate) {
      res.status(400).json({ error: 'Invalid check-in or check-out date.' });
      return;
    }
    const nights = Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    if (nights < 1 || nights > 30) {
      res.status(400).json({ error: 'Stay duration must be between 1 and 30 nights.' });
      return;
    }
    if (!Number.isInteger(guests) || guests < 1 || guests > suite.maxGuests) {
      res.status(400).json({
        error: `Guest count must be between 1 and ${suite.maxGuests} for ${suite.name}.`,
      });
      return;
    }

    const maintenanceConflict = MAINTENANCE_WINDOWS.find(
      (w) => w.accommodationId === suite.id && rangesOverlap(checkIn, checkOut, w.start, w.end),
    );
    if (maintenanceConflict) {
      res.status(409).json({
        error: `Selected dates overlap a scheduled closure (${maintenanceConflict.start} to ${maintenanceConflict.end}).`,
      });
      return;
    }

    const store = ensureStore();
    const requestConflict = store.reservations.find(
      (r) =>
        r.status === 'pending_concierge_verification' &&
        r.accommodationId === suite.id &&
        rangesOverlap(checkIn, checkOut, r.checkIn, r.checkOut),
    );
    if (requestConflict) {
      res.status(409).json({
        error: 'Those dates are already held by another pending reservation request.',
      });
      return;
    }

    const pricingEstimate = computePricing(
      suite.indicativeNightlyJpy,
      checkIn,
      nights,
      guests,
      enhancementIds,
    );

    const record: ReservationRecord = {
      reference: makeReference('REQ'),
      status: 'pending_concierge_verification',
      createdAt: new Date().toISOString(),
      propertyId: property.id,
      propertyName: property.name,
      accommodationId: suite.id,
      accommodationName: suite.name,
      checkIn,
      checkOut,
      nights,
      guests,
      enhancementIds,
      guest: {
        fullName,
        email,
        phone,
        country: country || 'Unspecified',
        specialRequests,
      },
      pricingEstimate,
      pmsVerified: false,
      paymentCaptured: false,
    };

    store.reservations.push(record);
    saveStore(store);

    res.status(201).json({
      reservation: record,
      notice:
        'Your reservation request has been logged with our Concierge Desk. No payment has been taken. Final confirmation awaits live property verification.',
    });
  });

  app.get('/api/reservations/:reference', (req, res) => {
    const reference = sanitizeText(req.params.reference, 32).toUpperCase();
    const email = sanitizeText(req.query.email, 160).toLowerCase();

    if (!reference || !isValidEmail(email)) {
      res.status(400).json({
        error: 'Both request reference code and matching guest email are required.',
      });
      return;
    }

    const store = ensureStore();
    const found = store.reservations.find(
      (r) => r.reference === reference && r.guest.email === email,
    );

    if (!found) {
      res.status(404).json({
        error: 'No reservation request matched that reference code and email address.',
      });
      return;
    }

    res.json({ reservation: found });
  });

  app.delete('/api/reservations/:reference', (req, res) => {
    const reference = sanitizeText(req.params.reference, 32).toUpperCase();
    const email = sanitizeText(req.query.email, 160).toLowerCase();

    if (!reference || !isValidEmail(email)) {
      res.status(400).json({
        error: 'Both request reference code and matching guest email are required to withdraw.',
      });
      return;
    }

    const store = ensureStore();
    const idx = store.reservations.findIndex(
      (r) => r.reference === reference && r.guest.email === email,
    );
    if (idx === -1) {
      res.status(404).json({
        error: 'No matching reservation request was found.',
      });
      return;
    }

    store.reservations[idx].status = 'withdrawn_by_guest';
    saveStore(store);
    res.json({ reservation: store.reservations[idx] });
  });

  app.post('/api/inquiries', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const topic = sanitizeText(body.topic, 80) || 'General Concierge';
    const propertyId = sanitizeText(body.propertyId, 64) || 'all';
    const message = sanitizeText(body.message, 2000);

    if (!name || !isValidEmail(email) || message.length < 10) {
      res.status(400).json({
        error: 'Please provide your name, a valid email address, and a brief enquiry message.',
      });
      return;
    }

    const store = ensureStore();
    const inquiry: InquiryRecord = {
      reference: makeReference('INQ'),
      createdAt: new Date().toISOString(),
      name,
      email,
      topic,
      propertyId,
      message,
    };

    store.inquiries.push(inquiry);
    saveStore(store);

    res.status(201).json({
      reference: inquiry.reference,
      createdAt: inquiry.createdAt,
      message: 'Your enquiry has been received by the Kiriya Concierge Desk.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`KIRIYA server listening on http://localhost:${port}`);
  });
}

startServer();
