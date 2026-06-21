import { DatabaseSync, type StatementResultingChanges } from "node:sqlite";
import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { LEAD_STATUSES, type LeadStatus } from "./lead-status";

export { LEAD_STATUSES, type LeadStatus };

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  country: string | null;
  service: string | null;
  message: string | null;
  source: string | null;
  locale: string | null;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  notes: string | null;
  locale: string | null;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
}

type LeadRow = {
  id: string;
  name: string;
  phone: string;
  email: string;
  country: string | null;
  service: string | null;
  message: string | null;
  source: string | null;
  locale: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

type BookingRow = {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  notes: string | null;
  locale: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "app.db");

const globalForDb = globalThis as unknown as { __midwestDb?: DatabaseSync };

function createConnection(): DatabaseSync {
  mkdirSync(DB_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec(`
    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      country TEXT,
      service TEXT,
      message TEXT,
      source TEXT,
      locale TEXT,
      status TEXT NOT NULL DEFAULT 'NEW',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      service TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      notes TEXT,
      locale TEXT,
      status TEXT NOT NULL DEFAULT 'NEW',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);
  return db;
}

function getDb(): DatabaseSync {
  if (!globalForDb.__midwestDb) {
    globalForDb.__midwestDb = createConnection();
  }
  return globalForDb.__midwestDb;
}

function rowToLead(row: LeadRow): Lead {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email,
    country: row.country,
    service: row.service,
    message: row.message,
    source: row.source,
    locale: row.locale,
    status: row.status as LeadStatus,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function rowToBooking(row: BookingRow): Booking {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email,
    service: row.service,
    date: row.date,
    time: row.time,
    notes: row.notes,
    locale: row.locale,
    status: row.status as LeadStatus,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export interface CreateLeadInput {
  name: string;
  phone: string;
  email: string;
  country?: string | null;
  service?: string | null;
  message?: string | null;
  source?: string | null;
  locale?: string | null;
}

export function createLead(input: CreateLeadInput): Lead {
  const db = getDb();
  const id = randomUUID();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO leads (id, name, phone, email, country, service, message, source, locale, status, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'NEW', ?, ?)`,
  ).run(
    id,
    input.name,
    input.phone,
    input.email,
    input.country ?? null,
    input.service ?? null,
    input.message ?? null,
    input.source ?? null,
    input.locale ?? null,
    now,
    now,
  );
  return getLeadById(id) as Lead;
}

export function getLeadById(id: string): Lead | null {
  const db = getDb();
  const row = db.prepare(`SELECT * FROM leads WHERE id = ?`).get(id) as
    | LeadRow
    | undefined;
  return row ? rowToLead(row) : null;
}

export function listLeads(): Lead[] {
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM leads ORDER BY created_at DESC`)
    .all() as LeadRow[];
  return rows.map(rowToLead);
}

export function updateLeadStatus(id: string, status: LeadStatus): Lead | null {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(`UPDATE leads SET status = ?, updated_at = ? WHERE id = ?`).run(
    status,
    now,
    id,
  );
  return getLeadById(id);
}

export interface CreateBookingInput {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  notes?: string | null;
  locale?: string | null;
}

export function createBooking(input: CreateBookingInput): Booking {
  const db = getDb();
  const id = randomUUID();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO bookings (id, name, phone, email, service, date, time, notes, locale, status, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'NEW', ?, ?)`,
  ).run(
    id,
    input.name,
    input.phone,
    input.email,
    input.service,
    input.date,
    input.time,
    input.notes ?? null,
    input.locale ?? null,
    now,
    now,
  );
  return getBookingById(id) as Booking;
}

export function getBookingById(id: string): Booking | null {
  const db = getDb();
  const row = db.prepare(`SELECT * FROM bookings WHERE id = ?`).get(id) as
    | BookingRow
    | undefined;
  return row ? rowToBooking(row) : null;
}

export function listBookings(): Booking[] {
  const db = getDb();
  const rows = db
    .prepare(`SELECT * FROM bookings ORDER BY created_at DESC`)
    .all() as BookingRow[];
  return rows.map(rowToBooking);
}

export function updateBookingStatus(
  id: string,
  status: LeadStatus,
): Booking | null {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(`UPDATE bookings SET status = ?, updated_at = ? WHERE id = ?`).run(
    status,
    now,
    id,
  );
  return getBookingById(id);
}

export interface DashboardStats {
  totalLeads: number;
  totalBookings: number;
  newThisWeek: number;
  registered: number;
}

export function getDashboardStats(): DashboardStats {
  const db = getDb();
  const totalLeads = (
    db.prepare(`SELECT COUNT(*) as count FROM leads`).get() as { count: number }
  ).count;
  const totalBookings = (
    db.prepare(`SELECT COUNT(*) as count FROM bookings`).get() as {
      count: number;
    }
  ).count;
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const newThisWeek = (
    db
      .prepare(`SELECT COUNT(*) as count FROM leads WHERE created_at >= ?`)
      .get(weekAgo) as { count: number }
  ).count;
  const registered = (
    db
      .prepare(`SELECT COUNT(*) as count FROM leads WHERE status = 'REGISTERED'`)
      .get() as { count: number }
  ).count;
  return { totalLeads, totalBookings, newThisWeek, registered };
}

export type { StatementResultingChanges };
