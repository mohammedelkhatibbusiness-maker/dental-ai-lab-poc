import db from "@/lib/db";
import { mapPatient, type Patient, type PatientRow } from "./types";

export function listPatients(search = ""): Patient[] {
  const term = search.trim();
  const rows = term
    ? db.prepare("SELECT id, full_name, birth_year, phone, created_at FROM patients WHERE full_name LIKE ? OR phone LIKE ? ORDER BY full_name").all(`%${term}%`, `%${term}%`)
    : db.prepare("SELECT id, full_name, birth_year, phone, created_at FROM patients ORDER BY full_name").all();
  return (rows as PatientRow[]).map(mapPatient);
}

export function getPatientById(id: string): Patient | null {
  const row = db.prepare("SELECT id, full_name, birth_year, phone, created_at FROM patients WHERE id = ?").get(id) as PatientRow | undefined;
  return row ? mapPatient(row) : null;
}
