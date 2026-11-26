export interface Patient {
  id: string;
  fullName: string;
  birthYear: number;
  phone: string;
  createdAt: string;
}

export interface PatientRow {
  id: string;
  full_name: string;
  birth_year: number;
  phone: string;
  created_at: string;
}

export function mapPatient(row: PatientRow): Patient {
  return { id: row.id, fullName: row.full_name, birthYear: row.birth_year, phone: row.phone, createdAt: row.created_at };
}
