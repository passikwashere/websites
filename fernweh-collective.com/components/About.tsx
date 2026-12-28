import Image from "next/image";
import { about, people } from "@/lib/site";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mt-24 grid md:mt-40 md:grid-cols-[5fr_7fr] md:items-end"
    >
      <Image
        src="/images/lake-view.jpg"
        alt="DJ drinking a glass of wine behind the decks on a hill above a lake at dusk"
        width={1326}
        height={2000}
        sizes="(min-width: 768px) 42vw, 85vw"
        className="h-auto w-[85%] md:w-full"
      />
      <div className="px-5 pt-12 md:px-16 md:pt-0 lg:px-24">
        <h2 id="about-title" className="sr-only">
          About
        </h2>
        <div className="max-w-[36ch] space-y-6 text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="mt-12 md:mt-16">
          {people.map((p) => (
            <li key={p.name}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block py-3">
                <span className="display block text-xl decoration-2 underline-offset-8 group-hover:underline lg:text-3xl">
                  {p.name}
                </span>
                <span className="mt-1 block text-tan">{p.role}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
