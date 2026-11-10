function Pin({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 136" aria-hidden="true" focusable="false">
      <path d="M60 6C33 6 13 26 13 53c0 35 47 77 47 77s47-42 47-77C107 26 87 6 60 6z" fill="#1D6FE0" />
      <circle cx="60" cy="53" r="22" fill="#fff" />
      <circle cx="60" cy="53" r="14" fill="#12B76A" />
    </svg>
  );
}

const features = [
  {
    title: "Claim it",
    body: "Drop a pin on the taco truck, the hole-in-the-wall brunch, the coffee shop, the bar. Say why it's your spot and what to order. Ten seconds, tops.",
  },
  {
    title: "Pick who sees it",
    body: "Every spot is yours to share or keep.",
    chips: ["Public", "Circle", "Just Me"],
  },
  {
    title: "Bring your circle",
    body: "Make circles for your crews and share a map only they can see. Gatekeeping, but make it social.",
  },
  {
    title: "No stars. Just vibes.",
    body: "React with Hit, Mid or Worth the line, then talk it out in the comments.",
  },
];

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <p className="wordmark" role="img" aria-label="Spotzr">
          <span aria-hidden="true">sp</span>
          <Pin className="wordmark-pin" />
          <span aria-hidden="true">tzr</span>
        </p>
        <p className="badge">Coming soon</p>
        <h1>Know a spot? Drop it.</h1>
        <p className="lede">
          Spotzr is where you save and share your food and drink spots. The places you&apos;d send
          a friend to, without the star ratings.
        </p>
      </header>

      <section aria-labelledby="what" className="features">
        <h2 id="what" className="sr-only">
          What you can do on Spotzr
        </h2>
        <ul>
          {features.map((f) => (
            <li key={f.title} className="card">
              <h3>{f.title}</h3>
              <p>{f.body}</p>
              {f.chips && (
                <p className="chips">
                  {f.chips.map((c) => (
                    <span key={c} className={`chip chip-${c.split(" ")[0].toLowerCase()}`}>
                      {c}
                    </span>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="soon" className="soon">
        <Pin className="soon-pin" />
        <h2 id="soon">We&apos;re cooking.</h2>
        <p>Spotzr lands on your phone soon. Start keeping a list of your spots.</p>
      </section>

      <footer className="footer">© Spotzr · spotzr.com</footer>
    </main>
  );
}
