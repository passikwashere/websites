"use client";

import localFont from "next/font/local";
import { useEffect, useRef } from "react";
import { mountDemo } from "./mountDemo";

// The wide Archivo from the plugin's front panel.
const panel = localFont({ src: "../../../app/fonts/Archivo-PanelWide.ttf", variable: "--font-panel", display: "swap" });

/** The Duck page of the plugin, reduced to what works in a browser. No knob without a function. */
export default function Demo() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => mountDemo(root.current!), []);

  return (
    <div className={`unit ${panel.variable}`} data-ui ref={root}>
      <div className="panel-head">
        <p className="nameplate"><strong>Subchain</strong>PASSIK</p>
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
        <div className="glass results">
          <p className="readout" role="status" />
          <p className="curve-note" />
        </div>
      </div>
      <div className="glass">
        <div className="spectrum">
          <canvas aria-hidden="true" />
          <div className="bands" role="group" aria-label="Band shown and edited" />
        </div>
        <div className="stage">
          <canvas aria-hidden="true" />
          <div className="handles" role="group" aria-label="Volume curve of the band" />
        </div>
        <div className="templates" role="group" aria-label="Starting curves" />
      </div>
      <div className="deck">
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
