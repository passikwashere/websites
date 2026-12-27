import type { Metadata } from "next";
import Image from "next/image";
import type { IconType } from "react-icons";
import { FaApple, FaFacebookF, FaInstagram, FaSoundcloud, FaSpotify, FaYoutube } from "react-icons/fa6";
import { BOOKING_EMAIL, FERNWEH_YOUTUBE, liveSets, socials } from "@/lib/site";
import styles from "./links.module.css";

export const metadata: Metadata = {
  title: "PASSIK | Links",
  description: "Music, live sets and socials of PASSIK.",
  alternates: { canonical: "https://links.passikmusic.com" },
  openGraph: {
    title: "PASSIK | Links",
    description: "Music, live sets and socials of PASSIK.",
    url: "https://links.passikmusic.com",
    siteName: "PASSIK",
    images: ["/images/hero-stage.jpg"],
  },
};

// Order on the page. URLs come from lib/site.ts.
const links: [name: string, icon: IconType, url?: string][] = [
  ["Spotify", FaSpotify],
  ["Instagram", FaInstagram],
  ["YouTube", FaYoutube],
  ["Fernweh YouTube", FaYoutube, FERNWEH_YOUTUBE],
  ["Apple Music", FaApple],
  ["SoundCloud", FaSoundcloud],
  ["Facebook", FaFacebookF],
];

export default function Links() {
  const latest = liveSets[0];

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <h1 className={styles.name}>PASSIK</h1>
        <div className={styles.photo}>
          <Image
            src="/images/hero-stage.jpg"
            alt="PASSIK on stage in front of a festival crowd"
            fill
            priority
            sizes="(min-width: 900px) 55vw, 100vw"
            className={styles.image}
          />
          <span aria-hidden="true" className={styles.name}>
            PASSIK
          </span>
        </div>
      </header>

      <div className={styles.content}>
        <p className={styles.tagline}>stay passionate.</p>

        <a href={`https://www.youtube.com/watch?v=${latest.id}`} className={styles.latest}>
          <span>
            <span className={styles.label}>{latest.title}</span>
            <span className={styles.meta}>Latest set, {latest.meta}</span>
          </span>
          <svg viewBox="0 0 22 26" fill="currentColor" aria-hidden="true" className={styles.play}>
            <path d="M22 13L0 26V0L22 13Z" />
          </svg>
        </a>

        <ul className={styles.list}>
          {links.map(([name, Icon, ownUrl]) => {
            const url = ownUrl ?? socials.find((s) => s.name === name)?.url;
            return (
              url && (
                <li key={name}>
                  <a href={url} className={styles.row}>
                    <span className={styles.label}>{name}</span>
                    <Icon aria-hidden="true" className={styles.icon} />
                  </a>
                </li>
              )
            );
          })}
          <li>
            <a href="https://passikmusic.com" className={styles.row}>
              <span className={styles.label}>Website</span>
              <Image src="/images/symbol-black.png" alt="" width={394} height={512} className={styles.symbol} />
            </a>
          </li>
        </ul>

        <p className={styles.booking}>
          Booking: <a href={`mailto:${BOOKING_EMAIL}`}>{BOOKING_EMAIL}</a>
        </p>
      </div>
    </main>
  );
}
