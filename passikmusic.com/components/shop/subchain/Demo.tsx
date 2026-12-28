"use client";

import { useEffect, useRef } from "react";
import { mountDemo } from "./mountDemo";

export default function Demo() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => mountDemo(root.current!), []);

  return (
    <div className="unit" data-ui ref={root}>
      <div className="glass">
        <div className="glass-top">
          <p className="readout" role="status" />
          <p className="curve-note" />
        </div>
        <div className="bands" role="group" aria-label="Band shown and edited" />
        <div className="stage">
          <canvas aria-hidden="true" />
          <div className="handles" role="group" aria-label="Volume curve of the band" />
        </div>
        <div className="templates" role="group" aria-label="Starting curves" />
      </div>
      <div className="deck">
        <button className="play" type="button" aria-pressed="false">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 3l12 7-12 7z" />
          </svg>
          <span>Play</span>
        </button>
        <div className="switch" role="group" aria-label="Compare">
          <button type="button" data-mode="off">No ducking</button>
          <button type="button" data-mode="one">One band</button>
          <button type="button" data-mode="three">Three bands</button>
        </div>
        <div className="switch" role="group" aria-label="Bass">
          <button type="button" data-bass="rolling">Rolling bass</button>
          <button type="button" data-bass="held">Held bass</button>
        </div>
        <p className="deck-note">
          Drag the points until the red is gone. <span data-gesture>Double-click</span> adds or removes one.
        </p>
      </div>
      <p className="problem" role="alert" hidden />
    </div>
  );
}
