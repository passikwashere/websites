"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { NatureSet } from "@/lib/site";

const PlayerContext = createContext<(set: NatureSet) => void>(() => {});

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState<NatureSet | null>(null);
  const play = useCallback((set: NatureSet) => setPlaying(set), []);

  useEffect(() => {
    if (playing) dialog.current?.showModal();
  }, [playing]);

  return (
    <PlayerContext.Provider value={play}>
      {children}
      <dialog
        ref={dialog}
        className="player"
        aria-labelledby="player-title"
        onClose={() => setPlaying(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        {playing && (
          <div className="p-2">
            <div className="flex items-center justify-between gap-6 pb-4">
              <h2 id="player-title" className="display text-lg md:text-3xl">
                E{playing.ep} {playing.location}
              </h2>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="min-h-11 shrink-0 bg-sand px-5 font-semibold text-ink transition-colors hover:bg-bone active:bg-tan"
              >
                Close
              </button>
            </div>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${playing.id}?autoplay=1&rel=0`}
              title={`Fernweh E${playing.ep}, ${playing.location}`}
              width={1280}
              height={720}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              className="block aspect-video h-auto w-full border-0 bg-black"
            />
            <p className="pt-4 text-tan">
              Tracks by {playing.artists}.{" "}
              <a
                href={`https://www.youtube.com/watch?v=${playing.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-2 text-bone underline underline-offset-4 hover:text-sand"
              >
                Open on YouTube
              </a>
            </p>
          </div>
        )}
      </dialog>
    </PlayerContext.Provider>
  );
}

export function PlayButton({
  set,
  className,
  children,
}: {
  set: NatureSet;
  className?: string;
  children: React.ReactNode;
}) {
  const play = useContext(PlayerContext);
  return (
    <button type="button" onClick={() => play(set)} className={className}>
      {children}
    </button>
  );
}
