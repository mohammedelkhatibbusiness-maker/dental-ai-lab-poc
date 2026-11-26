import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { listPatients } from "@/lib/patients/repository";

const querySchema = z.object({ search: z.string().trim().max(100).optional().default("") });

export function GET(request: NextRequest) {
  const parsed = querySchema.safeParse({ search: request.nextUrl.searchParams.get("search") ?? "" });
  if (!parsed.success) return NextResponse.json({ error: "Paramètre de recherche invalide." }, { status: 400 });
  return NextResponse.json({ patients: listPatients(parsed.data.search) });
}
