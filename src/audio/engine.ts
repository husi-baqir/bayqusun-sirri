import { bar, TUNES, type Air, type Mood, type Note } from './score.ts'

export type Fx = 'click' | 'found' | 'miss' | 'hint' | 'paper' | 'lab' | 'clue' | 'wrong' | 'solved' | 'stars' | 'coin' | 'buy' | 'sweep' | 'place' | 'step' | 'tile'
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12)

/** Bütün sesler burada üretilir; ses dosyası yoktur. BaseAudioContext aldığı için çevrimdışı da işlenip ölçülebilir. */
export class Engine {
  ctx: BaseAudioContext; music: GainNode; fx: GainNode; air: GainNode
  private hall: ConvolverNode; private noise: AudioBuffer; private airBus: GainNode | null = null; private airTimer: ReturnType<typeof setInterval> | undefined
  private moodBus: GainNode | null = null
  constructor(ctx: BaseAudioContext) {
    this.ctx = ctx
    const out = ctx.createDynamicsCompressor()
    out.threshold.value = -14; out.ratio.value = 5
    const makeUp = ctx.createGain(); makeUp.gain.value = 1.6
    out.connect(makeUp).connect(ctx.destination)
    const bus = () => { const g = ctx.createGain(); g.connect(out); return g }
    this.music = bus(); this.fx = bus(); this.air = bus()
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate)
    const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    const ir = ctx.createBuffer(2, ctx.sampleRate * 1.8, ctx.sampleRate)
    for (let ch = 0; ch < 2; ch++) { const b = ir.getChannelData(ch); for (let i = 0; i < b.length; i++) b[i] = (Math.random() * 2 - 1) * (1 - i / b.length) ** 3.2 }
    this.hall = ctx.createConvolver(); this.hall.buffer = ir
    const wet = ctx.createGain(); wet.gain.value = 0.28
    this.hall.connect(wet).connect(this.music)
  }

  private env(to: AudioNode, t: number, peak: number, attack: number, len: number) {
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + attack + len)
    g.connect(to)
    return g
  }
  tone(to: AudioNode, t: number, f: number, len: number, peak: number, type: OscillatorType = 'sine', attack = 0.005, slide = 1) {
    const o = this.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t)
    if (slide !== 1) o.frequency.exponentialRampToValueAtTime(f * slide, t + len)
    o.connect(this.env(to, t, peak, attack, len)); o.start(t); o.stop(t + attack + len + 0.05)
  }
  hiss(to: AudioNode, t: number, len: number, peak: number, freq: number, q = 1, type: BiquadFilterType = 'bandpass', attack = 0.005) {
    const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter()
    s.buffer = this.noise; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q
    s.connect(f).connect(this.env(to, t, peak, attack, len)); s.start(t, Math.random() * 2); s.stop(t + attack + len + 0.05)
  }

  private note(bus: GainNode, mood: Mood, n: Note, t: number, len: number) {
    const f = hz(n.midi), warm = mood === 'garden' || mood === 'home'
    if (n.voice === 'bass') { this.tone(bus, t, f, len, 0.3 * n.vel, 'triangle', 0.012); this.tone(bus, t, f, Math.min(len, 0.25), 0.12 * n.vel, 'sine', 0.004) }
    else if (n.voice === 'brush') this.hiss(bus, t, len, 0.05 * n.vel, 5200, 0.6, 'highpass', 0.02)
    else if (n.voice === 'tick') this.hiss(bus, t, 0.04, 0.09 * n.vel, 3400, 6)
    else {
      const send = this.ctx.createGain(); send.connect(bus); send.connect(this.hall)
      if (n.voice === 'lead') { // vibrafon / müzik kutusu
        this.tone(send, t, f, len * 1.6 + 0.4, 0.13 * n.vel, 'sine', 0.006); this.tone(send, t, f * (warm ? 2 : 4), 0.35, 0.035 * n.vel, 'sine', 0.003)
      } else if (warm) { this.tone(send, t, f, len * 1.3, 0.1 * n.vel, 'triangle', 0.004); this.tone(send, t, f * 2, len * 0.5, 0.025 * n.vel, 'sine', 0.003) }
      else this.tone(send, t, f, len * 1.1, 0.07 * n.vel, mood === 'noir' ? 'sine' : 'triangle', mood === 'noir' ? 0.03 : 0.5)
    }
  }
  /** n. ölçüyü t anına yazar, ölçünün saniye uzunluğunu döndürür */
  bar(mood: Mood, n: number, t: number) {
    const beat = 60 / TUNES[mood].bpm
    for (const x of bar(mood, n)) this.note(this.moodBus!, mood, x, t + x.at * beat, x.len * beat)
    return TUNES[mood].beats * beat
  }
  /** Yeni müziğe geç: eskisi söner */
  startMood() {
    const t = this.ctx.currentTime, old = this.moodBus
    if (old) { old.gain.setTargetAtTime(0, t, 0.5); setTimeout(() => old.disconnect(), 3000) }
    const g = this.moodBus = this.ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 1.2); g.connect(this.music)
  }

  startAir(kind: Air) {
    clearInterval(this.airTimer)
    const ctx = this.ctx, t = ctx.currentTime, old = this.airBus
    if (old) { old.gain.setTargetAtTime(0, t, 0.4); setTimeout(() => old.disconnect(), 2500) }
    this.airBus = null
    if (kind === 'none') return
    const bus = this.airBus = ctx.createGain(); bus.gain.setValueAtTime(0, t); bus.gain.linearRampToValueAtTime(1, t + 1.5); bus.connect(this.air)
    const bed = (peak: number, freq: number, type: BiquadFilterType, lfo = 0, depth = 0) => {
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain()
      s.buffer = this.noise; s.loop = true; f.type = type; f.frequency.value = freq; g.gain.value = peak
      s.connect(f).connect(g).connect(bus); s.start(t)
      if (lfo) { const o = ctx.createOscillator(), d = ctx.createGain(); o.frequency.value = lfo; d.gain.value = depth; o.connect(d).connect(g.gain); o.start(t) }
    }
    const now = () => ctx.currentTime + 0.02
    let act: (() => void) | undefined, every = 400
    if (kind === 'rain') { bed(0.07, 1500, 'highpass'); bed(0.12, 420, 'lowpass', 0.13, 0.03); every = 130; act = () => this.hiss(bus, now(), 0.03, 0.03 + Math.random() * 0.05, 1800 + Math.random() * 2500, 5) }
    if (kind === 'drizzle') { bed(0.14, 520, 'lowpass', 0.1, 0.02); every = 260; act = () => this.hiss(bus, now(), 0.03, 0.015 + Math.random() * 0.03, 900 + Math.random() * 900, 6) }
    if (kind === 'sea') { bed(0.13, 480, 'lowpass', 0.11, 0.09); bed(0.015, 2200, 'highpass', 0.11, 0.012); every = 9000; act = () => { if (Math.random() < 0.5) this.tone(bus, now(), 92, 2.6, 0.06, 'triangle', 0.5) } }
    if (kind === 'train') { bed(0.24, 210, 'lowpass', 1.4, 0.03); every = 1300; act = () => [0, 0.14, 0.62, 0.76].forEach(d => this.hiss(bus, now() + d, 0.07, 0.1, 260, 2)) }
    if (kind === 'fire') { bed(0.17, 300, 'lowpass', 0.3, 0.03); every = 110; act = () => { if (Math.random() < 0.45) this.hiss(bus, now(), 0.012 + Math.random() * 0.03, 0.05 + Math.random() * 0.1, 1200 + Math.random() * 2600, 3) } }
    if (kind === 'wind') { bed(0.1, 420, 'bandpass', 0.09, 0.07); bed(0.03, 900, 'bandpass', 0.17, 0.025) }
    if (kind === 'hall') { bed(0.2, 160, 'lowpass', 0.07, 0.02); every = 7000; act = () => { if (Math.random() < 0.35) this.hiss(bus, now(), 0.25, 0.025, 500, 4) } }
    if (kind === 'birds') {
      bed(0.018, 700, 'bandpass', 0.1, 0.012); every = 1500
      act = () => { if (Math.random() < 0.55) { const f = 2400 + Math.random() * 1600, n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) this.tone(bus, now() + i * 0.12, f * (1 + (i % 2) * 0.12), 0.08, 0.055, 'sine', 0.01, 1.25) } }
    }
    if (act) { act(); if ('resume' in ctx) this.airTimer = setInterval(act, every) }
  }

  play(name: Fx, level = 1) {
    const b = this.fx, t = this.ctx.currentTime + 0.005, v = level
    const run = (notes: number[], gap: number, len: number, peak: number, type: OscillatorType = 'sine') => notes.forEach((m, i) => this.tone(b, t + i * gap, hz(m), len, peak * v, type, 0.004))
    switch (name) {
      case 'click': this.tone(b, t, 620, 0.06, 0.17 * v, 'triangle', 0.002, 0.7); break
      case 'found': run([76, 81].map(m => m + Math.min(12, (level - 1) * 2)), 0.07, 0.32, 0.17 / level); this.tone(b, t + 0.07, 2600, 0.12, 0.03, 'sine'); break
      case 'miss': this.tone(b, t, 150, 0.18, 0.45, 'triangle', 0.003, 0.6); break
      case 'hint': run([72, 76, 79, 84], 0.06, 0.4, 0.09); break
      case 'paper': this.hiss(b, t, 0.14, 0.24, 2600, 0.8, 'bandpass', 0.03); this.hiss(b, t + 0.12, 0.09, 0.18, 3600, 0.8, 'bandpass', 0.02); break
      case 'tile': this.hiss(b, t, 0.06, 0.4, 900, 1.5); this.tone(b, t, 220, 0.08, 0.2, 'triangle'); break
      case 'lab': run([84, 88], 0.09, 0.12, 0.07, 'square'); for (let i = 0; i < 5; i++) this.tone(b, t + 0.25 + i * 0.09, 380 + Math.random() * 500, 0.07, 0.07, 'sine', 0.01, 1.7); break
      case 'clue': run([57, 64, 69, 72], 0.09, 0.9, 0.12, 'triangle'); break
      case 'wrong': run([58, 57, 51], 0.17, 0.5, 0.15, 'triangle'); break
      case 'solved': run([57, 64, 69, 73, 76, 81], 0.13, 1.3, 0.14, 'triangle'); [57, 61, 64].forEach(m => this.tone(b, t + 0.85, hz(m), 1.8, 0.09, 'triangle', 0.05)); break
      case 'stars': run([72, 76, 79], 0.2, 0.6, 0.13); break
      case 'coin': for (let i = 0; i < 4; i++) { this.tone(b, t + i * 0.07, 1850 + i * 160, 0.22, 0.05, 'square', 0.002); this.tone(b, t + i * 0.07, 3100 + i * 210, 0.16, 0.04) } break
      case 'buy': run([67, 74, 79], 0.06, 0.25, 0.12, 'triangle'); this.hiss(b, t, 0.08, 0.08, 4200, 2); break
      case 'sweep': for (let i = 0; i < 4; i++) this.hiss(b, t + i * 0.36, 0.2, 0.16, 1500 + (i % 2) * 500, 0.8, 'bandpass', 0.08); break
      case 'place': this.tone(b, t, 120, 0.18, 0.3, 'triangle', 0.003, 0.6); this.hiss(b, t, 0.08, 0.12, 700, 1); run([79, 84, 88], 0.08, 0.5, 0.08); break
      case 'step': this.hiss(b, t, 0.07, 0.5 * v, 420 + Math.random() * 160, 1.1); break
    }
  }
  /** Konuşma mırıltısı: söz değil, kişiye özgü perdede heceler */
  murmur(pitch: number, chars: number) {
    const n = Math.min(9, 3 + Math.floor(chars / 14)); let t = this.ctx.currentTime + 0.05
    for (let i = 0; i < n; i++) { const f = pitch * (0.92 + Math.random() * 0.2) * (i === n - 1 ? 0.88 : 1); this.tone(this.fx, t, f, 0.075, 0.075, 'triangle', 0.012, 0.95); this.tone(this.fx, t, f * 3.1, 0.05, 0.016, 'sine', 0.01); t += 0.085 + Math.random() * 0.05 }
  }
}
