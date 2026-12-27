import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <h1 className="hero-name text-ink">PASSIK</h1>
      <div className="hero-photo">
        <div className="absolute inset-0 grain-photo">
          <Image
            src="/images/hero-stage.jpg"
            alt="PASSIK on stage in front of a festival crowd"
            fill
            priority
            sizes="100vw"
            className="tone object-cover object-[50%_30%]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 via-35% to-transparent to-70%" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/80 to-transparent" />

        <span aria-hidden="true" className="hero-name text-bone">
          PASSIK
        </span>
      </div>
    </section>
  );
}
