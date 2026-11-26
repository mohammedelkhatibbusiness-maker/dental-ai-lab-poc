import type Database from "better-sqlite3";

const fictionalPatients = [
  ["pat-001", "Salma El Amrani", 1988, "+212 600 000 101"],
  ["pat-002", "Youssef Benali", 1976, "+212 600 000 102"],
  ["pat-003", "Nadia Alaoui", 1995, "+212 600 000 103"],
  ["pat-004", "Omar Berrada", 1982, "+212 600 000 104"],
  ["pat-005", "Lina Tazi", 2001, "+212 600 000 105"],
  ["pat-006", "Mehdi Chraibi", 1990, "+212 600 000 106"],
  ["pat-007", "Ines Fassi", 1969, "+212 600 000 107"],
  ["pat-008", "Adam Lahlou", 2012, "+212 600 000 108"],
  ["pat-009", "Kenza Sbai", 1985, "+212 600 000 109"],
  ["pat-010", "Rayan Idrissi", 1998, "+212 600 000 110"],
  ["pat-011", "Meryem Zahraoui", 1972, "+212 600 000 111"],
  ["pat-012", "Anas Kabbaj", 2005, "+212 600 000 112"],
] as const;

const sampleConsultations = [
  ["con-001", "pat-001", "2026-11-18", "Douleur signalée sur dent 36 depuis trois jours. Radiographie demandée. Contrôle après résultats.", "completed"],
  ["con-002", "pat-002", "2026-11-20", "Détartrage réalisé. Recommandations d'hygiène communiquées. Contrôle dans six mois.", "completed"],
  ["con-003", "pat-003", "2026-11-21", "Rendez-vous orthodontique de suivi. Ajustement de l'appareil noté dans le dossier.", "completed"],
  ["con-004", "pat-004", "2026-11-22", "Séance de couronne planifiée. Empreinte prise selon les notes du praticien.", "completed"],
  ["con-005", "pat-005", "2026-11-23", "Contrôle après traitement endodontique. Patient indique une gêne légère.", "completed"],
  ["con-006", "pat-006", "2026-11-24", "Rendez-vous manqué. Tentative de contact consignée.", "missed"],
  ["con-007", "pat-007", "2026-11-25", "Plan de soins documenté comme terminé. Visite de contrôle à programmer.", "completed"],
  ["con-008", "pat-008", "2026-11-27", "Séance orthodontique de suivi prévue.", "scheduled"],
  ["con-009", "pat-009", "2026-11-28", "Contrôle après pose de couronne à planifier.", "scheduled"],
  ["con-010", "pat-010", "2026-11-29", "Patient signale douleur dentaire. Notes transmises au praticien pour examen.", "scheduled"],
  ["con-011", "pat-011", "2026-11-26", "Visite de suivi planifiée. Dossier à compléter lors du rendez-vous.", "scheduled"],
] as const;

export function seedDatabase(db: Database.Database): void {
  const count = (db.prepare("SELECT COUNT(*) AS count FROM patients").get() as { count: number }).count;
  if (count > 0) return;

  const now = new Date().toISOString();
  const insertPatient = db.prepare("INSERT INTO patients (id, full_name, birth_year, phone, created_at) VALUES (?, ?, ?, ?, ?)");
  const insertConsultation = db.prepare("INSERT INTO consultations (id, patient_id, consultation_date, raw_notes, status, created_at) VALUES (?, ?, ?, ?, ?, ?)");
  const insertFollowUp = db.prepare("INSERT INTO follow_ups (id, patient_id, consultation_id, due_date, status, description) VALUES (?, ?, ?, ?, ?, ?)");
  const transaction = db.transaction(() => {
    for (const [id, name, year, phone] of fictionalPatients) insertPatient.run(id, name, year, phone, now);
    for (const [id, patientId, date, notes, status] of sampleConsultations) insertConsultation.run(id, patientId, date, notes, status, now);
    insertFollowUp.run("fu-001", "pat-001", "con-001", "2026-11-30", "scheduled", "Contrôle après réception des résultats de radiographie");
    insertFollowUp.run("fu-002", "pat-002", "con-002", "2027-05-20", "scheduled", "Contrôle mentionné dans les notes");
    insertFollowUp.run("fu-003", "pat-006", "con-006", "2026-11-25", "overdue", "Recontacter après rendez-vous manqué");
    insertFollowUp.run("fu-004", "pat-008", "con-008", "2026-11-27", "scheduled", "Séance orthodontique planifiée");
  });
  transaction();
}
