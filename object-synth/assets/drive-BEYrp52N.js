// Distortion: one drive control from gentle saturation to fuzz and wavefolding.
// The shaper runs 4x oversampled (8th-order Butterworth up/down filters) so
// heavy fuzz and folding stay clean of aliasing. A DC blocker follows the
// shaper because bias (asymmetry) adds DC.

const OS = 4;
// 8th-order Butterworth as four biquads (pole-pair Qs)
const BQ = [0.5098, 0.6013, 0.9000, 2.5629];

function lowpassCoefs(fcNorm, q) {
  const w = 2 * Math.PI * fcNorm, cw = Math.cos(w), al = Math.sin(w) / (2 * q);
  const a0 = 1 + al;
  return { b0: (1 - cw) / 2 / a0, b1: (1 - cw) / a0, b2: (1 - cw) / 2 / a0, a1: (-2 * cw) / a0, a2: (1 - al) / a0 };
}

class Cascade {
  constructor(fcNorm) {
    this.c = BQ.map((q) => lowpassCoefs(fcNorm, q));
    this.z = new Float64Array(BQ.length * 2);
  }
  run(x) {
    const c = this.c, z = this.z;
    for (let k = 0; k < c.length; k++) {
      const s = c[k], j = 2 * k;
      const y = s.b0 * x + z[j];
      z[j] = s.b1 * x - s.a1 * y + z[j + 1];
      z[j + 1] = s.b2 * x - s.a2 * y;
      x = y;
    }
    return x;
  }
}

const HALF_PI = Math.PI / 2;

// shapers: u is the driven, biased input
const SHAPE = {
  // tape-like symmetric saturation (odd harmonics)
  soft: (u) => Math.tanh(u),
  // asymmetric: the negative side clips earlier and harder (even harmonics)
  tube: (u) => (u > 0 ? Math.tanh(u) : 0.6 * Math.tanh(u / 0.6)),
  // near-hard clipping with extra gain
  fuzz: (u) => { u *= 4; const a = Math.abs(u); return u / Math.pow(1 + a * a * a * a * a * a * a * a, 0.125); },
  // sine wavefolder: past full scale the wave folds back on itself
  fold: (u) => Math.sin(HALF_PI * u),
  // full-wave rectifier into a soft clip: octave-up fuzz
  rectify: (u) => Math.tanh(2 * Math.abs(u) - 0.5),
};

class Drive extends AudioWorkletProcessor {
  constructor() {
    super();
    this.on = false; this.type = 'soft';
    this.g = 1; this.gT = 1;         // drive gain (current, target)
    this.bias = 0; this.biasT = 0;
    this.mix = 1; this.mixT = 1;
    this.out = 1; this.outT = 1;
    const fc = 0.45 / OS;
    this.up = [new Cascade(fc), new Cascade(fc)];
    this.down = [new Cascade(fc), new Cascade(fc)];
    this.dcx = [0, 0]; this.dcy = [0, 0];
    this.dcR = 1 - (2 * Math.PI * 12) / sampleRate;
    this.port.onmessage = (e) => {
      const d = e.data;
      this.on = !!d.on;
      this.type = SHAPE[d.type] ? d.type : 'soft';
      this.gT = Math.pow(10, d.drive / 20);
      this.biasT = d.bias;
      this.mixT = d.mix;
      // rough level compensation so turning up drive does not just make it louder
      const comp = d.type === 'fold' || d.type === 'rectify' ? -0.25 * d.drive : d.type === 'fuzz' ? -0.5 * d.drive - 2 : -0.5 * d.drive;
      this.outT = Math.pow(10, (d.out + comp) / 20);
    };
  }

  process(inputs, outputs) {
    const inp = inputs[0], out = outputs[0];
    const n = out[0].length;
    if (!inp || inp.length === 0) { for (const ch of out) ch.fill(0); return true; }
    if (!this.on) {
      for (let c = 0; c < out.length; c++) out[c].set(inp[Math.min(c, inp.length - 1)]);
      return true;
    }
    const shape = SHAPE[this.type];
    // per-block linear ramps (no zipper noise while dragging sliders)
    const g0 = this.g, dg = (this.gT - g0) / n;
    const b0 = this.bias, db = (this.biasT - b0) / n;
    const m0 = this.mix, dm = (this.mixT - m0) / n;
    const o0 = this.out, dO = (this.outT - o0) / n;
    for (let c = 0; c < out.length; c++) {
      const x = inp[Math.min(c, inp.length - 1)], y = out[c];
      const up = this.up[c], down = this.down[c];
      let dcx = this.dcx[c], dcy = this.dcy[c];
      const R = this.dcR;
      for (let i = 0; i < n; i++) {
        const g = g0 + dg * i, bias = b0 + db * i;
        const bOff = shape(bias); // keep silence silent before the DC blocker
        let acc = 0;
        for (let k = 0; k < OS; k++) {
          const s = up.run(k === 0 ? x[i] * OS : 0);
          acc = down.run(shape(s * g + bias) - bOff);
        }
        // DC blocker
        const w = acc - dcx + R * dcy;
        dcx = acc; dcy = w;
        const mix = m0 + dm * i;
        y[i] = (w * mix * (o0 + dO * i)) + x[i] * (1 - mix);
      }
      this.dcx[c] = dcx; this.dcy[c] = dcy;
    }
    this.g = this.gT; this.bias = this.biasT; this.mix = this.mixT; this.out = this.outT;
    return true;
  }
}

registerProcessor('drive', Drive);
