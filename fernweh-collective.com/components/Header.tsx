import Image from "next/image";
import { PlayButton } from "@/components/Player";
import { sets } from "@/lib/site";

const links = [
  { href: "#sets", label: "Sets" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const latest = sets[0];

  return (
    <header className="flex min-h-[100svh] flex-col">
      <nav aria-label="Main" className="flex justify-end gap-6 px-5 pt-3 md:gap-10 md:px-10 md:pt-5">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="flex min-h-11 items-center font-semibold underline-offset-8 hover:underline active:text-sand"
          >
            {l.label}
          </a>
        ))}
      </nav>

      <div className="flex flex-col items-start gap-6 px-5 pb-12 pt-10 md:flex-row md:items-end md:justify-between md:px-10 md:pb-14 md:pt-8">
        <p className="max-w-[24ch] text-2xl leading-snug md:text-3xl">
          DJ sets filmed on glaciers, mountain passes and lake shores.
        </p>
        <PlayButton
          set={latest}
          className="min-h-12 bg-sand px-6 py-3 text-left font-semibold text-ink transition-colors hover:bg-bone active:bg-tan"
        >
          Play E{latest.ep}, {latest.location}
        </PlayButton>
      </div>

      <h1 className="horizon px-5 text-[14.6vw] md:px-10 md:text-[15.2vw]">
        FERNWEH<span className="sr-only"> Collective</span>
      </h1>
      <div className="relative min-h-[320px] flex-1">
        <Image
          src="/images/hero.jpg"
          alt="PASSIK playing a DJ set by a turquoise lake below a glacier in the Swiss Alps"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[47%_72%]"
        />
      </div>
    </header>
  );
}
