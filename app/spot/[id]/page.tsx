import type { Metadata } from "next";
import { getPublicSpot } from "./preview";
import { WaitlistForm } from "../../WaitlistForm";
import { presetPic } from "../../presets";

// One uncached lookup per visit (a spot that goes private must stop showing), so render on request.
export const instant = false;

const PRIVATE: Metadata = { title: "This spot is private · Spotzr", robots: { index: false, follow: false } };

export async function generateMetadata({ params }: PageProps<"/spot/[id]">): Promise<Metadata> {
  const { id } = await params;
  const spot = await getPublicSpot(id);
  if (!spot) return PRIVATE;
  const title = `${spot.name} on Spotzr`;
  const description = spot.why ?? "A spot on Spotzr";
  return {
    metadataBase: new URL("https://spotzr.com"),
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description, images: spot.photo ? [`/spot/${id}/photo`] : undefined },
  };
}

export default async function SpotPage({ params }: PageProps<"/spot/[id]">) {
  const { id } = await params;
  const spot = await getPublicSpot(id);

  // Circle, Just Me and missing spots all land here, with nothing from the spot itself.
  if (!spot) {
    return (
      <main className="page join wrap">
        <h1>This spot is private</h1>
        <p className="lede">Only the people it&apos;s shared with can see it.</p>
      </main>
    );
  }

  return (
    <main className="page join wrap">
      {spot.photo && (
        // eslint-disable-next-line @next/next/no-img-element -- served by our own photo route, not worth next/image config
        <img src={`/spot/${id}/photo`} alt={spot.name} className="spot-photo" />
      )}
      <h1>{spot.name}</h1>
      <Dropper name={spot.owner_name} avatar={spot.owner_avatar} />
      {spot.why && <p className="lede">{spot.why}</p>}
      {spot.must_order && (
        <p className="spot-order">
          <strong>Must order:</strong> {spot.must_order}
        </p>
      )}
      <a href={`spotzr://spot/${encodeURIComponent(id)}`} className="btn btn-brand btn-lg">
        Open in Spotzr
      </a>
      <WaitlistForm source="spot" from={id} />
    </main>
  );
}

// Who dropped it: their display name and a preset pic, else their initial. Never a username or uploaded pic.
function Dropper({ name, avatar }: { name: string | null; avatar: string | null }) {
  const pic = presetPic(avatar);
  return (
    <p className="spot-dropper">
      <span className="spot-dropper-pic" style={{ background: pic?.color }} aria-hidden="true">
        {pic?.emoji ?? (name ? [...name][0].toUpperCase() : "📍")}
      </span>
      {name ?? "A Spotzr local"}&apos;s spot
    </p>
  );
}
