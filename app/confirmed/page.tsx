import type { Metadata } from "next";
import { Confirmed } from "./Confirmed";

export const metadata: Metadata = {
  title: "Spotzr",
  robots: { index: false, follow: false },
};

// Supabase's sign-up confirm and password reset links land here: /confirmed?app=<app link>#access_token=…&type=signup|recovery
export default function ConfirmedPage() {
  return (
    <main className="page join wrap">
      <Confirmed />
    </main>
  );
}
