"use client";

import { useEffect, useSyncExternalStore } from "react";

// Only ever hand the sign-in tokens to our own app: spotzr:// in builds, exp:// in Expo Go.
function appLink(search: string, hash: string) {
  const app = new URLSearchParams(search).get("app") ?? "";
  const base = /^(spotzr|exp):\/\//.test(app) ? app.split("#")[0] : "spotzr://sign-in";
  return new URLSearchParams(hash.slice(1)).has("access_token") ? base + hash : base;
}

// Read the landing URL once: the effect below wipes the tokens from the address bar.
let landing: { search: string; hash: string } | undefined;
const readLanding = () => (landing ??= { search: window.location.search, hash: window.location.hash });
const noSubscribe = () => () => {};

export function Confirmed() {
  const url = useSyncExternalStore(noSubscribe, readLanding, () => undefined);
  const hash = new URLSearchParams(url?.hash.slice(1));
  const failed = hash.has("error_description");
  const reset = hash.get("type") === "recovery";
  const link = url ? appLink(url.search, url.hash) : "spotzr://sign-in";

  useEffect(() => {
    // The tokens are a live session: keep them out of the address bar and browser history.
    window.history.replaceState(null, "", window.location.pathname);
    // On a phone, go straight back to the app; on a computer the app is elsewhere, so the page just says so.
    if (!failed && /iPhone|iPad|Android/i.test(navigator.userAgent)) window.location.href = link;
  }, [failed, link]);

  if (failed)
    return (
      <>
        <h1>That link didn&apos;t work</h1>
        <p className="lede">It may have expired. Try again from sign-in on the app.</p>
      </>
    );

  // A reset can't hop devices: the new password is set in the app, from this link's tokens.
  if (reset)
    return (
      <>
        <p className="badge">Reset password</p>
        <h1>
          Pick a new <span className="accent">password</span>
        </h1>
        <p className="lede">Spotzr opens so you can set it.</p>
        <a href={link} className="btn btn-brand btn-lg">
          Open Spotzr
        </a>
        <p className="join-note">On a computer? Open the reset email on your phone.</p>
      </>
    );

  return (
    <>
      <p className="badge">Email confirmed</p>
      <h1>
        You&apos;re <span className="accent">in</span>
      </h1>
      <p className="lede">Head back to Spotzr, you&apos;re already signed in.</p>
      <a href={link} className="btn btn-brand btn-lg">
        Open Spotzr
      </a>
      <p className="join-note">On a computer? Just open Spotzr on your phone.</p>
    </>
  );
}
