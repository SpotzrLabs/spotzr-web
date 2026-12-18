"use server";

export type WaitlistState = "idle" | "done" | "bad-email" | "error";
export type WaitlistSource = "spot" | "invite" | "landing";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/; // same shape join_waitlist() checks

// The database decides whether ref (a spot id or invite code) is kept: only a public spot or a real code.
// A new email and one already on the list both come back "done", so the form never says which.
// shortcut: no rate limit, and the anon key is public so the RPC can be called directly; add one if junk rows show up.
export async function joinWaitlist(
  source: WaitlistSource,
  ref: string | null,
  _prev: WaitlistState,
  form: FormData,
): Promise<WaitlistState> {
  if (form.get("website")) return "done"; // honeypot: people never see it, bots fill it
  // bound args come from the browser
  if (!["spot", "invite", "landing"].includes(source) || (ref !== null && typeof ref !== "string")) return "error";
  const email = String(form.get("email") ?? "").trim();
  if (email.length > 254 || !EMAIL.test(email)) return "bad-email";

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return "error";
  const res = await fetch(`${url}/rest/v1/rpc/join_waitlist`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      p_email: email,
      p_first_name: String(form.get("name") ?? "").trim() || null,
      p_source: source,
      p_ref: ref,
    }),
    cache: "no-store",
  });
  if (res.ok) return "done";
  const body = await res.json().catch(() => null);
  return body?.code === "22023" ? "bad-email" : "error"; // 22023 = join_waitlist's "invalid email"
}
