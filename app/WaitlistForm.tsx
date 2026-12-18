"use client";

import { useActionState } from "react";
import { joinWaitlist, type WaitlistSource, type WaitlistState } from "./waitlist";

export function WaitlistForm({ source, from = null }: { source: WaitlistSource; from?: string | null }) {
  const [state, action, pending] = useActionState<WaitlistState, FormData>(
    joinWaitlist.bind(null, source, from),
    "idle",
  );

  if (state === "done") {
    return (
      <p className="waitlist-done" role="status">
        You&apos;re on the list 🎉 We&apos;ll be in touch.
      </p>
    );
  }

  return (
    <form action={action} className="waitlist">
      <p className="waitlist-title">Spotzr&apos;s in private beta. Want in?</p>
      <input type="email" name="email" required maxLength={254} placeholder="Email" aria-label="Email" autoComplete="email" />
      <input name="name" maxLength={50} placeholder="First name (optional)" aria-label="First name (optional)" autoComplete="given-name" />
      {/* Honeypot: off-screen and skipped by keyboard, autofill and screen readers */}
      <input name="website" className="waitlist-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="btn btn-brand btn-lg" disabled={pending}>
        {pending ? "Joining…" : "Join the beta"}
      </button>
      {state === "bad-email" && <p className="waitlist-error" role="alert">That email doesn&apos;t look right.</p>}
      {state === "error" && <p className="waitlist-error" role="alert">Couldn&apos;t save that. Try again?</p>}
    </form>
  );
}
