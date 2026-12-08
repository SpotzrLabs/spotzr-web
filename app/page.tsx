import Image, { type StaticImageData } from "next/image";
import heroStall from "@/public/photos/hero-stall.jpg";
import heroBar from "@/public/photos/hero-bar.jpg";
import heroEspresso from "@/public/photos/hero-espresso.jpg";
import circleFriends from "@/public/photos/circle-friends.jpg";
import tacosPlate from "@/public/photos/tacos-plate.jpg";
import tacoHand from "@/public/photos/taco-hand.jpg";

function Pin({ className, circleOnly }: { className?: string; circleOnly?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 120 136" aria-hidden="true" focusable="false">
      <path
        d="M60 6C33 6 13 26 13 53c0 35 47 77 47 77s47-42 47-77C107 26 87 6 60 6z"
        fill={circleOnly ? "#12B76A" : "#4C8DF6"}
      />
      <circle cx="60" cy="53" r="22" fill="#fff" />
      {!circleOnly && <circle cx="60" cy="53" r="14" fill="#12B76A" />}
    </svg>
  );
}

function Photo({ src, alt, sizes, className }: { src: StaticImageData; alt: string; sizes: string; className: string }) {
  return (
    <div className={`photo ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} placeholder="blur" />
    </div>
  );
}

const ticker = ["Taco trucks", "Hole-in-the-wall brunch", "7am coffee", "Bars with no sign", "Late-night noodles"];

const steps = [
  { title: "Find the place", body: "Search, tap, it's pinned." },
  { title: "Snap it, say why", body: "A photo, why it's your spot, what to order." },
  { title: "Pick who sees it", body: "Public, one of your circles, or just you." },
];

const moves = [
  { title: "Save it", body: "Bookmark the spots you want to try. They wait for you in Saved." },
  { title: "Claim it", body: "Already your spot too? Claim it in one tap and add your own take." },
  { title: "React", body: "No stars. It's a Hit or it's Worth the line." },
  { title: "Talk it out", body: "Comments, replies and likes. Ask what to order." },
];

export default function Home() {
  return (
    <main className="page">
      <header className="nav wrap">
        <p className="wordmark" role="img" aria-label="Spotzr">
          <span aria-hidden="true">sp</span>
          <Pin className="wordmark-pin" />
          <span aria-hidden="true">tzr</span>
        </p>
        <a href="#how" className="btn btn-circle">
          How it works
        </a>
      </header>

      <section className="hero wrap">
        <div className="hero-copy rise">
          <p className="badge">Coming soon to your phone</p>
          <h1>
            Know a spot?
            <br />
            <span className="accent">Drop it.</span>
          </h1>
          <p className="lede">
            The taco truck, the 7am espresso, the bar with no sign. Save the places you&apos;d send a
            friend to. No star ratings, just your people.
          </p>
          <div className="actions">
            <a href="#how" className="btn btn-brand btn-lg">
              See how it works
            </a>
            <a href="#soon" className="btn btn-ghost btn-lg">
              When can I get it?
            </a>
          </div>
        </div>

        <div className="collage" aria-hidden="true">
          <Photo src={heroStall} alt="" sizes="(min-width: 1040px) 340px, 55vw" className="float c1" />
          <Photo src={heroBar} alt="" sizes="(min-width: 1040px) 280px, 45vw" className="float c2" />
          <Photo src={heroEspresso} alt="" sizes="(min-width: 1040px) 290px, 45vw" className="float c3" />
          <Pin className="drop p1" />
          <Pin className="drop p2" circleOnly />
          <p className="pill pill-light pop k1">Hit · 24</p>
          <p className="pill pill-green pop k2">Worth the line</p>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <p className="ticker-track">
          {[0, 1].map((copy) =>
            ticker.map((t, i) => (
              <span key={`${copy}-${t}`}>
                {t}
                <i className={i % 2 ? "dot dot-green" : "dot"}>●</i>
              </span>
            )),
          )}
        </p>
      </div>

      <section id="how" className="drop-it wrap" aria-labelledby="drop-title">
        <div className="phone reveal" aria-hidden="true">
          <div className="phone-screen">
            <Photo src={tacoHand} alt="" sizes="280px" className="phone-photo" />
            <div className="phone-body">
              <p className="phone-label">Why it&apos;s my spot</p>
              <p className="phone-field">Best birria in the city, open till 2am</p>
              <p className="phone-label">Who sees it</p>
              <p className="chips">
                <span className="chip">Public</span>
                <span className="chip chip-on">Circle</span>
                <span className="chip">Just Me</span>
              </p>
              <p className="phone-cta">Drop it</p>
            </div>
          </div>
        </div>
        <div className="drop-copy reveal">
          <h2 id="drop-title">Dropped in under ten seconds.</h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className={i === 2 ? "step-num step-green" : "step-num"}>{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rules wrap" aria-labelledby="rules-title">
        <h2 id="rules-title" className="reveal">
          Your spots.
          <br />
          <span className="dim">Your rules.</span>
        </h2>

        <div className="row reveal">
          <Photo
            src={circleFriends}
            alt="Friends sharing a big meal around one table"
            sizes="(min-width: 960px) 560px, 100vw"
            className="row-photo"
          />
          <div className="row-copy">
            <p className="num">01</p>
            <h3>Pick who sees it</h3>
            <p>Every spot is yours to share or keep.</p>
            <p className="chips">
              <span className="chip chip-public">Public</span>
              <span className="chip chip-circle">Circle</span>
              <span className="chip">Just Me</span>
            </p>
          </div>
        </div>

        <div className="row row-flip reveal">
          <Photo
            src={tacosPlate}
            alt="Three tacos with lime on a wooden board"
            sizes="(min-width: 960px) 560px, 100vw"
            className="row-photo"
          />
          <div className="row-copy">
            <p className="num">02</p>
            <h3>See it. Save it. Claim it.</h3>
            <p>Your feed is your friends&apos; and circles&apos; latest drops. Here&apos;s what you do with them.</p>
            <ul className="moves">
              {moves.map((m) => (
                <li key={m.title}>
                  <h4>{m.title}</h4>
                  <p>{m.body}</p>
                </li>
              ))}
            </ul>
            <p className="chips">
              <span className="chip chip-light">Hit</span>
              <span className="chip chip-green">Worth the line</span>
            </p>
          </div>
        </div>
      </section>

      <section className="map-wrap wrap reveal" aria-labelledby="circle-title">
        <div className="map">
          <svg className="map-streets" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M0 140H1200M0 330H1200M180 0V520M470 0V520M820 0V520M1040 0V520" stroke="#1E2C45" strokeWidth="10" fill="none" />
            <path d="M0 60L1200 460M300 0L640 520M0 420H1200M620 0V520" stroke="#17233A" strokeWidth="4" fill="none" />
          </svg>
          <span className="dot-pin you" style={{ left: "22%", top: "30%" }} />
          <span className="dot-pin crew" style={{ left: "41%", top: "50%", animationDelay: ".6s" }} />
          <span className="dot-pin crew" style={{ left: "66%", top: "22%", animationDelay: "1.2s" }} />
          <span className="dot-pin public" style={{ left: "80%", top: "44%" }} />
          <span className="dot-pin public" style={{ left: "54%", top: "34%" }} />
          <div className="map-copy">
            <h2 id="circle-title">Bring your circle. Some spots are just for the group chat.</h2>
            <ul className="legend">
              <li><span className="swatch you" />Yours</li>
              <li><span className="swatch crew" />Your circle</li>
              <li><span className="swatch public" />Public</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="soon" className="soon wrap reveal" aria-labelledby="soon-title">
        <h2 id="soon-title">
          We&apos;re <span className="green">cooking.</span>
        </h2>
        <p>Spotzr lands on your phone soon. Start keeping a list of your spots.</p>
      </section>

      <footer className="footer">© Spotzr · spotzr.com · Photos from Unsplash</footer>
    </main>
  );
}
