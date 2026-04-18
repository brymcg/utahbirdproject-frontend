import type { Metadata } from "next";
import { Instrument_Serif, DM_Mono, DM_Sans } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = "https://utahbirdproject.com";
const siteDescription =
  "An AI-powered backyard wildlife monitoring station built by a dad and his kids in Salt Lake City, Utah.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Utah Bird Project",
    template: "%s — Utah Bird Project",
  },
  description: siteDescription,
  applicationName: "Utah Bird Project",
  openGraph: {
    title: "Utah Bird Project",
    description: siteDescription,
    url: siteUrl,
    siteName: "Utah Bird Project",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Utah Bird Project",
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${dmMono.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen font-sans">
        <Nav />
        <main className="relative z-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
