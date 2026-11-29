// Lookahead brickwall limiter (stereo-linked). The required gain is held as a
// sliding minimum over the lookahead window, released exponentially, then
// smoothed by a box filter of the same length. With the audio delayed by that
// length the gain is fully down before every peak arrives, so the output never
// exceeds the ceiling (no overshoot, no clipping of the 32-bit float record).

const LOOK_MS = 2;

class Limiter extends AudioWorkletProcessor {
  constructor() {
    super();
    const N = Math.max(8, Math.round((LOOK_MS / 1000) * sampleRate));
    this.N = N;
    this.dl = [new Float32Array(N - 1), new Float32Array(N - 1)]; // audio delay of N-1
    this.dw = 0;
    this.box = new Float64Array(N); this.boxSum = N;      // smoothed-gain box filter
    this.box.fill(1);
    this.w = 0;
    this.env = 1;
    // sliding-minimum deque over req indices (absolute sample counter)
    this.dqIdx = new Float64Array(N + 1); this.dqVal = new Float32Array(N + 1);
    this.dqHead = 0; this.dqLen = 0; this.t = 0;
    this.on = true; this.inGain = 1; this.inGainT = 1; this.ceil = 0.966; this.rel = 0.999;
    this.grMin = 1; this.frame = 0;
    this.port.onmessage = (e) => {
      const d = e.data;
      this.on = !!d.on;
      this.inGainT = Math.pow(10, (d.on ? d.gain : 0) / 20);
      this.ceil = Math.pow(10, d.ceiling / 20);
      this.rel = Math.exp(-1 / ((d.release / 1000) * sampleRate));
    };
  }

  push(v) {
    const cap = this.N + 1;
    // drop larger values from the back
    while (this.dqLen > 0 && this.dqVal[(this.dqHead + this.dqLen - 1) % cap] >= v) this.dqLen--;
    const j = (this.dqHead + this.dqLen) % cap;
    this.dqVal[j] = v; this.dqIdx[j] = this.t; this.dqLen++;
    // drop values that left the window
    while (this.dqIdx[this.dqHead] <= this.t - this.N) { this.dqHead = (this.dqHead + 1) % cap; this.dqLen--; }
    return this.dqVal[this.dqHead];
  }

  process(inputs, outputs) {
    const inp = inputs[0], out = outputs[0];
    const n = out[0].length;
    const xl = inp && inp[0] ? inp[0] : null, xr = inp && inp[1] ? inp[1] : xl;
    const yl = out[0], yr = out[1] || out[0];
    const N = this.N, dL = this.dl[0], dR = this.dl[1];
    const g0 = this.inGain, dg = (this.inGainT - g0) / n;
    const ceil = this.ceil, rel = this.rel;
    let grMin = this.grMin;
    for (let i = 0; i < n; i++) {
      const g = g0 + dg * i;
      const l = xl ? xl[i] * g : 0, r = xr ? xr[i] * g : 0;
      const pk = Math.max(Math.abs(l), Math.abs(r));
      const need = this.on && pk > ceil ? ceil / pk : 1;
      const m = this.push(need);
      this.t++;
      // instant attack (the lookahead does the smoothing), exponential release
      this.env = m < this.env ? m : m + (this.env - m) * rel;
      // box smoothing over N samples
      const w = this.w;
      this.boxSum += this.env - this.box[w];
      this.box[w] = this.env;
      const gain = Math.min(1, this.boxSum / N);
      // delayed audio (N-1 samples) so the gain lands on its peak
      const dw = this.dw;
      const oL = dL[dw], oR = dR[dw];
      dL[dw] = l; dR[dw] = r;
      this.dw = (dw + 1) % (N - 1);
      this.w = (w + 1) % N;
      yl[i] = oL * gain;
      if (yr !== yl) yr[i] = oR * gain;
      if (gain < grMin) grMin = gain;
    }
    this.inGain = this.inGainT;
    // resync the running sum now and then (float drift)
    if ((this.frame & 255) === 0) { let s = 0; for (let k = 0; k < N; k++) s += this.box[k]; this.boxSum = s; }
    if ((++this.frame & 7) === 0) { this.port.postMessage({ type: 'gr', v: grMin }); grMin = 1; }
    this.grMin = grMin;
    return true;
  }
}

registerProcessor('limiter', Limiter);
