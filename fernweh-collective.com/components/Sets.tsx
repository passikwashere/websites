import { PlayButton } from "@/components/Player";
import { PASSIK_FROM, YOUTUBE_URL, sets, type NatureSet } from "@/lib/site";

const month = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });

const placeAndDate = (set: NatureSet) =>
  [set.country, month.format(new Date(`${set.released}-01`))].filter(Boolean).join(", ");

function Still({ set, sizes, className }: { set: NatureSet; sizes: string; className?: string }) {
  const frame = set.frame ?? 2;
  const base = `https://img.youtube.com/vi/${set.id}`;
  return (
    // YouTube serves these stills already resized
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${base}/mq${frame}.jpg`}
      srcSet={`${base}/mq${frame}.jpg 320w, ${base}/maxres${frame}.jpg 1280w`}
      sizes={sizes}
      alt=""
      width={1280}
      height={720}
      loading="lazy"
      className={`block aspect-video h-auto w-full bg-line object-cover ${className ?? ""}`}
    />
  );
}

export default function Sets() {
  const recent = sets.filter((s) => s.ep >= PASSIK_FROM);
  const earlier = sets.filter((s) => s.ep < PASSIK_FROM);

  return (
    <section id="sets" aria-labelledby="sets-title" className="pt-20 md:pt-32">
      <div className="px-5 md:px-10">
        <h2 id="sets-title" className="display text-4xl md:text-6xl">
          Trance and techno
        </h2>
        <p className="mt-4 max-w-[50ch] text-tan">Played by PASSIK, since episode {PASSIK_FROM}.</p>
      </div>

      <ul className="mt-10 grid gap-12 md:mt-14 md:grid-cols-12 md:items-end md:gap-6 md:pr-10">
        {recent.map((set, i) => (
          <li key={set.id} className={i % 3 === 0 ? "md:col-span-7" : "px-5 md:col-span-5 md:px-0"}>
            <PlayButton set={set} className="group block w-full text-left">
              <span className="sr-only">Play </span>
              <Still set={set} sizes="(min-width: 768px) 58vw, 100vw" className="transition-opacity group-hover:opacity-80" />
              <span className={`block pt-5 ${i % 3 === 0 ? "px-5 md:pl-10" : ""}`}>
                <span className="display block text-2xl decoration-2 underline-offset-8 group-hover:underline lg:text-4xl">
                  E{set.ep} {set.location}
                </span>
                <span className="mt-2 block text-tan">{placeAndDate(set)}</span>
                <span className="block">Tracks by {set.artists}</span>
              </span>
            </PlayButton>
          </li>
        ))}
      </ul>

      <div className="mt-24 px-5 md:mt-40 md:px-10">
        <h2 className="display text-2xl md:text-4xl">Melancholic dance music</h2>
        <p className="mt-4 max-w-[50ch] text-tan">Played by Manaawa, episodes 1 to {PASSIK_FROM - 1}.</p>

        <ul className="mt-8 border-b border-line md:mt-12">
          {earlier.map((set) => (
            <li key={set.id} className="border-t border-line">
              <PlayButton
                set={set}
                className="group grid w-full grid-cols-[7.5rem_1fr] items-center gap-4 py-3 text-left md:grid-cols-[12rem_1fr_20rem] md:gap-10"
              >
                <Still set={set} sizes="(min-width: 768px) 192px, 120px" className="transition-opacity group-hover:opacity-80" />
                <span className="min-w-0">
                  <span className="sr-only">Play </span>
                  <span className="display block text-[0.95rem] decoration-2 underline-offset-8 [overflow-wrap:anywhere] group-hover:underline md:text-3xl">
                    <span className="text-tan">E{set.ep}</span> {set.location}
                  </span>
                  <span className="mt-1 block text-sm text-tan md:mt-2 md:text-base">{placeAndDate(set)}</span>
                </span>
                <span className="hidden md:block">Tracks by {set.artists}</span>
              </PlayButton>
            </li>
          ))}
        </ul>

        <p className="mt-8">
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-semibold underline underline-offset-8 hover:text-sand"
          >
            Subscribe on YouTube
          </a>
        </p>
      </div>
    </section>
  );
}
