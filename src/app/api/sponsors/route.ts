import { NextRequest, NextResponse } from "next/server";
import { readBlob, writeBlob } from "@/lib/blob";

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  description: string;
  tier: "lead" | "strategic" | "associate" | "media";
  section_label: string;   // custom heading shown on partners page, e.g. "Title Sponsor", "Knowledge Partner"
  website: string;
  display_order: number;
  created_at: string;
}

const KEY = "wcx-sponsors.json";

export async function GET() {
  const data = await readBlob<Sponsor[]>(KEY);
  return NextResponse.json(data ?? []);
}

export async function POST(req: NextRequest) {
  const cookie = req.cookies.get("wcx-admin-auth");
  if (cookie?.value !== "authenticated") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const existing = await readBlob<Sponsor[]>(KEY) ?? [];
  const newItem: Sponsor = { ...body, id: crypto.randomUUID(), created_at: new Date().toISOString() };
  await writeBlob(KEY, [...existing, newItem]);
  return NextResponse.json(newItem, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const cookie = req.cookies.get("wcx-admin-auth");
  if (cookie?.value !== "authenticated") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body: Sponsor = await req.json();
  const existing = await readBlob<Sponsor[]>(KEY) ?? [];
  await writeBlob(KEY, existing.map(s => s.id === body.id ? body : s));
  return NextResponse.json(body);
}

export async function DELETE(req: NextRequest) {
  const cookie = req.cookies.get("wcx-admin-auth");
  if (cookie?.value !== "authenticated") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  const existing = await readBlob<Sponsor[]>(KEY) ?? [];
  await writeBlob(KEY, existing.filter(s => s.id !== id));
  return NextResponse.json({ ok: true });
}
