import { bands, beatSeconds, evaluate, load, lossAbove, measure, tableOf, templates, type BassName, type Collision, type Point, type Sound } from './sound';
import { drawSpectrum, settle, spectrumAt, spectrumOfBeat } from './spectrum';

type Mode = "off" | "one" | "three";
type Place = { x: number; y: number };

/** Brings the demo to life inside its markup (Demo.tsx). Returns the function that takes it down again. */
export function mountDemo(root: HTMLElement) {
  const find = <T extends Element = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const all = (selector: string) => root.querySelectorAll<HTMLElement>(selector);
  const canvas = find<HTMLCanvasElement>('.stage canvas'), spectrum = find<HTMLCanvasElement>('.spectrum canvas'), stage = find('.stage'), handles = find('.handles');
  const playButton = find<HTMLButtonElement>('.play'), readout = find('.readout'), note = find('.curve-note'), problem = find('.problem');
  const font = `500 13px ${getComputedStyle(root).fontFamily}`;
  const leaving = new AbortController(), { signal } = leaving;
  const colours = { kick: '#f3f0e9', bass: '#7fb2d6', line: '#b4daf2', red: '#ff4b2b', grid: '#2b3134', text: '#9aa1a5', glass: '#0b0d0e' };

  // Every band has its own curve. With one band, the low curve moves the whole bass.
  // It starts on the mids: small speakers hardly play the sub, so changing its curve there sounds like nothing.
  const curves = [0, 4, 6].map((i) => ({ points: structuredClone(templates[i].points), chosen: i }));
  let band = 1, mode: Mode = 'three', bass: BassName = 'rolling', playhead = -1, active = -1, hot = -1;
  let shapes: Sound | undefined, results: Collision[] | undefined, sound: Sound | undefined;
  let context: AudioContext | undefined, player: AudioWorkletNode | undefined, isPlaying = false, starting = false;
  let tables: Float32Array[] | null = null, levels: Float32Array | undefined;
  const curveOf = (b: number) => curves[mode === 'one' ? 0 : b];
  const pointsNow = () => curveOf(band).points;

  // ---------------------------------------------------------------- drawing

  let size = { width: 0, height: 0 }, plot = { x: 0, y: 0, w: 1, h: 1 };
  const toScreen = (p: Place) => ({ x: plot.x + p.x * plot.w, y: plot.y + (1 - p.y) * plot.h });

  function resize() {
    const box = stage.getBoundingClientRect(), ratio = Math.min(3, devicePixelRatio || 1), narrow = box.width < 640;
    size = { width: box.width, height: box.height };
    canvas.width = Math.round(box.width * ratio);
    canvas.height = Math.round(box.height * ratio);
    canvas.getContext('2d')!.setTransform(ratio, 0, 0, ratio, 0, 0);
    const left = narrow ? 20 : 60;
    plot = { x: left, y: 24, w: box.width - left - (narrow ? 20 : 28), h: box.height - 58 };
    placeHandles();
    draw();
    drawBands();
  }

  /** The names stand above the spectrum. On a phone they need two lines. */
  const drawBands = () => drawSpectrum(spectrum, levels, shapes?.rate ?? 44100, band, font, size.width < 640 ? 58 : 38);

  function draw() {
    const g = canvas.getContext('2d')!, { x, y, w, h } = plot, bottom = y + h, narrow = size.width < 640;
    g.fillStyle = colours.glass;
    g.fillRect(0, 0, size.width, size.height);

    g.fillStyle = colours.grid;
    for (let i = 0; i <= 4; i++) g.fillRect(Math.round(x + w * i / 4), y, 1, h);
    for (const v of [0, .5, 1]) g.fillRect(x, Math.round(y + h * v), w, 1);
    g.font = font;
    g.fillStyle = colours.text;
    g.textBaseline = 'middle';
    if (!narrow) {
      g.textAlign = 'right';
      for (const v of [1, .5, 0]) g.fillText(`${v * 100} %`, x - 10, y + h * (1 - v));
    }
    for (let i = 0; i <= 4; i++) {
      g.textAlign = i === 0 ? 'left' : i === 4 ? 'right' : 'center';
      g.fillText(i === 0 ? 'Kick' : i === 4 ? 'Next kick' : `${i}/4`, x + w * i / 4, bottom + 18);
    }

    const points = pointsNow(), on = mode !== 'off', result = results?.[band];
    const shape = (levels: Float32Array) => {
      const path = new Path2D(), n = levels.length;
      path.moveTo(x, bottom);
      levels.forEach((v, i) => path.lineTo(x + (i + .5) * w / n, bottom - Math.min(1, Math.sqrt(v)) * h));
      path.lineTo(x + w, bottom);
      path.closePath();
      return path;
    };
    const fill = (path: Path2D, colour: string, alpha: number) => { g.globalAlpha = alpha; g.fillStyle = colour; g.fill(path); g.globalAlpha = 1; };
    if (result) {
      const kick = shape(result.kick);
      fill(shape(result.bass), colours.bass, .42);
      fill(kick, colours.kick, .17);
      fill(shape(result.both), colours.red, 1);
      g.strokeStyle = colours.kick; g.globalAlpha = .8; g.lineWidth = 1.4; g.stroke(kick); g.globalAlpha = 1;
    }

    const curve = new Path2D();
    for (let i = 0; i <= w; i += 1) { const v = evaluate(points, i / w), py = bottom - v * h; if (i) curve.lineTo(x + i, py); else curve.moveTo(x, py); }
    g.lineJoin = 'round';
    g.strokeStyle = colours.line;
    // The same soft light around the line as in the plugin.
    for (const width of on ? [13, 9, 6] : []) { g.globalAlpha = .06; g.lineWidth = width; g.stroke(curve); }
    g.globalAlpha = on ? 1 : .35;
    g.lineWidth = 3; g.stroke(curve);
    points.forEach((p, i) => {
      const at = toScreen(p), big = i === active || i === hot;
      g.beginPath(); g.arc(at.x, at.y, big ? 12 : 9, 0, 7);
      g.fillStyle = colours.glass; g.fill();
      g.beginPath(); g.arc(at.x, at.y, big ? 9 : 6, 0, 7);
      g.fillStyle = colours.line; g.fill();
    });
    g.globalAlpha = 1;

    if (playhead >= 0) { g.fillStyle = colours.kick; g.fillRect(x + playhead * w - .75, y, 1.5, h); }
  }

  // ---------------------------------------------------------------- state

  const thumbnail = (points: Point[]) => Array.from({ length: 49 }, (_, k) => `${k ? 'L' : 'M'}${(2 + k / 48 * 56).toFixed(1)} ${(26 - evaluate(points, k / 48) * 22).toFixed(1)}`).join('');

  function update() {
    const open = bands.map((_, b) => tableOf(curveOf(b).points)), on = mode !== 'off';
    tables = on ? open : null;
    const loaded = shapes;
    if (loaded) {
      results = bands.map((_, b) => measure(loaded, bass, on ? open[b] : null, b));
      const ms = Math.round(results[band].milliseconds), loss = lossAbove(loaded, bass, open).toFixed(1);
      if (playhead < 0) levels = spectrumOfBeat(loaded, bass, tables);
      readout.textContent = ms === 0 ? `${bands[band].name} band: no collision left` : `${bands[band].name} band: colliding for ${ms} ms per beat`;
      readout.classList.toggle('is-red', ms > 0);
      note.textContent = !on ? 'The bass plays without a curve'
        : mode === 'one' ? `One curve for the whole bass: above 150 Hz it loses ${loss} dB`
        : `Each band has its own curve: above 150 Hz the bass loses ${loss} dB`;
    }
    player?.port.postMessage({ curves: tables, ...(sound && { bass: sound[bass] }) });
    all('.templates button').forEach((b, i) => b.setAttribute('aria-pressed', `${on && i === curveOf(band).chosen}`));
    all('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', `${b.dataset.mode === mode}`));
    all('[data-bass]').forEach((b) => b.setAttribute('aria-pressed', `${b.dataset.bass === bass}`));
    all('.bands button').forEach((b, i) => {
      b.setAttribute('aria-pressed', `${i === band}`);
      const ms = results ? Math.round(results[i].milliseconds) : 0, state = b.querySelector('.band-state')!;
      state.textContent = !results ? '' : ms ? `${ms} ms red` : 'clear';
      state.classList.toggle('is-red', ms > 0);
    });
    placeHandles();
    draw();
    drawBands();
  }

  function edited() {
    curveOf(band).chosen = -1;
    if (mode === 'off') mode = 'three';
    update();
  }

  function movePoint(i: number, x: number, y: number) {
    const points = pointsNow(), p = points[i], inner = i > 0 && i < points.length - 1;
    p.y = Math.min(1, Math.max(0, y));
    if (inner) p.x = Math.min(points[i + 1].x, Math.max(points[i - 1].x, x));
    edited();
  }

  function addPoint(x: number, y: number) {
    const points = pointsNow();
    if (points.length >= 16) return -1;
    let i = 0;
    while (i < points.length - 2 && points[i + 1].x <= x) i++;
    points.splice(i + 1, 0, { ...points[i], x, y });
    return i + 1;
  }

  function removePoint(i: number) {
    const points = pointsNow();
    if (i <= 0 || i >= points.length - 1) return;
    points.splice(i, 1);
    active = hot = -1;
    edited();
  }

  // ---------------------------------------------------------------- mouse and touch

  const position = (e: { clientX: number; clientY: number }) => { const b = canvas.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  function nearest(at: Place, reach: number) {
    let best = reach, found = -1;
    pointsNow().forEach((p, i) => { const s = toScreen(p), d = Math.hypot(s.x - at.x, s.y - at.y); if (d < best) { best = d; found = i; } });
    return found;
  }
  const toCurve = (at: Place) => ({ x: (at.x - plot.x) / plot.w, y: 1 - (at.y - plot.y) / plot.h });

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    active = nearest(position(e), e.pointerType === 'touch' ? 34 : 18);
    if (active < 0) return;
    try { canvas.setPointerCapture(e.pointerId); } catch { /* the pointer is gone already */ }
    draw();
  }, { signal });
  canvas.addEventListener('pointermove', (e) => {
    if (active >= 0) { const c = toCurve(position(e)); movePoint(active, c.x, c.y); return; }
    const over = nearest(position(e), 18);
    if (over !== hot) { hot = over; canvas.style.cursor = hot >= 0 ? 'grab' : 'default'; draw(); }
  }, { signal });
  const release = () => { if (active >= 0) { active = -1; draw(); } };
  canvas.addEventListener('pointerup', release, { signal });
  canvas.addEventListener('pointercancel', release, { signal });
  canvas.addEventListener('pointerleave', () => { hot = -1; draw(); }, { signal });
  // On a phone the page still scrolls over the display, except when a finger lands on a point.
  canvas.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    if (e.touches.length === 1 && nearest(position(t), 34) >= 0) e.preventDefault();
  }, { passive: false, signal });
  canvas.addEventListener('dblclick', (e) => {
    const at = position(e), over = nearest(at, 18);
    if (over >= 0) return removePoint(over);
    const c = toCurve(at);
    if (c.x > 0 && c.x < 1 && c.y >= -.05 && c.y <= 1.05 && addPoint(c.x, Math.min(1, Math.max(0, c.y))) >= 0) edited();
  }, { signal });

  // ---------------------------------------------------------------- keyboard

  // Every point is also a real button, so the curve can be edited with the arrow keys.
  function placeHandles() {
    const points = pointsNow();
    while (handles.children.length > points.length) handles.lastChild!.remove();
    while (handles.children.length < points.length) {
      const b = document.createElement('button');
      b.type = 'button';
      handles.append(b);
    }
    points.forEach((p, i) => {
      const b = handles.children[i] as HTMLElement, s = toScreen(p);
      b.style.transform = `translate(${s.x - 14}px, ${s.y - 14}px)`;
      b.setAttribute('aria-label', `${bands[band].name} band, curve point ${i + 1} of ${points.length}: ${Math.round(p.x * 100)} % of the beat, bass at ${Math.round(p.y * 100)} %. Arrow keys move it.`);
    });
  }
  handles.addEventListener('keydown', (e) => {
    const i = [...handles.children].indexOf(document.activeElement!), step = e.shiftKey ? .1 : .02, points = pointsNow();
    if (i < 0) return;
    const moves: Record<string, number[]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    const move = moves[e.key];
    if (move) { e.preventDefault(); movePoint(i, points[i].x + move[0], points[i].y + move[1]); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); removePoint(i); (handles.children[Math.min(i, points.length - 1)] as HTMLElement).focus(); }
  }, { signal });

  // ---------------------------------------------------------------- sound

  function setPlaying(value: boolean) {
    isPlaying = value;
    playButton.setAttribute('aria-pressed', `${value}`);
    playButton.querySelector('span')!.textContent = value ? 'Stop' : 'Play';
    playButton.querySelector('path')!.setAttribute('d', value ? 'M4 4h12v12H4z' : 'M5 3l12 7-12 7z');
    if (!value) {
      playhead = -1;
      if (shapes) levels = spectrumOfBeat(shapes, bass, tables);
      draw();
      drawBands();
    }
    player?.port.postMessage({ playing: value });
  }

  async function start() {
    if (starting || !shapes) return;
    starting = true;
    problem.hidden = true;
    playButton.setAttribute('aria-busy', 'true');
    try {
      if (!player || !context) {
        const fresh = new AudioContext({ latencyHint: 'interactive' });
        context = fresh;
        await fresh.audioWorklet.addModule('/shop/subchain/player.worklet.js');
        sound = fresh.sampleRate === shapes.rate ? shapes : await load(fresh);
        player = new AudioWorkletNode(fresh, 'player', { numberOfInputs: 0, outputChannelCount: [2] });
        player.port.onmessage = ({ data }) => {
          if (!isPlaying || !shapes) return;
          playhead = (data - (fresh.outputLatency || 0) / beatSeconds % 1 + 1) % 1;
          const now = spectrumAt(shapes, bass, tables, playhead);
          levels = levels ? settle(levels, now) : now;
          requestAnimationFrame(() => { draw(); drawBands(); });
        };
        player.connect(fresh.destination);
        player.port.postMessage({ kick: sound.kick, beat: sound.beat });
        update();
      }
      await context.resume();
      setPlaying(true);
    } catch (error) {
      console.error(error);
      problem.textContent = 'This browser could not start the sound. The display still works. A current version of Safari, Chrome or Firefox plays it.';
      problem.hidden = false;
    }
    playButton.removeAttribute('aria-busy');
    starting = false;
  }

  playButton.addEventListener('click', () => (isPlaying ? setPlaying(false) : start()), { signal });
  document.addEventListener('visibilitychange', () => { if (document.hidden && isPlaying) setPlaying(false); }, { signal });
  all('[data-mode]').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.mode as Mode; active = hot = -1; update(); }, { signal }));
  all('[data-bass]').forEach((b) => b.addEventListener('click', () => { bass = b.dataset.bass as BassName; update(); }, { signal }));

  const button = (html: string, act: () => void) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = html;
    b.addEventListener('click', act);
    return b;
  };
  find('.bands').replaceChildren(...bands.map(({ name, range }, i) => button(
    `<span class="band-name">${name}</span> <span class="sr-only">${range}</span> <span class="band-state"></span>`,
    () => { band = i; active = hot = -1; update(); })));
  find('.templates').replaceChildren(...templates.map((t, i) => {
    const b = button(`<svg viewBox="0 0 60 28" aria-hidden="true"><path d="${thumbnail(t.points)}"/></svg><span>${t.name}</span>`, () => {
      Object.assign(curveOf(band), { points: structuredClone(t.points), chosen: i });
      if (mode === 'off') mode = 'three';
      update();
    });
    b.title = t.text;
    return b;
  }));

  if (matchMedia('(pointer: coarse)').matches) find('[data-gesture]').textContent = 'Double-tap';
  update();
  const watcher = new ResizeObserver(resize);
  watcher.observe(stage);
  document.fonts?.ready.then(() => { draw(); drawBands(); });

  readout.textContent = 'Loading the kick and the bass';
  playButton.disabled = true;
  load(new OfflineAudioContext(1, 1, 44100)).then((loaded) => {
    if (signal.aborted) return;
    shapes = loaded;
    playButton.disabled = false;
    update();
  }).catch((error) => {
    if (signal.aborted) return;
    console.error(error);
    readout.textContent = '';
    problem.textContent = 'The kick and the bass could not be loaded, so the demo stays silent. Reload the page to try again.';
    problem.hidden = false;
  });

  return () => {
    leaving.abort();
    watcher.disconnect();
    context?.close();
    handles.replaceChildren();
  };
}
