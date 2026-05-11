import { NextResponse } from "next/server";

const BASE = "https://api.konfhub.com";
const EVENT_URL = "world-cx-summit-awards";

export type KonfPartner = {
  name: string;
  logo: string;
  category: string;
  desc: string;
};

function normaliseEntities(data: Record<string, unknown>): KonfPartner[] {
  const items: KonfPartner[] = [];

  const flatten = (arr: unknown[], categoryFallback: string) => {
    if (!Array.isArray(arr)) return;
    for (const raw of arr) {
      const r = raw as Record<string, unknown>;
      // KonfHub actual fields: entity_name, image_url, description, category_name
      const name = String(r.entity_name ?? r.name ?? r.company_name ?? "");
      if (!name) continue;
      items.push({
        name,
        logo:     String(r.image_url ?? r.logo_url ?? r.logo ?? r.image ?? ""),
        category: String(r.category_name ?? r.category ?? r.type ?? categoryFallback),
        desc:     String(r.description ?? r.about ?? r.bio ?? ""),
      });
    }
  };

  // uncategorized array
  if (Array.isArray(data.uncategorized)) {
    flatten(data.uncategorized as unknown[], "");
  }

  // KonfHub structure: categorized: [{category_name, entity: [...]}, ...]
  if (Array.isArray(data.categorized)) {
    for (const cat of data.categorized as Record<string, unknown>[]) {
      const catName = String(cat.category_name ?? cat.name ?? "");
      // KonfHub uses "entity" as the array key inside each category
      const list = (cat.entity ?? cat.sponsors ?? cat.entities ?? cat.items ?? cat.members ?? []) as unknown[];
      flatten(list, catName);
    }
  }

  return items;
}

async function fetchEntity(entityId: number): Promise<KonfPartner[]> {
  const res = await fetch(
    `${BASE}/event/public/${EVENT_URL}/entity/${entityId}`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) return [];
  const data: Record<string, unknown> = await res.json();
  return normaliseEntities(data);
}

export async function GET() {
  try {
    const [sponsors, mediaPartners, exhibitors] = await Promise.all([
      fetchEntity(1),
      fetchEntity(2),
      fetchEntity(3),
    ]);

    return NextResponse.json({ sponsors, mediaPartners, exhibitors });
  } catch (err) {
    console.error("KonfHub partners fetch error:", err);
    return NextResponse.json(
      { sponsors: [], mediaPartners: [], exhibitors: [], error: "fetch_failed" },
      { status: 200 }
    );
  }
}
