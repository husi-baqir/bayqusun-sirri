/** Müziğin notaları ve sahnelerin sesleri. Saf veri: ses çalmaz, test edilebilir. */
export type Mood = 'noir' | 'hunt' | 'talk' | 'garden' | 'home'
export type Air = 'rain' | 'drizzle' | 'sea' | 'train' | 'fire' | 'birds' | 'wind' | 'hall' | 'none'

export const AIR: Record<string, Air> = {
  scene_antique_shop: 'drizzle', scene_office: 'drizzle', scene_street: 'rain', scene_theatre: 'hall', scene_interrogation: 'hall', scene_train: 'train',
  scene_harbor: 'sea', scene_museum: 'hall', scene_park: 'birds', scene_hotel: 'hall', scene_circus: 'wind', scene_metro: 'hall', scene_dig: 'wind', scene_cabin: 'fire',
  scene_garden: 'birds', scene_backyard: 'birds', scene_house: 'drizzle',
}

interface Tune { bpm: number; /** Bir ölçüdeki vuruş */ beats: number; /** Ölçü başına akor: MIDI notaları */ chords: number[][]; scale: number[]; swing: number }
export const TUNES: Record<Mood, Tune> = {
  // La minör, ağır caz
  noir: { bpm: 74, beats: 4, chords: [[45, 60, 64, 67], [50, 60, 65, 69], [40, 56, 62, 65], [45, 59, 64, 66], [41, 57, 60, 64], [47, 57, 62, 65], [40, 56, 62, 66], [45, 60, 64, 67]], scale: [69, 71, 72, 74, 76, 77, 79, 81], swing: 0.16 },
  // Aynı ton, sabırsız nabız
  hunt: { bpm: 98, beats: 4, chords: [[45, 57, 60, 64], [45, 57, 60, 65], [41, 57, 60, 65], [40, 56, 59, 64]], scale: [69, 72, 74, 76, 79], swing: 0 },
  talk: { bpm: 60, beats: 4, chords: [[45, 57, 60, 64], [44, 56, 59, 64], [41, 56, 60, 63], [40, 55, 59, 62]], scale: [69, 71, 72, 76], swing: 0 },
  // Do majör, üç vuruşlu gezinti
  garden: { bpm: 96, beats: 3, chords: [[48, 64, 67, 72], [45, 64, 69, 72], [41, 65, 69, 72], [43, 62, 67, 71], [48, 64, 67, 72], [52, 64, 67, 71], [41, 65, 69, 72], [43, 62, 65, 71]], scale: [72, 74, 76, 79, 81, 84], swing: 0 },
  home: { bpm: 70, beats: 4, chords: [[41, 60, 64, 69], [43, 59, 62, 67], [45, 60, 64, 67], [48, 60, 64, 67]], scale: [72, 74, 76, 79, 81], swing: 0 },
}

export type Voice = 'bass' | 'lead' | 'chord' | 'brush' | 'tick'
export interface Note { at: number; voice: Voice; midi: number; len: number; vel: number }
const near = (scale: number[], chord: number[], i: number) => { const n = scale[((i % scale.length) + scale.length) % scale.length]; return chord.some(c => (n - c) % 12 === 0) ? n : scale.reduce((b, s) => (chord.some(c => (s - c) % 12 === 0) && Math.abs(s - n) < Math.abs(b - n) ? s : b), 999) }

/** Bir ölçünün notaları (vuruş cinsinden). Ezgi dört ölçülük bir fikri tekrar eder, her turda biraz değişir. */
export function bar(mood: Mood, n: number, rnd: () => number = Math.random): Note[] {
  const t = TUNES[mood], c = t.chords[n % t.chords.length], next = t.chords[(n + 1) % t.chords.length], out: Note[] = []
  const add = (at: number, voice: Voice, midi: number, len: number, vel: number) => out.push({ at, voice, midi, len, vel })
  const phrase = n % 4, turn = Math.floor(n / t.chords.length)
  const lead = (at: number, i: number, len: number, vel: number) => { const m = near(t.scale, c, i + (rnd() < 0.2 ? 1 : 0)); if (m < 999) add(at, 'lead', m, len, vel) }
  if (mood === 'noir') {
    // Yürüyen bas: kök, beşli, kök, sonraki akora yaklaşma
    ;[c[0], c[0] + 7, c[0] + 12, next[0] + (next[0] > c[0] ? -1 : 1)].forEach((m, i) => add(i, 'bass', m, 0.9, i % 2 ? 0.7 : 0.9))
    c.slice(1).forEach(m => add(phrase % 2 ? 1 + t.swing : 0, 'chord', m, 2.6, 0.45))
    for (let i = 0; i < 4; i++) { add(i, 'brush', 0, 0.3, i % 2 ? 0.7 : 0.35); add(i + 0.5 + t.swing, 'brush', 0, 0.12, 0.25) }
    if (turn % 3 !== 2 || phrase < 2) { if (phrase === 0) { lead(1, 4, 0.8, 0.7); lead(2, 3, 0.5, 0.6); lead(2.5 + t.swing, 2, 1.4, 0.7) } if (phrase === 1) lead(1.5 + t.swing, 1, 2, 0.6); if (phrase === 2) { lead(0.5 + t.swing, 5, 0.7, 0.7); lead(2, 4, 1.8, 0.65) } }
  } else if (mood === 'hunt') {
    for (let i = 0; i < 8; i++) add(i / 2, 'bass', c[0] + (i === 3 || i === 6 ? 12 : 0), 0.35, i % 4 ? 0.5 : 0.85)
    for (let i = 0; i < 4; i++) add(i, 'tick', 0, 0.05, i % 2 ? 0.35 : 0.6)
    if (phrase === 0) c.slice(1).forEach(m => add(0, 'chord', m, 3.8, 0.3))
    if (phrase === 2) { lead(0, 2, 0.4, 0.5); lead(0.5, 3, 0.4, 0.5); lead(1, 4, 1.6, 0.6) }
    if (phrase === 3 && rnd() < 0.6) lead(2, 1, 1.6, 0.5)
  } else if (mood === 'talk') {
    add(0, 'bass', c[0], 3.6, 0.7)
    c.slice(1).forEach((m, i) => add(i * 0.12, 'chord', m, 3.6, 0.4))
    if (phrase === 1 || phrase === 3) lead(2, phrase, 1.8, 0.4)
  } else {
    const soft = mood === 'home'
    add(0, 'bass', c[0], t.beats * 0.9, soft ? 0.5 : 0.65)
    const arp = soft ? [1, 2, 3, 2, 3, 2, 1, 2] : [1, 2, 3, 2, 3, 2]
    arp.forEach((k, i) => add(i / 2, 'chord', c[k], 1.1, i ? 0.32 : 0.42))
    if (turn % 2 === 0 || phrase < 2) { if (phrase === 0) { lead(0, 2, 0.9, 0.6); lead(1, 3, 0.9, 0.55); lead(2, 4, 0.9, 0.6) } if (phrase === 1) lead(0, 3, 2.2, 0.6); if (phrase === 2) { lead(0, 4, 1.4, 0.6); lead(1.5, 3, 0.5, 0.5); lead(2, 2, 0.9, 0.55) } if (phrase === 3) lead(0, 1, 2.4, 0.55) }
  }
  return out
}
