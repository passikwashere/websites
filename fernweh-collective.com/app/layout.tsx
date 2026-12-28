import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Archivo } from "next/font/google";
import "./globals.css";

// Same font as the Fernweh video titles
const unbounded = localFont({
  src: "./fonts/Unbounded-ExtraBold.ttf",
  weight: "800",
  variable: "--font-unbounded",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const description =
  "DJ sets filmed on glaciers, mountain passes and lake shores. Trance and techno by PASSIK, melancholic dance music by Manaawa.";

export const metadata: Metadata = {
  metadataBase: new URL("https://fernweh-collective.com"),
  title: "Fernweh Collective: DJ sets filmed in nature",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Fernweh Collective",
    description,
    url: "/",
    siteName: "Fernweh Collective",
    type: "website",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "PASSIK playing a DJ set by a lake below a glacier in the Swiss Alps" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0B0A08",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${unbounded.variable} ${archivo.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
