import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { PUBLIC_SITE_URL } from "@/lib/site";
import { SpeedInsights } from "@vercel/speed-insights/next";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteDescription =
  "Tempered Strength is a local-first training app for iOS and Android. 14 programmes (7 free), 168+ workouts, and 21 recovery flows, with logging, swaps, and tools that work on your phone. Tempered Daily is live, with a new week every Monday.";

export const metadata: Metadata = {
  title: "Tempered Strength | Gym Programs That Actually Work",
  description: siteDescription,
  metadataBase: new URL(PUBLIC_SITE_URL),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: PUBLIC_SITE_URL,
    title: "Tempered Strength | Gym Programs That Actually Work",
    description: siteDescription,
    siteName: "Tempered Strength",
    images: [{ url: "/logo_stacked.svg" }],
  },
  twitter: {
    card: "summary",
    title: "Tempered Strength | Gym Programs That Actually Work",
    description: siteDescription,
    images: ["/logo_stacked.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body
        className={`${plusJakarta.variable} ${jetbrainsMono.variable} antialiased font-[family-name:var(--font-jakarta)]`}
      >
        {children}
        <div className="site-grain" aria-hidden="true" />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
