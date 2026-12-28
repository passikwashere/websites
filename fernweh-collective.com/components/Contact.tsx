import Image from "next/image";
import { CONTACT_EMAIL } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-24 md:pt-40">
      <div className="px-5 pb-12 md:px-10 md:pb-16">
        <p className="max-w-[34ch] text-xl md:text-2xl">Bookings, collaborations, or a place we should film next:</p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-3 inline-block py-2 text-xl font-semibold underline underline-offset-8 hover:text-sand md:text-3xl"
        >
          {CONTACT_EMAIL}
        </a>
      </div>
      <h2 id="contact-title" className="horizon px-5 text-[14.6vw] md:px-10 md:text-[15.2vw]">
        CONTACT
      </h2>
      <Image
        src="/images/sunset-duo.jpg"
        alt="Two men behind the DJ decks with the sun setting behind them"
        width={2400}
        height={1591}
        sizes="100vw"
        className="aspect-[4/5] h-auto w-full object-cover object-[38%_50%] md:aspect-[2/1] md:object-[50%_70%]"
      />
    </section>
  );
}
