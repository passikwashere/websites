"use client";

import { useEffect, useRef, useState } from "react";
import loops from "./loops.json";

const tools = {
  everyKick: { name: "Every kick", text: "Every kick: 134 of 365 loops gain more than 0.5 dB, 59 more than 1 dB" },
  fixPhase: { name: "Fix phase", text: "Fix phase: 30 of 365 loops gain more than 0.5 dB, all others stay as they are or gain less" },
};
type Tool = keyof typeof tools;

function draw(canvas: HTMLCanvasElement, heights: number[]) {
  const box = canvas.getBoundingClientRect(), ratio = Math.min(3, devicePixelRatio || 1), narrow = box.width < 640;
  canvas.width = box.width * ratio;
  canvas.height = box.height * ratio;
  const g = canvas.getContext("2d")!;
  g.scale(ratio, ratio);
  const left = narrow ? 48 : 60, right = box.width - (narrow ? 14 : 28), top = 14, zero = box.height - 34, unit = (zero - top) / 5;
  g.font = `500 13px ${getComputedStyle(canvas).fontFamily}`;
  g.textBaseline = "middle";
  g.textAlign = "right";
  for (let db = 0; db <= 5; db++) {
    g.fillStyle = "#24211c";
    g.fillRect(left, Math.round(zero - db * unit), right - left, 1);
    g.fillStyle = "#b8a584";
    g.fillText(db ? `+${db}` : "0 dB", left - 8, zero - db * unit);
  }
  const step = (right - left) / heights.length;
  heights.forEach((v, i) => {
    g.fillStyle = v > 0.5 ? "#7FB2D6" : v < -0.02 ? "#FF4B2B" : "#8a7a5f";
    g.fillRect(left + i * step, zero - Math.max(0, v) * unit, Math.max(0.6, step * 0.72), Math.max(1.5, Math.abs(v) * unit));
  });
  g.fillStyle = "#b8a584";
  g.textAlign = "left";
  g.fillText("Most gain", left, zero + 22);
  g.textAlign = "right";
  g.fillText("Least gain", right, zero + 22);
}

export default function LoopChart() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const heights = useRef<number[]>(loops.everyKick);
  const [tool, setTool] = useState<Tool>("everyKick");

  useEffect(() => {
    const watcher = new ResizeObserver(() => draw(canvas.current!, heights.current));
    watcher.observe(canvas.current!);
    return () => watcher.disconnect();
  }, []);

  // The bars move from one tool to the other, so the eye can follow the difference.
  useEffect(() => {
    const goal: number[] = loops[tool], from = heights.current, start = performance.now();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = requestAnimationFrame(function move(now) {
      const t = still ? 1 : Math.min(1, Math.max(0, now - start) / 600), part = 1 - (1 - t) ** 3;
      heights.current = goal.map((v, i) => from[i] + (v - from[i]) * part);
      draw(canvas.current!, heights.current);
      if (t < 1) frame = requestAnimationFrame(move);
    });
    return () => cancelAnimationFrame(frame);
  }, [tool]);

  return (
    <div className="chart" data-ui>
      <div className="chart-top">
        <div className="switch" role="group" aria-label="Tool shown in the chart">
          {(Object.keys(tools) as Tool[]).map((t) => (
            <button key={t} type="button" aria-pressed={t === tool} onClick={() => setTool(t)}>
              {tools[t].name}
            </button>
          ))}
        </div>
        <p role="status">{tools[tool].text}</p>
      </div>
      <canvas ref={canvas} role="img" aria-label="Gain of every loop in decibels, sorted from most to least" />
    </div>
  );
}
