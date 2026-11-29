// "Warp": pitch-bending effects in one feedback loop.
//   input ─┬─────────────────────────────────────────────────────────┬─ dry
//          └─(+)→ pitch shifter → frequency shifter ─┬→ ring mod → crusher ─ wet
//             ↑                                      │
//             └──── damping low-pass ← tanh ← fb ────┘
// With feedback the pitch shift stacks (shimmer / falling cascades) and the
// frequency shift spirals (barber-pole). Pitch shift 0 + feedback = tuned comb.

const MAXD = 1 << 16; // delay buffer (≈1.4 s at 48 kHz), power of two

// Hilbert transformer: two allpass chains 90° apart (O. Niemitalo's coefficients)
const HA = [0.6923878, 0.9360654322959, 0.9882295226860, 0.9987488452737].map((a) => a * a);
const HB = [0.4021921162426, 0.8561710882420, 0.9722909545651, 0.9952884791278].map((a) => a * a);

class Allpass2 {
  constructor(k) { this.k = k; this.x1 = 0; this.x2 = 0; this.y1 = 0; this.y2 = 0; }
  run(x) {
    const y = this.k * (x + this.y2) - this.x2;
    this.x2 = this.x1; this.x1 = x; this.y2 = this.y1; this.y1 = y;
    return y;
  }
}

class Channel {
  constructor() {
    this.buf = new Float32Array(MAXD);
    this.w = 0;
    this.phase = 0;            // pitch shifter tap phase 0..1
    this.ha = HA.map((k) => new Allpass2(k));
    this.hb = HB.map((k) => new Allpass2(k));
    this.hbDelay = 0;
    this.fbSample = 0;
    this.lp = 0;
    this.hold = 0; this.holdCount = 0;
  }
}

class Warp extends AudioWorkletProcessor {
  constructor() {
    super();
    this.p = { on: false, shift: 12, fine: 0, spread: 0, window: 80, fb: 0, damp: 6000, freq: 0, ring: 0, ringMix: 0, bits: 24, down: 1, mix: 0.5 };
    this.ch = [new Channel(), new Channel()];
    this.fsPhase = 0;
    this.ringPhase = 0;
    this.port.onmessage = (e) => {
      Object.assign(this.p, e.data);
      if (!this.p.on) for (const c of this.ch) { c.fbSample = 0; c.lp = 0; c.buf.fill(0); }
    };
  }

  process(inputs, outputs) {
    const inp = inputs[0], out = outputs[0];
    const N = out[0].length;
    const p = this.p;
    if (!inp || inp.length === 0) { for (const o of out) o.fill(0); return true; }
    if (!p.on) {
      for (let c = 0; c < out.length; c++) out[c].set(inp[Math.min(c, inp.length - 1)]);
      return true;
    }
    const sr = sampleRate;
    const W = Math.max(64, Math.min(MAXD / 2 - 4, (p.window / 1000) * sr));
    const fbk = Math.min(0.98, Math.max(0, p.fb));
    const aLp = Math.exp((-2 * Math.PI * Math.min(p.damp, sr * 0.45)) / sr);
    const fsInc = (2 * Math.PI * p.freq) / sr;
    const ringInc = (2 * Math.PI * p.ring) / sr;
    const ringMix = Math.min(1, Math.max(0, p.ringMix));
    const q = p.bits >= 24 ? 0 : Math.pow(2, Math.max(1, p.bits) - 1);
    const down = Math.max(1, Math.round(p.down));
    const mix = Math.min(1, Math.max(0, p.mix));
    // stereo detune: left down, right up by spread/2 cents
    const ratios = [-1, 1].map((s) => Math.pow(2, (p.shift + (p.fine + (s * p.spread) / 2) / 100) / 12));

    for (let c = 0; c < 2; c++) {
      const st = this.ch[c];
      const x = inp[Math.min(c, inp.length - 1)];
      const y = out[Math.min(c, out.length - 1)];
      if (c === 1 && out.length < 2) break;
      const buf = st.buf, mask = MAXD - 1;
      const pInc = (1 - ratios[c]) / W; // tap delay change per sample
      let fsPh = this.fsPhase, rPh = this.ringPhase;
      for (let i = 0; i < N; i++) {
        const dry = x[i];
        // feedback: soft-limited, low-passed
        st.lp = (1 - aLp) * Math.tanh(st.fbSample * fbk) + aLp * st.lp;
        buf[st.w] = dry + st.lp;
        // pitch shifter: two taps half a window apart, sin² crossfade
        let ph = st.phase + pInc;
        ph -= Math.floor(ph);
        st.phase = ph;
        let ps = 0;
        for (let t = 0; t < 2; t++) {
          const f = t ? (ph + 0.5) % 1 : ph;
          const d = 2 + f * W;
          const rp = st.w - d;
          const i0 = Math.floor(rp), fr = rp - i0;
          const s0 = buf[i0 & mask], s1 = buf[(i0 + 1) & mask];
          const g = Math.sin(Math.PI * f);
          ps += (s0 + (s1 - s0) * fr) * g * g;
        }
        st.w = (st.w + 1) & mask;
        // frequency shifter (single sideband)
        let v = ps;
        if (fsInc !== 0) {
          let a = v, b = v;
          for (const ap of st.ha) a = ap.run(a);
          for (const ap of st.hb) b = ap.run(b);
          const bd = st.hbDelay; st.hbDelay = b;
          v = a * Math.cos(fsPh) + bd * Math.sin(fsPh);
          fsPh += fsInc;
          if (fsPh > Math.PI) fsPh -= 2 * Math.PI; else if (fsPh < -Math.PI) fsPh += 2 * Math.PI;
        }
        st.fbSample = v;
        // ring modulator
        if (ringMix > 0) {
          v = v * (1 - ringMix) + v * Math.sin(rPh) * ringMix * 1.414;
          rPh += ringInc;
          if (rPh > Math.PI) rPh -= 2 * Math.PI;
        }
        // crusher: sample-and-hold + bit depth
        if (down > 1) {
          if (st.holdCount <= 0) { st.hold = v; st.holdCount = down; }
          st.holdCount--;
          v = st.hold;
        }
        if (q) v = Math.round(v * q) / q;
        y[i] = dry * (1 - mix) + v * mix;
      }
      if (c === 1) { this.fsPhase = fsPh; this.ringPhase = rPh; }
    }
    return true;
  }
}

registerProcessor('warp', Warp);
