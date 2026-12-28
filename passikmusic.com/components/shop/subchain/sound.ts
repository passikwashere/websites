// The browser version of the Duck page: curves, sounds, three bands and the measurement of the collision.

export interface Point {
  x: number;
  y: number;
  bend: number;
  s: boolean;
}
export type BassName = "rolling" | "held";
interface Outlined {
  rate: number;
  beat: number;
  length: number;
}
export interface Sound extends Outlined, Record<BassName, Float32Array[]> {
  kick: Float32Array;
  kickOutlines: Float32Array[];
}
export interface Collision {
  kick: Float32Array;
  bass: Float32Array;
  both: Float32Array;
  milliseconds: number;
}

export const bpm = 146;
export const beats = 4;
export const beatSeconds = 60 / bpm;

// The same splits as in a fresh Subchain.
export const bands = [
  { name: 'Low', range: 'below 150\u00a0Hz' },
  { name: 'Mid', range: '150\u00a0Hz to 2.5\u00a0kHz' },
  { name: 'High', range: 'above 2.5\u00a0kHz' },
];
export const splits = [150, 2500];

// The twelve starting curves of the plugin: [position, volume, bend, S-shape].
const shapes: [string, string, [number, number, number?, number?][]][] = [
  ['Offbeat', 'Clean offbeat, silent under the kick', [[0, 0], [.15, 0, .75], [.5, 1], [.89, 1, .35, 1], [.985, 0], [1, 0]]],
  ['Early', 'Offbeat that opens sooner', [[0, 0], [.08, 0, .7], [.36, 1], [.9, 1, .35, 1], [.985, 0], [1, 0]]],
  ['Late', 'Offbeat for long kicks', [[0, 0], [.28, 0, .75], [.64, 1], [.9, 1, .35, 1], [.985, 0], [1, 0]]],
  ['Hard', 'Closed for half a beat, then fully open', [[0, 0], [.47, 0, .3, 1], [.5, 1], [.94, 1, .3, 1], [.985, 0], [1, 0]]],
  ['Rolling', 'Rolling bass: only the first 1/16 closes', [[0, 0], [.19, 0, .3, 1], [.25, 1], [.95, 1, .3, 1], [.99, 0], [1, 0]]],
  ['House', 'Smooth and round', [[0, 0], [.06, 0, .3, 1], [.55, 1], [.92, 1, .35, 1], [.985, 0], [1, 0]]],
  ['Techno', 'Short and tight', [[0, 0], [.12, 0, .35, 1], [.34, 1], [.95, 1, .3, 1], [.99, 0], [1, 0]]],
  ['Trance', 'Long swell into the offbeat', [[0, 0], [.1, 0, .22, 1], [.7, 1], [.9, 1, .35, 1], [.985, 0], [1, 0]]],
  ['Pump', 'Big audible pumping', [[0, 0, .3], [.82, 1], [.93, 1, .35, 1], [.99, 0], [1, 0]]],
  ['Sub', 'For sub bass: slow, click-free', [[0, 0], [.3, 0, .2, 1], [.75, 1], [.84, 1, .2, 1], [.98, 0], [1, 0]]],
  ['Classic', 'Compressor style, no fade at the end', [[0, 0, -.35], [.65, 1], [1, 1]]],
  ['Gentle', 'Half depth for pads and leads', [[0, .45], [.08, .45, .3, 1], [.6, 1], [.9, 1, .3, 1], [.985, .45], [1, .45]]],
];
export const templates: { name: string; text: string; points: Point[] }[] = shapes.map(([name, text, points]) => ({ name, text, points: points.map(([x, y, bend = 0, s = 0]) => ({ x, y, bend, s: !!s })) }));

const bent = (t: number, bend: number) => {
  const k = bend * 7;
  return Math.abs(k) < .01 ? t : (Math.exp(k * t) - 1) / (Math.exp(k) - 1);
};

/** Same maths as Curve::evaluate in the plugin. */
export function evaluate(points: Point[], x: number) {
  if (x >= 1) return points[points.length - 1].y;
  let i = 0;
  while (i < points.length - 2 && points[i + 1].x <= x) i++;
  const a = points[i], b = points[i + 1], width = b.x - a.x;
  if (width < 1e-6) return b.y;
  const t = Math.min(1, Math.max(0, (x - a.x) / width));
  const shape = !a.s ? bent(t, a.bend) : t < .5 ? .5 * bent(2 * t, a.bend) : 1 - .5 * bent(2 - 2 * t, a.bend);
  return a.y + (b.y - a.y) * shape;
}

export const tableOf = (points: Point[], size = 2048) => Float32Array.from({ length: size + 1 }, (_, i) => evaluate(points, i / size));

const files: Record<string, Promise<ArrayBuffer>> = {};
const file = (name: string) => (files[name] ??= fetch(`/shop/subchain/${name}.wav`).then((r) => {
  if (!r.ok) throw new Error(`${name}.wav: ${r.status}`);
  return r.arrayBuffer();
}).catch((error) => { delete files[name]; throw error; }));

/** Fourth-order Linkwitz-Riley filter, as in the plugin. Runs through the loop twice, so the seam is settled. */
function filtered(signal: Float32Array, type: "low" | "high", hz: number, rate: number) {
  const w = 2 * Math.PI * hz / rate, cos = Math.cos(w), alpha = Math.sin(w) / Math.SQRT2, a0 = 1 + alpha;
  const b1 = (type === 'low' ? 1 - cos : -1 - cos) / a0, b0 = Math.abs(b1) / 2, a1 = -2 * cos / a0, a2 = (1 - alpha) / a0;
  let out = signal;
  for (let stage = 0; stage < 2; stage++) {
    const input = out;
    let s1 = 0, s2 = 0;
    out = new Float32Array(input.length);
    for (let pass = 0; pass < 2; pass++)
      for (let i = 0; i < input.length; i++) {
        const x = input[i], y = b0 * x + s1;
        s1 = b1 * x - a1 * y + s2;
        s2 = b0 * x - a2 * y;
        out[i] = y;
      }
  }
  return out;
}

function split(signal: Float32Array, rate: number) {
  const rest = filtered(signal, 'high', splits[0], rate);
  return [filtered(signal, 'low', splits[0], rate), filtered(rest, 'low', splits[1], rate), filtered(rest, 'high', splits[1], rate)];
}

/** Four beats of the kick and both basses, at the rate of the given audio context. */
export async function load(context: BaseAudioContext): Promise<Sound> {
  const [hit, rolling, held] = await Promise.all(['kick', 'bass-rolling', 'bass-held'].map(async (name) =>
    (await context.decodeAudioData((await file(name)).slice(0))).getChannelData(0)));
  const rate = context.sampleRate, beat = beatSeconds * rate, length = Math.round(beat * beats);
  const kick = new Float32Array(length);
  for (let b = 0; b < beats; b++) {
    const start = Math.round(b * beat);
    for (let i = 0; i < hit.length && start + i < length; i++) kick[start + i] += hit[i];
  }
  const fit = (bass: Float32Array) => { const out = new Float32Array(length); out.set(bass.subarray(0, length)); return out; };
  const kickOutlines = split(kick, rate).map((signal, band) => outline(signal, null, { rate, beat, length }, band));
  return { rate, beat, length, kick, kickOutlines, rolling: split(fit(rolling), rate), held: split(fit(held), rate) };
}

const columns = 360;

/** Loudness over one beat: the highest of all beats in every column. */
function outline(signal: Float32Array, gains: Float32Array | null, sound: Outlined, band: number) {
  const peaks = new Float32Array(columns);
  for (let i = 0; i < sound.length; i++) {
    const x = i / sound.beat % 1, v = Math.abs(signal[i]) * (gains ? gains[Math.round(x * (gains.length - 1))] : 1), column = Math.floor(x * columns);
    if (v > peaks[column]) peaks[column] = v;
  }
  // A wave has gaps between its peaks. Bridge them, then soften. In the sub that is half a cycle, above it
  // a whole one. The window ends at the edges of the beat, because the next kick must not show before it starts.
  const reach = Math.round((band ? .0105 : .0055) / beatSeconds * columns);
  const window = (array: Float32Array, i: number) => array.subarray(Math.max(0, i - reach), i + reach + 1);
  const bridged = peaks.map((_, i) => Math.max(...window(peaks, i)));
  return bridged.map((_, i) => { const w = window(bridged, i); return w.reduce((sum, v) => sum + v, 0) / w.length; });
}

/** The plugin's rule: a collision is where both are within 30 dB of their own peak. */
export function measure(sound: Sound, bass: BassName, gains: Float32Array | null, band: number): Collision {
  const kick = sound.kickOutlines[band], open = outline(sound[bass][band], null, sound, band), low = gains ? outline(sound[bass][band], gains, sound, band) : open;
  const floor = (levels: Float32Array) => Math.max(...levels) * 10 ** (-30 / 20);
  const kickFloor = floor(kick), bassFloor = floor(low);
  const both = kick.map((k, i) => (k > kickFloor && low[i] > bassFloor ? Math.min(k, low[i]) : 0));
  const milliseconds = both.reduce((n, v) => n + (v > 0 ? 1 : 0), 0) / columns * beatSeconds * 1000;
  return { kick, bass: low, both, milliseconds };
}

/** How much level the bass loses above the low band, in decibels. */
export function lossAbove(sound: Sound, bass: BassName, tables: Float32Array[]) {
  let open = 0, ducked = 0;
  const [, mid, high] = sound[bass], at = (table: Float32Array, i: number) => table[Math.round(i / sound.beat % 1 * (table.length - 1))];
  for (let i = 0; i < sound.length; i++) {
    open += (mid[i] + high[i]) ** 2;
    ducked += (mid[i] * at(tables[1], i) + high[i] * at(tables[2], i)) ** 2;
  }
  return -10 * Math.log10(Math.max(1e-9, ducked / open));
}
