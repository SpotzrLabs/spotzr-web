import { getPublicSpot } from "../preview";

// The spot's first photo, for the page and its link preview. The bucket is private: this re-checks the spot is
// public, then fetches the file as anon (storage lets anon read only photos of public spots).
export async function GET(_req: Request, ctx: RouteContext<"/spot/[id]/photo">) {
  const { id } = await ctx.params;
  const spot = await getPublicSpot(id);
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  // Only plain <owner>/<spot>/<file> paths: an owner-written path with "..", "?" or "#" never reaches storage.
  const path = spot?.photo?.match(/^[\w-]+\/[\w-]+\/[\w-]+(\.[\w-]+)*$/)?.[0];
  if (!path || !url || !key) return new Response(null, { status: 404 });

  const file = await fetch(`${url}/storage/v1/object/authenticated/spot-photos/${path}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    cache: "no-store",
  });
  if (!file.ok) return new Response(null, { status: 404 });

  return new Response(file.body, {
    headers: {
      "Content-Type": file.headers.get("Content-Type") ?? "image/jpeg",
      // Short, so a spot that goes private stops showing its photo within minutes.
      "Cache-Control": "public, max-age=300",
    },
  });
}
