import { NextRequest, NextResponse } from "next/server";
import { readBlob, writeBlob } from "@/lib/blob";

export interface Speaker {
  id: string;
  name: string;
  title: string;
  company: string;
  photo: string;
  bio: string;
  edition: "2026" | "2025";
  display_order: number;
  created_at: string;
}

const KEY = "wcx-speakers.json";

export async function GET() {
  const data = await readBlob<Speaker[]>(KEY);
  return NextResponse.json(data ?? []);
}

export async function POST(req: NextRequest) {
  const cookie = req.cookies.get("wcx-admin-auth");
  if (cookie?.value !== "authenticated") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const existing = await readBlob<Speaker[]>(KEY) ?? [];
  const newItem: Speaker = { ...body, id: crypto.randomUUID(), created_at: new Date().toISOString() };
  await writeBlob(KEY, [...existing, newItem]);
  return NextResponse.json(newItem, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const cookie = req.cookies.get("wcx-admin-auth");
  if (cookie?.value !== "authenticated") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body: Speaker = await req.json();
  const existing = await readBlob<Speaker[]>(KEY) ?? [];
  const updated = existing.map(s => s.id === body.id ? body : s);
  await writeBlob(KEY, updated);
  return NextResponse.json(body);
}

export async function DELETE(req: NextRequest) {
  const cookie = req.cookies.get("wcx-admin-auth");
  if (cookie?.value !== "authenticated") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  const existing = await readBlob<Speaker[]>(KEY) ?? [];
  await writeBlob(KEY, existing.filter(s => s.id !== id));
  return NextResponse.json({ ok: true });
}
