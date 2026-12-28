// The spectrum above the curve, measured from the ducked bass like the one in the plugin.
import { bands, splits, type BassName, type Sound } from "./sound";

const size = 4096;
const lowest = 20;
const decades = Math.log(1000);   // 20 Hz to 20 kHz
const hann = Float32Array.from({ length: size }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / size));

/** Where a frequency sits across the display, from 0 to 1. */
export const across = (hz: number) => Math.log(hz / lowest) / decades;

/** Decibels per frequency bin. The transform works in place on a power of two. */
function transform(re: Float32Array): Float32Array {
  const im = new Float32Array(size);
  for (let i = 1, j = 0; i < size; i++) {
    let bit = size >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) [re[i], re[j]] = [re[j], re[i]];
  }
  for (let half = 1; half < size; half *= 2) {
    const stepRe = Math.cos(Math.PI / half), stepIm = -Math.sin(Math.PI / half);
    for (let start = 0; start < size; start += 2 * half) {
      let wRe = 1, wIm = 0;
      for (let a = start; a < start + half; a++) {
        const b = a + half, r = re[b] * wRe - im[b] * wIm, m = re[b] * wIm + im[b] * wRe;
        re[b] = re[a] - r; im[b] = im[a] - m;
        re[a] += r; im[a] += m;
        const next = wRe * stepRe - wIm * stepIm;
        wIm = wRe * stepIm + wIm * stepRe;
        wRe = next;
      }
    }
  }
  return Float32Array.from({ length: size / 2 }, (_, k) => 20 * Math.log10(Math.max(1e-5, (Math.hypot(re[k], im[k]) * 4) / size)));
}

/** The bass that has just been played at this position of the beat. */
export function spectrumAt(sound: Sound, bass: BassName, tables: Float32Array[] | null, position: number) {
  const signal = new Float32Array(size), end = Math.round((1 + position) * sound.beat);
  for (let i = 0; i < size; i++) {
    const at = (end - size + i + sound.length) % sound.length, x = (at / sound.beat) % 1;
    let sum = 0;
    for (let b = 0; b < bands.length; b++) sum += sound[bass][b][at] * (tables ? tables[b][Math.round(x * (tables[b].length - 1))] : 1);
    signal[i] = sum * hann[i];
  }
  return transform(signal);
}

/** The loudest of the whole beat, for the display at rest. */
export function spectrumOfBeat(sound: Sound, bass: BassName, tables: Float32Array[] | null) {
  const frames = Array.from({ length: 8 }, (_, i) => spectrumAt(sound, bass, tables, i / 8));
  return frames[0].map((_, k) => Math.max(...frames.map((f) => f[k])));
}

/** Falls slowly, so single notes stay readable. */
export const settle = (before: Float32Array, now: Float32Array) => now.map((v, k) => Math.max(v, before[k] - 1.2));

const marks: [number, string][] = [[50, "50"], [100, "100"], [500, "500"], [1000, "1k"], [5000, "5k"], [10000, "10k"]];

export function drawSpectrum(canvas: HTMLCanvasElement, levels: Float32Array | undefined, rate: number, selected: number, font: string, top: number) {
  const ratio = Math.min(3, devicePixelRatio || 1), w = canvas.clientWidth, h = canvas.clientHeight, g = canvas.getContext("2d")!;
  if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
  }
  g.setTransform(ratio, 0, 0, ratio, 0, 0);
  g.clearRect(0, 0, w, h);
  const bottom = h - 24, edges = [0, ...splits.map((hz) => across(hz) * w), w];
  g.fillStyle = "#181c1e";
  g.fillRect(edges[selected], 0, edges[selected + 1] - edges[selected], bottom);

  if (levels) {
    const shape = new Path2D();
    shape.moveTo(0, bottom);
    for (let x = 0; x <= w; x += 1.5) {
      const bin = (px: number) => (lowest * Math.exp((px / w) * decades) * size) / rate;
      const from = Math.min(levels.length - 2, bin(x)), to = Math.min(levels.length - 1, bin(x + 1.5)), first = Math.floor(from);
      let db = levels[first] + (from - first) * (levels[first + 1] - levels[first]);
      for (let k = first + 1; k <= to; k++) db = Math.max(db, levels[k]);
      shape.lineTo(x, bottom - Math.min(1, Math.max(0, (db + 84) / 84)) * (bottom - top));
    }
    shape.lineTo(w, bottom);
    shape.closePath();
    bands.forEach((_, b) => {
      g.save();
      g.beginPath();
      g.rect(edges[b], 0, edges[b + 1] - edges[b], bottom);
      g.clip();
      g.globalAlpha = b === selected ? 0.75 : 0.45;
      g.fillStyle = b === selected ? "#7fb2d6" : "#7d8488";
      g.fill(shape);
      g.restore();
    });
  }

  g.font = font;
  g.textAlign = "center";
  g.textBaseline = "middle";
  const cuts = edges.slice(1, -1);
  g.fillStyle = "#9aa1a5";
  for (const [hz, label] of marks) {
    const x = across(hz) * w;
    if (cuts.every((cut) => Math.abs(cut - x) > 44)) g.fillText(label, x, h - 11);
  }
  g.fillStyle = "#f3f0e9";
  cuts.forEach((x, i) => {
    g.fillRect(x - 0.7, 0, 1.4, bottom);
    g.fillText(i ? "2.5 kHz" : "150 Hz", x, h - 11);
  });
}
