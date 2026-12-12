import type { Metadata } from "next";
import { Confirmed } from "./Confirmed";

export const metadata: Metadata = {
  title: "You're in | Spotzr",
  robots: { index: false, follow: false },
};

// Supabase's sign-up confirm link lands here: /confirmed?app=<app link>#access_token=…&type=signup
export default function ConfirmedPage() {
  return (
    <main className="page join wrap">
      <Confirmed />
    </main>
  );
}
