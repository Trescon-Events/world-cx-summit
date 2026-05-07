import { NextResponse } from "next/server";

const EVENT_ID = "e7536c28-b198-40ab-93ee-34bcaf43d909";
const KONFHUB_API = `https://api.konfhub.com/event/${EVENT_ID}/sessions?sessions_to_return=all`;

function toIST(utcStr: string): string {
  const dt = new Date(utcStr.replace(" ", "T") + "Z");
  dt.setMinutes(dt.getMinutes() + 330); // UTC+5:30
  const h = dt.getUTCHours();
  const m = dt.getUTCMinutes().toString().padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${h12}:${m} ${ampm}`;
}

function classifySession(title: string): string {
  const t = title.toLowerCase();
  if (t.includes("registration") || t.includes("check-in")) return "registration";
  if (t.includes("welcome") || t.includes("opening") || t.includes("vote of thanks") || t.includes("facilitating")) return "ceremony";
  if (t.includes("coffee") || t.includes("boomwhacker") || t.includes("percussion")) return "break";
  if (t.includes("lunch") || t.includes("luncheon")) return "networking";
  if (t.includes("cocktail") || t.includes("networking session") || t.includes("peer networking")) return "networking";
  if (t.includes("panel") || t.includes("discussion")) return "panel";
  if (t.includes("fireside")) return "fireside";
  if (t.includes("awards") || t.includes("gala")) return "awards";
  return "keynote";
}

export async function GET() {
  try {
    const res = await fetch(KONFHUB_API, {
      headers: { "Content-Type": "application/json" },
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      return NextResponse.json({ error: `KonfHub API error: ${res.status}`, sessions: [] }, { status: 200 });
    }

    const raw: Record<string, unknown>[] = await res.json();

    const sessions = raw
      .filter((s) => {
        const title = (s.session_title as string) ?? "";
        // Hide placeholder sponsor slots from public display
        return !title.toLowerCase().startsWith("reserved for");
      })
      .map((s) => {
        const speakers = Array.isArray(s.session_speakers)
          ? (s.session_speakers as Record<string, unknown>[]).map((sp) => ({
              name: sp.name ?? "",
              designation: sp.designation ?? "",
              organisation: sp.organisation ?? "",
              image_url: sp.image_url ?? "",
            }))
          : [];

        return {
          id:       s.session_id,
          title:    s.session_title ?? "",
          desc:     s.session_description ?? "",
          start:    toIST(s.start_timestamp as string),
          end:      toIST(s.end_timestamp as string),
          type:     classifySession(s.session_title as string),
          location: s.session_location ?? "",
          order:    s.session_order ?? 0,
          speakers,
        };
      })
      .sort((a, b) => (a.order as number) - (b.order as number));

    return NextResponse.json({ sessions });
  } catch (err) {
    console.error("KonfHub agenda fetch error:", err);
    return NextResponse.json({ error: "Failed to fetch agenda", sessions: [] }, { status: 200 });
  }
}
