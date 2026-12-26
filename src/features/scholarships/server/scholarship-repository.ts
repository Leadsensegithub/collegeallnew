import "server-only";

import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

import { getServerEnv } from "@/config/env";

import {
  formatIndianE164Phone,
  type ParsedScholarshipApplicantInput,
  type ScholarshipAdminUpdateInput,
  type ScholarshipApplicationRecord,
  type ScholarshipApplicationStatus,
  type ScholarshipProgrammeContext,
  type WorkExperienceOption,
} from "../schemas";

const DEFAULT_DB_DIR = path.join(process.cwd(), ".data");
const DEFAULT_DB_FILE = path.join(DEFAULT_DB_DIR, "collegeall-scholarships.sqlite");
const DUPLICATE_WINDOW_MS = 24 * 60 * 60 * 1000;

interface RawScholarshipRow {
  id: string;
  reference_id: string;
  enquiry_type?: string | null;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  ug_percentage: number;
  year_of_passing: number;
  work_experience: string;
  university_id: string;
  university_name: string;
  programme_id: string;
  programme_name: string;
  programme_fee: string;
  programme_url: string;
  application_status: string;
  counsellor_notes: string | null;
  follow_up_at: string | null;
  submitted_at: string;
  updated_at: string;
}

export class DuplicateScholarshipApplicationError extends Error {
  readonly referenceId: string;

  constructor(referenceId: string) {
    super(
      `A scholarship application for this programme was already submitted (Reference: ${referenceId}).`,
    );
    this.name = "DuplicateScholarshipApplicationError";
    this.referenceId = referenceId;
  }
}

export interface ScholarshipRepositoryOptions {
  readonly databasePath?: string | undefined;
}

export interface ListScholarshipApplicationsParams {
  readonly status?: ScholarshipApplicationStatus | undefined;
  readonly universityId?: string | undefined;
  readonly search?: string | undefined;
  readonly limit?: number | undefined;
  readonly offset?: number | undefined;
}

export interface ListScholarshipApplicationsResult {
  readonly items: readonly ScholarshipApplicationRecord[];
  readonly total: number;
}

function mapRowToRecord(row: RawScholarshipRow): ScholarshipApplicationRecord {
  return {
    id: row.id,
    referenceId: row.reference_id,
    enquiryType: "scholarship_enquiry",
    firstName: row.first_name,
    lastName: row.last_name,
    phone: row.phone,
    email: row.email,
    ugPercentage: row.ug_percentage,
    yearOfPassing: row.year_of_passing,
    workExperience: row.work_experience as WorkExperienceOption,
    universityId: row.university_id,
    universityName: row.university_name,
    programmeId: row.programme_id,
    programmeName: row.programme_name,
    programmeFee: row.programme_fee,
    programmeUrl: row.programme_url,
    applicationStatus: row.application_status as ScholarshipApplicationStatus,
    counsellorNotes: row.counsellor_notes,
    followUpAt: row.follow_up_at,
    submittedAt: row.submitted_at,
    updatedAt: row.updated_at,
  };
}

function initializeSchema(db: DatabaseSync): void {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;

    CREATE TABLE IF NOT EXISTS scholarship_applications (
      id TEXT PRIMARY KEY,
      reference_id TEXT NOT NULL UNIQUE,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      ug_percentage REAL NOT NULL,
      year_of_passing INTEGER NOT NULL,
      work_experience TEXT NOT NULL,
      university_id TEXT NOT NULL,
      university_name TEXT NOT NULL,
      programme_id TEXT NOT NULL,
      programme_name TEXT NOT NULL,
      programme_fee TEXT NOT NULL,
      programme_url TEXT NOT NULL,
      enquiry_type TEXT NOT NULL DEFAULT 'scholarship_enquiry',
      application_status TEXT NOT NULL DEFAULT 'Pending',
      counsellor_notes TEXT,
      follow_up_at TEXT,
      submitted_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_scholarship_uni_prog
      ON scholarship_applications (university_id, programme_id);

    CREATE INDEX IF NOT EXISTS idx_scholarship_status_submitted
      ON scholarship_applications (application_status, submitted_at DESC);

    CREATE INDEX IF NOT EXISTS idx_scholarship_dedupe_phone_prog
      ON scholarship_applications (phone, programme_id, submitted_at);

    CREATE INDEX IF NOT EXISTS idx_scholarship_dedupe_email_prog
      ON scholarship_applications (email, programme_id, submitted_at);
  `);

  const columns = db.prepare("PRAGMA table_info(scholarship_applications)").all() as unknown as {
    name: string;
  }[];
  if (!columns.some((col) => col.name === "enquiry_type")) {
    db.exec(
      "ALTER TABLE scholarship_applications ADD COLUMN enquiry_type TEXT NOT NULL DEFAULT 'scholarship_enquiry'",
    );
  }
}

function generateReferenceId(): string {
  const token = randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
  return `CA-SCH-${token}`;
}

export function createScholarshipRepository(options: ScholarshipRepositoryOptions = {}) {
  const configuredPath =
    options.databasePath ?? getServerEnv().SCHOLARSHIP_DB_PATH ?? DEFAULT_DB_FILE;
  if (configuredPath !== ":memory:") {
    mkdirSync(path.dirname(configuredPath), { recursive: true });
  }
  const db = new DatabaseSync(configuredPath);
  initializeSchema(db);

  function findRecentDuplicate(
    normalizedPhone: string,
    email: string,
    programmeId: string,
    cutoffIso: string,
  ): { reference_id: string } | undefined {
    const stmt = db.prepare(`
      SELECT reference_id
      FROM scholarship_applications
      WHERE programme_id = ?
        AND (phone = ? OR LOWER(email) = LOWER(?))
        AND submitted_at >= ?
      ORDER BY submitted_at DESC
      LIMIT 1
    `);
    return stmt.get(programmeId, normalizedPhone, email, cutoffIso) as
      { reference_id: string } | undefined;
  }

  function assertNotDuplicate(
    applicant: ParsedScholarshipApplicantInput,
    verifiedProgramme: ScholarshipProgrammeContext,
    submittedAt = new Date().toISOString(),
  ): void {
    const e164Phone = formatIndianE164Phone(applicant.phone);
    const cutoffIso = new Date(new Date(submittedAt).getTime() - DUPLICATE_WINDOW_MS).toISOString();

    const duplicate = findRecentDuplicate(
      e164Phone,
      applicant.email,
      verifiedProgramme.programmeId,
      cutoffIso,
    );
    if (duplicate) {
      throw new DuplicateScholarshipApplicationError(duplicate.reference_id);
    }
  }

  function createApplication(
    applicant: ParsedScholarshipApplicantInput,
    verifiedProgramme: ScholarshipProgrammeContext,
    submittedAt = new Date().toISOString(),
  ): ScholarshipApplicationRecord {
    assertNotDuplicate(applicant, verifiedProgramme, submittedAt);

    const e164Phone = formatIndianE164Phone(applicant.phone);
    const id = randomUUID();
    const referenceId = generateReferenceId();

    const insertStmt = db.prepare(`
      INSERT INTO scholarship_applications (
        id,
        reference_id,
        enquiry_type,
        first_name,
        last_name,
        phone,
        email,
        ug_percentage,
        year_of_passing,
        work_experience,
        university_id,
        university_name,
        programme_id,
        programme_name,
        programme_fee,
        programme_url,
        application_status,
        counsellor_notes,
        follow_up_at,
        submitted_at,
        updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertStmt.run(
      id,
      referenceId,
      "scholarship_enquiry",
      applicant.firstName,
      applicant.lastName,
      e164Phone,
      applicant.email,
      applicant.ugPercentage,
      applicant.yearOfPassing,
      applicant.workExperience,
      verifiedProgramme.universityId,
      verifiedProgramme.universityName,
      verifiedProgramme.programmeId,
      verifiedProgramme.programmeName,
      verifiedProgramme.programmeFee,
      verifiedProgramme.programmeUrl,
      "Pending",
      null,
      null,
      submittedAt,
      submittedAt,
    );

    const created = getApplicationById(id);
    if (!created) {
      throw new Error("Failed to read persisted scholarship application.");
    }
    return created;
  }

  function getApplicationById(id: string): ScholarshipApplicationRecord | null {
    const stmt = db.prepare(`
      SELECT *
      FROM scholarship_applications
      WHERE id = ? OR reference_id = ?
      LIMIT 1
    `);
    const row = stmt.get(id, id) as RawScholarshipRow | undefined;
    return row ? mapRowToRecord(row) : null;
  }

  function listApplications(
    params: ListScholarshipApplicationsParams = {},
  ): ListScholarshipApplicationsResult {
    const conditions: string[] = [];
    const args: Array<string | number> = [];

    if (params.status) {
      conditions.push("application_status = ?");
      args.push(params.status);
    }
    if (params.universityId) {
      conditions.push("university_id = ?");
      args.push(params.universityId);
    }
    if (params.search && params.search.trim().length > 0) {
      const pattern = `%${params.search.trim().toLowerCase()}%`;
      conditions.push(
        "(LOWER(first_name || ' ' || last_name) LIKE ? OR LOWER(email) LIKE ? OR phone LIKE ? OR LOWER(reference_id) LIKE ? OR LOWER(programme_name) LIKE ?)",
      );
      args.push(pattern, pattern, pattern, pattern, pattern);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const limit = params.limit ?? 50;
    const offset = params.offset ?? 0;

    const countStmt = db.prepare(
      `SELECT COUNT(*) AS count FROM scholarship_applications ${whereClause}`,
    );
    const countRow = countStmt.get(...args) as { count: number } | undefined;

    const listStmt = db.prepare(`
      SELECT *
      FROM scholarship_applications
      ${whereClause}
      ORDER BY submitted_at DESC
      LIMIT ? OFFSET ?
    `);
    const rows = listStmt.all(...args, limit, offset) as unknown as RawScholarshipRow[];

    return {
      items: rows.map(mapRowToRecord),
      total: countRow?.count ?? 0,
    };
  }

  function updateApplication(
    id: string,
    patch: ScholarshipAdminUpdateInput,
    updatedAt = new Date().toISOString(),
  ): ScholarshipApplicationRecord | null {
    const existing = getApplicationById(id);
    if (!existing) return null;

    const nextStatus = patch.applicationStatus ?? existing.applicationStatus;
    const nextNotes =
      patch.counsellorNotes !== undefined ? patch.counsellorNotes : existing.counsellorNotes;
    const nextFollowUp = patch.followUpAt !== undefined ? patch.followUpAt : existing.followUpAt;

    const updateStmt = db.prepare(`
      UPDATE scholarship_applications
      SET application_status = ?,
          counsellor_notes = ?,
          follow_up_at = ?,
          updated_at = ?
      WHERE id = ?
    `);
    updateStmt.run(nextStatus, nextNotes, nextFollowUp, updatedAt, existing.id);

    return getApplicationById(existing.id);
  }

  function close(): void {
    db.close();
  }

  return {
    assertNotDuplicate,
    createApplication,
    getApplicationById,
    listApplications,
    updateApplication,
    close,
  };
}

export type ScholarshipRepository = ReturnType<typeof createScholarshipRepository>;

let defaultRepo: ScholarshipRepository | undefined;

export function getScholarshipRepository(): ScholarshipRepository {
  defaultRepo ??= createScholarshipRepository();
  return defaultRepo;
}
