// Plays kick and bass in a loop. The bass comes in three bands, each turned down by its own curve, sample by sample.
class Player extends AudioWorkletProcessor {
  constructor() {
    super();
    this.position = 0;
    this.gains = [1, 1, 1];
    this.level = 0;
    this.playing = false;
    this.blocks = 0;
    this.port.onmessage = ({ data }) => {
      if (data.playing && !this.playing) this.position = 0;
      Object.assign(this, data);
    };
  }

  process(_, [output]) {
    if (!this.kick || !this.bass) return true;
    const left = output[0], length = this.kick.length, fade = 1 / (.012 * sampleRate), smooth = 1 - Math.exp(-1 / (.0012 * sampleRate));
    for (let i = 0; i < left.length; i++) {
      this.level = Math.min(1, Math.max(0, this.level + (this.playing ? fade : -fade)));
      const x = (this.position % this.beat) / this.beat;
      let sum = this.kick[this.position];
      for (let b = 0; b < 3; b++) {
        const curve = this.curves?.[b], target = curve ? curve[Math.round(x * (curve.length - 1))] : 1;
        this.gains[b] += smooth * (target - this.gains[b]);
        sum += this.gains[b] * this.bass[b][this.position];
      }
      left[i] = this.level * .72 * sum;
      if (this.level > 0) this.position = (this.position + 1) % length;
    }
    for (let c = 1; c < output.length; c++) output[c].set(left);
    if (this.playing && ++this.blocks % 6 === 0) this.port.postMessage((this.position % this.beat) / this.beat);
    return true;
  }
}
registerProcessor('player', Player);
