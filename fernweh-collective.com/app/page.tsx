import About from "@/components/About";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import { PlayerProvider } from "@/components/Player";
import Sets from "@/components/Sets";
import { YOUTUBE_URL } from "@/lib/site";

export default function Home() {
  return (
    <PlayerProvider>
      <Header />
      <main>
        <Sets />
        <About />
        <Contact />
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-x-8 px-5 py-6 text-tan md:px-10">
        <p>© {new Date().getFullYear()} Fernweh Collective</p>
        <a
          href={YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center underline underline-offset-4 hover:text-bone"
        >
          YouTube
        </a>
      </footer>
    </PlayerProvider>
  );
}
