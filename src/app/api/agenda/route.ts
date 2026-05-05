import { NextRequest, NextResponse } from "next/server";
import { readBlob, writeBlob } from "@/lib/blob";

const KEY = "wcx-agenda.json";

export async function GET() {
  try {
    const data = await readBlob<unknown[]>(KEY);
    // fallback: read from old JSON file if blob empty
    if (!data) {
      const { readFileSync } = await import("fs");
      const path = await import("path");
      const filePath = path.default.join(process.cwd(), "src/data/agenda.json");
      try {
        return NextResponse.json(JSON.parse(readFileSync(filePath, "utf-8")));
      } catch { return NextResponse.json([]); }
    }
    return NextResponse.json(data);
  } catch {
    return NextResponse.json([]);
  }
}

export async function POST(req: NextRequest) {
  const cookie = req.cookies.get("wcx-admin-auth");
  if (cookie?.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  await writeBlob(KEY, body);
  return NextResponse.json({ ok: true });
}
