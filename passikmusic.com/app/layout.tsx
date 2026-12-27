import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

// Only for the PASSIK wordmark in the hero and the links page
const wordmark = localFont({
  src: "./fonts/Unbounded-ExtraBold.ttf",
  weight: "800",
  variable: "--font-wordmark",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://passikmusic.com"),
  title: "PASSIK — DJ & Producer, Zürich",
  description:
    "PASSIK — Swiss DJ & Producer. Booking: hello@passikmusic.com",
  openGraph: {
    title: "PASSIK — DJ & Producer",
    description: "Swiss DJ & Producer.",
    siteName: "PASSIK",
    images: ["/images/hero-stage.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0A08",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${wordmark.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
