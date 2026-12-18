# spotzr-web

The spotzr.com site: the "coming soon" landing page, the public spot page at `/spot/<id>` and the circle invite page at `/join/<code>` (Next.js App Router, TypeScript, plain CSS in `app/globals.css`).

All three pages have a join-the-beta form (`app/WaitlistForm.tsx`, server action `app/waitlist.ts`). Sign-ups land in the `waitlist` table, which only the team reads, in the Supabase dashboard.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Environment variables

Set in Vercel (Project → Settings → Environment Variables), then redeploy. Locally, pass them on the command line.

| Name | What | Without it |
|---|---|---|
| `SUPABASE_URL` | Supabase project URL (staging for now) | every invite page says "This invite doesn't work anymore", spot pages say private, and the waitlist form says "Couldn't save that" |
| `SUPABASE_ANON_KEY` | Supabase anon key (server-side only here) | same |
| `APPLE_TEAM_ID` | Apple Developer team ID, for `/.well-known/apple-app-site-association` | 404: iOS opens invite links in the browser, not the app |
| `ANDROID_CERT_SHA256` | SHA-256 fingerprint of the app's signing cert (EAS credentials), for `/.well-known/assetlinks.json` | 404: Android opens invite links in the browser |

The two `.well-known` files are built at deploy time, so changing those values needs a redeploy.

## Photos

`public/photos/` holds free photos from [Unsplash](https://unsplash.com/license), resized to 1600px wide. No real businesses' names or logos.

| File | Photo |
|---|---|
| `hero-stall.jpg` | [Street stall cook with a flaming wok](https://unsplash.com/photos/Pq4amYMlSPM) by @joshrh19 |
| `hero-bar.jpg` | [Bar neon sign](https://unsplash.com/photos/LRx-y4bRdMA) by @steveallison |
| `hero-espresso.jpg` | [Espresso from a portafilter](https://unsplash.com/photos/RZJRWMnd0DM) by @shaffuscanvas |
| `circle-friends.jpg` | [Friends around a table](https://unsplash.com/photos/MAFMkfevd7w) by @tommaomaoer |
| `tacos-plate.jpg` | [Tacos and lime](https://unsplash.com/photos/_j4S4V2C8ew) by @frankielopez |
| `taco-hand.jpg` | [Street taco in hand](https://unsplash.com/photos/zx03pleVJhY) by @joshsoliz_ |
