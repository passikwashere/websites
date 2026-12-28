"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const steps = [
  {
    view: "bands",
    title: "Split where you want",
    text: "Low, mid and high each have a curve, a length from 1/16 to four bars, and their own depth and level. Drag the two splits anywhere between 20 Hz and 20 kHz. The nearest note stands under each one.",
    alt: "Spectrum with the three bands and the two split lines.",
  },
  {
    view: "whole",
    title: "Red is what is left to fix",
    text: "The display shows the kick in white and the bass in blue, after the ducking. Red marks the part where both are within 30 dB of their own peak. It is measured from the audio on your tracks, so a shortened sample or a longer kick changes the picture straight away.",
    alt: "The Duck page with the overlap of kick and bass in red.",
  },
  {
    view: "curves",
    title: "Twelve curves to start from",
    text: "Offbeat, Rolling, Techno, Trance and eight more. Then move points, bend the line between them or draw freehand. A handle above the curve decides when the bass is fully back, so you can fit it to the length of your kick.",
    alt: "The row of starting curves under the curve display.",
  },
  {
    view: "kick",
    title: "In time with the song or the kick",
    text: "Song sync runs the curves on the beat and adds no delay. It keeps going while the song is stopped, so you hear the ducking while you play. Kick sidechain plays the curves once for every kick it hears, for patterns that are not four to the floor.",
    alt: "The Duck page in kick sidechain mode.",
  },
];

const Shot = ({ view, alt, className }: { view: string; alt: string; className?: string }) => (
  <Image
    src={`/shop/subchain/plugin-${view === "kick" ? "kick" : "duck"}.png`}
    width={1960}
    height={1480}
    sizes="(min-width: 864px) 100vw, 170vw"
    alt={alt}
    className={className}
  />
);

/** The picture stays while the text passes. On a phone every step has its own picture. */
export default function Story() {
  const list = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    const follow = () => {
      // A step takes over once its heading is well inside the window, not when its empty top edge arrives.
      const line = innerHeight * 0.68;
      const passed = [...list.current!.querySelectorAll("h3")].filter((h) => h.getBoundingClientRect().top < line).length;
      setNow(Math.max(0, passed - 1));
    };
    follow();
    addEventListener("scroll", follow, { passive: true });
    addEventListener("resize", follow);
    return () => {
      removeEventListener("scroll", follow);
      removeEventListener("resize", follow);
    };
  }, []);

  return (
    <div className="story">
      <div className="held-frame crop" data-view={steps[now].view}>
        <Shot view="whole" alt="The Duck page of Subchain: spectrum with three bands on top, the volume curve with kick, bass and their overlap below." />
        <Shot view="kick" alt="" className="second" />
      </div>
      <div ref={list}>
        {steps.map((s, i) => (
          <article key={s.view} className={`step ${i === now ? "is-now" : ""}`}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <div className="crop phone-crop" data-view={s.view}>
              <Shot view={s.view} alt={s.alt} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
