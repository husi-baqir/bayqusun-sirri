// Çevrilecek hikâye metinlerini sabit sırada listeler (testler de bunu kullanır)
import { case1 } from '../src/investigation/case1.ts'
import { case2 } from '../src/investigation/case2.ts'
import { case3 } from '../src/investigation/case3.ts'
import { case4 } from '../src/investigation/case4.ts'
import { case5 } from '../src/investigation/case5.ts'
import * as E from '../src/investigation/endless.ts'

const ofCase = c => [c.title, ...Object.values(c.traits), ...c.evidence.flatMap(e => [e.found, e.report]), ...c.suspects.flatMap(s => [s.role, ...s.talk.map(l => l.text)]), ...c.intro.map(l => l.text), ...c.confession.map(l => l.text)]
const ofTrait = x => [x.label, ...(x.found ? [x.found] : []), x.report, ...x.yes, ...x.no]
export const GROUPS = {
  case1: ofCase(case1), case2: ofCase(case2), case3: ofCase(case3), case4: ofCase(case4), case5: ofCase(case5),
  places: E.PLACES.flatMap(p => [p.name, ...p.open]), cast: E.CAST.map(p => p.role),
  traits: [...E.BODY_TRAITS, ...E.ITEM_TRAITS, ...E.PHOTO_TRAITS].flatMap(ofTrait), methods: E.METHODS.flatMap(m => [m.cause, ...ofTrait(m.trait)]),
  plots: E.PLOTS.flatMap(p => [p.title, p.lead, ...p.ties, p.accuse, p.confess, p.end]), talk: [...E.ALIBI, ...E.ASK, ...E.MORE],
  frames: ['Kurban {ad}, {meslek}. Otopsiye gönderelim.', 'Otopsi: ölüm sebebi {sebep}.', '{hitap}, olay saatinde neredeydiniz?', 'Yeni dosya, {ad}. Kurban {kurban}, {yas} yaşında, {meslek}.', '{n} şüpheli, tek gerçek. Başlayalım.', 'Bütün deliller sizi gösteriyor, {hitap}.', 'Götürün.', 'Bir dosya daha kapandı, {ad}. Ama telefon yine çalıyor.'],
}
