import { NextRequest, NextResponse } from "next/server";
import { readBlob, writeBlob } from "@/lib/blob";

export interface DynamicBlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  categoryColor: "coral" | "gold";
  author: string;
  authorTitle: string;
  excerpt: string;
  content: string;
  cover_image: string;
  cover_alt: string;
  published: boolean;
  publish_date: string;
  read_time: string;
  created_at: string;
  updated_at: string;
}

const KEY = "wcx-blog.json";

export async function GET(req: NextRequest) {
  const all = req.nextUrl.searchParams.get("all") === "1";
  const cookie = req.cookies.get("wcx-admin-auth");
  const isAdmin = cookie?.value === "authenticated";

  const data = await readBlob<DynamicBlogPost[]>(KEY) ?? [];
  const posts = (all && isAdmin) ? data : data.filter(p => p.published);
  return NextResponse.json(posts.sort((a, b) => b.publish_date.localeCompare(a.publish_date)));
}

export async function POST(req: NextRequest) {
  const cookie = req.cookies.get("wcx-admin-auth");
  if (cookie?.value !== "authenticated") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const existing = await readBlob<DynamicBlogPost[]>(KEY) ?? [];
  if (existing.find(p => p.slug === body.slug)) {
    return NextResponse.json({ error: "Slug already exists" }, { status: 400 });
  }
  const now = new Date().toISOString();
  const newPost: DynamicBlogPost = { ...body, id: crypto.randomUUID(), created_at: now, updated_at: now };
  await writeBlob(KEY, [...existing, newPost]);
  return NextResponse.json(newPost, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const cookie = req.cookies.get("wcx-admin-auth");
  if (cookie?.value !== "authenticated") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body: DynamicBlogPost = await req.json();
  const existing = await readBlob<DynamicBlogPost[]>(KEY) ?? [];
  const updated = existing.map(p => p.id === body.id ? { ...body, updated_at: new Date().toISOString() } : p);
  await writeBlob(KEY, updated);
  return NextResponse.json(body);
}

export async function DELETE(req: NextRequest) {
  const cookie = req.cookies.get("wcx-admin-auth");
  if (cookie?.value !== "authenticated") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  const existing = await readBlob<DynamicBlogPost[]>(KEY) ?? [];
  await writeBlob(KEY, existing.filter(p => p.id !== id));
  return NextResponse.json({ ok: true });
}
