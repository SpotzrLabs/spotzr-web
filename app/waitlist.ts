"use server";

export type WaitlistState = "idle" | "done" | "bad-email" | "error";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/; // same shape join_waitlist() checks

// The database decides whether ref (a spot id or invite code) is kept: only a public spot or a real code.
// A new email and one already on the list both come back "done", so the form never says which.
export async function joinWaitlist(
  source: "spot" | "invite" | "landing",
  ref: string | null,
  _prev: WaitlistState,
  form: FormData,
): Promise<WaitlistState> {
  if (form.get("website")) return "done"; // honeypot: people never see it, bots fill it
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
  return res.status === 400 ? "bad-email" : "error";
}
