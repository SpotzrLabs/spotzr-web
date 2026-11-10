import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "Spotzr: your spots, coming soon",
  description:
    "Save and share your food and drink spots, from taco trucks to hole-in-the-wall brunch. Pick who sees each one: Public, Circle or Just Me. Coming soon.",
};

export const viewport: Viewport = {
  themeColor: "#1D6FE0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={display.variable}>
      <body>{children}</body>
    </html>
  );
}
