import { NextResponse } from "next/server";
import { z } from "zod";

const patientIdSchema = z.string().regex(/^pat-\d{3}$/);

export function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  return context.params.then(({ id }) => {
    const parsed = patientIdSchema.safeParse(id);
    if (!parsed.success) return NextResponse.json({ error: "Identifiant patient invalide." }, { status: 400 });
    return NextResponse.json({ message: "La fiche patient sera disponible dans la prochaine phase." }, { status: 501 });
  });
}
