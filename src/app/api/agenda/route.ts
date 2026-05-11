import { NextResponse } from "next/server";

const EVENT_SLUG = "world-cx-summit-awards";
const EVENT_DATE = "2026-06-04";

const TRACKS_URL = `https://api.konfhub.com/event/${EVENT_SLUG}/public/tracks?track_date=${EVENT_DATE}`;
const SESSIONS_URL = `https://api.konfhub.com/event/${EVENT_SLUG}/sessions?sessions_to_return=assigned&session_date=${EVENT_DATE}`;

/** Convert UTC timestamp "2026-06-04 03:30:00" → IST "09:00 AM" (UTC+5:30) */
function toIST(utcStr: string | null | undefined): string {
  if (!utcStr) return "";
  try {
    const dt = new Date(utcStr.replace(" ", "T") + "Z");
    const totalMins = dt.getUTCHours() * 60 + dt.getUTCMinutes() + 330; // +5:30
    const h24 = Math.floor(totalMins / 60) % 24;
    const m = (totalMins % 60).toString().padStart(2, "0");
    const ampm = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 || 12;
    return `${h12}:${m} ${ampm}`;
  } catch {
    return "";
  }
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
    // Fetch tracks and sessions in parallel
    const [tracksRes, sessionsRes] = await Promise.all([
      fetch(TRACKS_URL, { next: { revalidate: 1800 } }),
      fetch(SESSIONS_URL, { next: { revalidate: 1800 } }),
    ]);

    // Build a session_order map from the tracks endpoint
    const orderMap = new Map<number, number>();
    if (tracksRes.ok) {
      const tracks: Record<string, unknown>[] = await tracksRes.json();
      tracks.forEach((track) => {
        const trackSessions = track.track_sessions as Record<string, unknown>[] | null;
        if (!Array.isArray(trackSessions)) return;
        trackSessions.forEach((s, idx) => {
          const sid = s.session_id as number;
          if (!orderMap.has(sid)) orderMap.set(sid, idx);
        });
      });
    }

    // Sessions endpoint is the source of truth for timestamps + full details
    if (!sessionsRes.ok) {
      return NextResponse.json(
        { error: `KonfHub sessions API error: ${sessionsRes.status}`, sessions: [] },
        { status: 200 }
      );
    }

    const raw: Record<string, unknown>[] = await sessionsRes.json();

    const sessions = raw
      .filter((s) => {
        const title = (s.session_title as string) ?? "";
        return !title.toLowerCase().startsWith("reserved for");
      })
      .map((s) => {
        const speakers = Array.isArray(s.session_speakers)
          ? (s.session_speakers as Record<string, unknown>[]).map((sp) => ({
              name:         sp.name ?? "",
              designation:  sp.designation ?? "",
              organisation: sp.organisation ?? "",
              image_url:    sp.image_url ?? "",
            }))
          : [];

        return {
          id:       s.session_id,
          title:    s.session_title ?? "",
          desc:     s.session_description ?? "",
          start:    toIST(s.start_timestamp as string),
          end:      toIST(s.end_timestamp as string),
          rawStart: (s.start_timestamp as string) ?? "",
          type:     classifySession(s.session_title as string),
          location: s.session_location ?? "",
          order:    orderMap.get(s.session_id as number) ?? (s.session_order as number) ?? 999,
          speakers,
        };
      })
      .sort((a, b) => {
        // Sort by real timestamp first, fall back to track order
        if (a.rawStart && b.rawStart) return (a.rawStart as string).localeCompare(b.rawStart as string);
        return (a.order as number) - (b.order as number);
      })
      .map(({ rawStart: _raw, ...rest }) => rest); // strip internal field

    return NextResponse.json(
      { sessions },
      { headers: { "Cache-Control": "s-maxage=1800, stale-while-revalidate=3600" } }
    );
  } catch (err) {
    console.error("KonfHub agenda fetch error:", err);
    return NextResponse.json({ error: "Failed to fetch agenda", sessions: [] }, { status: 200 });
  }
}
