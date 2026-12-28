import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import { CONTACT_EMAIL } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-24 md:pt-40">
      <div className="grid gap-10 px-5 pb-16 md:grid-cols-[5fr_7fr] md:px-10 md:pb-24">
        <div>
          <p className="max-w-[24ch] text-xl md:text-2xl">Bookings, collaborations, or a place we should film next?</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-3 inline-block py-2 font-semibold underline underline-offset-8 hover:text-sand"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
        <ContactForm />
      </div>
      <h2 id="contact-title" className="horizon px-5 md:px-10">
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
