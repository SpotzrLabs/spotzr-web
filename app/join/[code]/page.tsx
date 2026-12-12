import type { Metadata } from "next";

// One uncached lookup per visit (a deleted circle must stop showing), so render on request.
export const instant = false;

export const metadata: Metadata = {
  title: "You're invited to a circle on Spotzr",
  robots: { index: false, follow: false },
};

// Must match lib/presets.ts in spotzr-mobile and public.is_preset_pic() in spotzr-api.
const PRESETS: Record<string, { emoji: string; color: string }> = {
  taco: { emoji: "🌮", color: "#FDE68A" },
  coffee: { emoji: "☕", color: "#E7D3C1" },
  ramen: { emoji: "🍜", color: "#FECACA" },
  beer: { emoji: "🍺", color: "#FCD34D" },
  pizza: { emoji: "🍕", color: "#FDBA74" },
  croissant: { emoji: "🥐", color: "#FEF3C7" },
  sushi: { emoji: "🍣", color: "#BFDBFE" },
  burger: { emoji: "🍔", color: "#D9F99D" },
  donut: { emoji: "🍩", color: "#FBCFE8" },
  wine: { emoji: "🍷", color: "#DDD6FE" },
  chili: { emoji: "🌶️", color: "#BBF7D0" },
  boba: { emoji: "🧋", color: "#E9D5FF" },
};

type Preview = { name: string; photo: string | null };

// Only the circle's name and preset pic: the database never hands this page members, spots or uploaded pics.
async function getPreview(code: string): Promise<Preview | null> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const res = await fetch(`${url}/rest/v1/rpc/circle_invite_preview`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
    cache: "no-store",
  });
  if (!res.ok) return null;
  const rows: Preview[] = await res.json();
  return rows[0] ?? null;
}

export default async function JoinPage({ params }: PageProps<"/join/[code]">) {
  const { code } = await params;
  const circle = await getPreview(code);
  const preset = circle?.photo?.startsWith("preset:") ? PRESETS[circle.photo.slice(7)] : undefined;

  return (
    <main className="page join wrap">
      {circle ? (
        <>
          <div className="join-pic" style={{ background: preset?.color ?? "var(--circle-tint)" }} aria-hidden="true">
            {preset?.emoji ?? "📍"}
          </div>
          <p className="badge">Circle invite</p>
          <h1>
            You&apos;re invited to <span className="accent">{circle.name}</span>
          </h1>
          <p className="lede">Their spots, on one map. Get Spotzr to join.</p>
          <a href={`spotzr://join/${encodeURIComponent(code)}`} className="btn btn-circle btn-lg">
            Open in Spotzr
          </a>
          <p className="join-note">Don&apos;t have it yet? Spotzr&apos;s in private beta, so ask whoever sent this.</p>
        </>
      ) : (
        <>
          <h1>This invite doesn&apos;t work anymore</h1>
          <p className="lede">Ask whoever sent it for a fresh link.</p>
        </>
      )}
    </main>
  );
}
