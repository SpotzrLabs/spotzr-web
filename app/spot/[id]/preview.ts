import { cache } from "react";

export type SpotPreview = {
  name: string;
  why: string | null;
  must_order: string | null;
  photo: string | null;
  owner_name: string | null; // null when the dropper set no display name
  owner_avatar: string | null; // a 'preset:' pic only; uploaded pics never come back
};

// Public spots only: the database returns nothing for Circle, Just Me or missing spots, so all three look the same here.
// cache() shares one lookup between generateMetadata and the page.
export const getPublicSpot = cache(async (id: string): Promise<SpotPreview | null> => {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const res = await fetch(`${url}/rest/v1/rpc/public_spot_preview`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ sid: id }),
    cache: "no-store",
  });
  if (!res.ok) return null; // a malformed id is a 400: same private page
  const rows: SpotPreview[] = await res.json();
  return rows[0] ?? null;
});
