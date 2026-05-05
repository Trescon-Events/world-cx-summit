import { list, put } from "@vercel/blob";

const urlCache: Record<string, string> = {};

export async function readBlob<T>(pathname: string): Promise<T | null> {
  try {
    let url = urlCache[pathname];
    if (!url) {
      const { blobs } = await list({ prefix: pathname });
      const found = blobs.find(b => b.pathname === pathname);
      if (!found) return null;
      url = found.url;
      urlCache[pathname] = url;
    }
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json() as T;
  } catch {
    return null;
  }
}

export async function writeBlob<T>(pathname: string, data: T): Promise<void> {
  const result = await put(pathname, JSON.stringify(data), {
    access: "public",
    allowOverwrite: true,
    contentType: "application/json",
  });
  urlCache[pathname] = result.url;
}
