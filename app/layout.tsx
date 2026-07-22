import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { campaign } from "@/lib/campaign";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${campaign.candidate.brandName} — ${campaign.race.constituency} | ${campaign.race.seat} ${campaign.race.year}`,
  description: `${campaign.candidate.fullName} for ${campaign.race.seat}, ${campaign.race.constituency}. After 28 years, the Latik Accord says it's Ward 1's turn — and the creek communities have united behind her. ${campaign.slogans.primary}`,
  openGraph: {
    title: `${campaign.candidate.brandName} for ${campaign.race.constituency}`,
    description: `${campaign.slogans.primary} ${campaign.race.seat}, ${campaign.race.year}.`,
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${instrumentSans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
