import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { PARTS, PLAIN, bodyOf, FACES, fits, AREAS, areaTasks, headOf, DIRTY, SLOTS, WEAR, WEAR_KEYS } from '../src/core/catalog.ts'
import { newGame, parseSave, reducer } from '../src/core/state.ts'
import { case1 } from '../src/investigation/case1.ts'
import { STORY, caseAt, currentCase, isOpen } from '../src/investigation/cases.ts'
import { CAST, PLACES } from '../src/investigation/endless.ts'
import { newCase } from '../src/core/state.ts'
import { arrestReward, buildRound, isSolved, nextCombo, puzzleStart } from '../src/investigation/logic.ts'
import { has, setLang, t } from '../src/i18n/index.ts'
import { AIR, bar, TUNES, type Mood } from '../src/audio/score.ts'
import { findPath, walkable } from '../src/my-map/path.ts'

const { assets } = JSON.parse(readFileSync(new URL('../assets/manifest.json', import.meta.url), 'utf8'))
const ids = new Set(assets.map((a: { id: string }) => a.id))
/** Hikâye davaları + üretilen 150 dava */
const CASES = Array.from({ length: STORY.length + 150 }, (_, i) => caseAt(i))
const player = { name: 'Ada', look: PLAIN, face: FACES[0], hair: 'hair_short', outfit: 'outfit_trench', hat: '', glasses: '' }

test('manifest: zorunlu alanlar, tekil kayıtlar, oyunun kullandığı her id', () => {
  assert.equal(ids.size, assets.length)
  assert.equal(new Set(assets.map((a: { file_path: string }) => a.file_path)).size, assets.length)
  for (const a of assets) {
    assert.ok(['scene', 'character', 'hidden_item', 'my_map_prop', 'outfit'].includes(a.category), a.id)
    assert.ok(['opaque', 'transparent_cutout'].includes(a.background))
    assert.match(a.gemini_prompt, /no text/)
    const [w, h] = a.size.split('x').map(Number), [rw, rh] = a.aspect_ratio.split(':').map(Number)
    assert.ok(Math.abs(w / h - rw / rh) < 0.01, `${a.id} oran/boyut`)
    assert.ok(a.reference === 'none' || ids.has(a.reference), `${a.id} referans`)
  }
  const used = [...new Set([...FACES.flatMap(f => WEAR.hair.filter(h => fits(f, h.id)).map(h => headOf(f, h.id))), ...WEAR_KEYS.filter(k => k !== 'hair').flatMap(k => WEAR[k].map(w => w.id)), ...WEAR.outfit.map(w => bodyOf(w.id)), ...SLOTS.flatMap(s => s.variants.map(v => v.id)), ...AREAS.flatMap(a => [a.scene, ...a.slots.map(s => s.litter), ...a.mess.map(m => m.art)]),
    ...CASES.flatMap(c => [c.body.id, ...c.items.map(i => i.id), c.scene, c.photo, c.victim, ...c.suspects.map(s => s.id)]), 'char_leyla', 'scene_office', 'scene_interrogation', 'scene_garden', ...assets.filter((a: { id: string }) => a.id.startsWith('ui_')).map((a: { id: string }) => a.id)])]
  for (const id of used) assert.ok(ids.has(id), id)
  assert.equal(used.length, assets.length, 'kullanılmayan görsel var')
})
test('davalar: profile yalnız katil uyar, her delil ve özellik tanımlı', () => {
  const names = new Map(assets.map((a: { id: string; label: string }) => [a.id, a.label]))
  for (const p of CAST) assert.equal(names.get(p.id), p.name)
  for (const c of CASES) {
    const need = c.evidence.map(e => e.trait)
    assert.deepEqual(c.suspects.filter(s => need.every(t => s.traits.includes(t))).map(s => s.id), [c.killer], c.id)
    assert.deepEqual([...need].sort(), Object.keys(c.traits).sort(), c.id)
    assert.ok(c.items.some(i => i.id === c.weapon) && c.evidence.some(e => e.item === c.weapon), c.id)
    assert.ok(c.spots.length >= c.items.length, c.id)
    assert.ok(c.evidence.length <= c.targetsPerRound, c.id)
  }
})
test('üretilen davalar: art arda yer ve hikâye değişir, zorluk artar, ifadeler çelişmez', () => {
  const made = CASES.slice(STORY.length)
  for (let i = 1; i < made.length; i++) {
    assert.notEqual(made[i].scene, made[i - 1].scene)
    assert.notEqual(made[i].title.split(': ')[1], made[i - 1].title.split(': ')[1])
    assert.notEqual(made[i].weapon, made[i - 1].weapon)
  }
  assert.equal(new Set(made.map(c => c.id)).size, made.length)
  assert.equal(new Set(made.map(c => c.scene)).size, PLACES.length)
  assert.equal(new Set(made.slice(0, 40).map(c => c.title)).size, 40)
  assert.ok(made[0].suspects.length < made[9].suspects.length && made[0].evidence.length < made[9].evidence.length)
  for (const c of made) { assert.ok(!c.suspects.some(s => s.id === c.victim), c.id); assert.equal(new Set(c.items.map(i => i.id)).size, c.items.length) }
})
test('katilin şüpheli sırası ele vermez', () => {
  const at = CASES.map(c => c.suspects.findIndex(s => s.id === c.killer))
  assert.ok(new Set(at.slice(0, STORY.length)).size >= 4)
  for (let k = 0; k < 3; k++) assert.ok(at.filter(x => x === k).length > CASES.length / 10, `sıra ${k}`)
})
test('davalar sırayla açılır', () => {
  assert.ok(isOpen(0, {})); assert.ok(!isOpen(1, {})); assert.equal(currentCase({}), 0)
  const done = { case1: { ...newCase(), solved: true } }
  assert.ok(isOpen(1, done)); assert.equal(currentCase(done), 1)
})
test('ilk turda tüm deliller hedeftir ve nesneler ayrı yerdedir', () => {
  for (const c of CASES) for (let i = 0; i < 8; i++) {
    const r = buildRound(c, true)
    assert.equal(new Set(r.targets).size, c.targetsPerRound)
    for (const e of c.evidence) assert.ok(r.targets.includes(e.item))
    assert.equal(r.targets[0], c.body.id)
    assert.equal(new Set(r.placed.map(p => `${p.x},${p.y}`)).size, c.items.length + 1)
    const again = buildRound(c, false)
    assert.ok(!again.targets.includes(c.body.id) && !again.placed.some(p => p.id === c.body.id))
    assert.ok(!isSolved(puzzleStart()))
  }
})
test('ödül ve çarpan', () => {
  assert.equal(arrestReward(case1, 0), 600); assert.equal(arrestReward(case1, 9), 250)
  assert.equal(nextCombo(5, 10), 5); assert.equal(nextCombo(3, 99999), 1)
})
test('ekonomi: borç yok, sahip olunan eşya tekrar satılmaz', () => {
  let s = reducer(newGame(), { type: 'createPlayer', player })
  assert.equal(reducer(s, { type: 'placeProp', slot: 'bench', variant: 'bench_oak' }), s)
  s = reducer(s, { type: 'case', caseId: 'case1', patch: {}, reward: 330 })
  assert.equal(reducer(s, { type: 'placeProp', slot: 'bench', variant: 'bench_oak' }), s, 'çöp dururken yerleştirilemez')
  s = reducer(s, { type: 'clean', id: 'bench' }); assert.equal(s.coins, 330)
  assert.equal(reducer(s, { type: 'clean', id: 'bench' }), s)
  assert.equal(reducer(s, { type: 'clean', id: 'yok' }), s)
  s = reducer(s, { type: 'placeProp', slot: 'bench', variant: 'bench_oak' }); assert.equal(s.coins, 210)
  s = reducer(s, { type: 'placeProp', slot: 'bench', variant: 'bench_stone' }); assert.equal(s.coins, 10)
  s = reducer(s, { type: 'placeProp', slot: 'bench', variant: 'bench_oak' }); assert.equal(s.coins, 10)
  assert.equal(reducer(s, { type: 'buyWear', key: 'outfit', id: 'outfit_night' }), s)
  assert.equal(reducer(s, { type: 'updatePlayer', patch: { hair: '' } }), s)
  assert.equal(reducer(s, { type: 'updatePlayer', patch: { hat: 'hat_fedora' } }), s)
  const rich = reducer({ ...s, coins: 150 }, { type: 'buyWear', key: 'hat', id: 'hat_fedora' })
  assert.equal(rich.coins, 0); assert.equal(rich.player!.hat, 'hat_fedora')
  assert.equal(reducer(rich, { type: 'updatePlayer', patch: { hat: '' } }).player!.hat, '')
  assert.deepEqual(parseSave(JSON.stringify(rich)), rich)
  assert.equal(reducer(s, { type: 'placeProp', slot: 'tree', variant: 'bench_oak' }), s)
  assert.equal(reducer(s, { type: 'updatePlayer', patch: { outfit: 'outfit_night' } }), s)
  assert.deepEqual(parseSave(JSON.stringify(s)), s)
  const lady = { ...s, player: { ...s.player!, outfit: 'outfit_pinafore' } }
  assert.equal(reducer(lady, { type: 'updatePlayer', patch: { face: 'face_2' } }).player!.outfit, 'outfit_trench')
  const veiled = reducer(s, { type: 'updatePlayer', patch: { hair: 'hijab_navy' } })
  assert.equal(veiled.player!.hair, 'hijab_navy')
  assert.equal(reducer(veiled, { type: 'updatePlayer', patch: { face: 'face_2' } }).player!.hair, 'hair_short')
})
test('bölüm görevleri temizlik ve yerleştirmeyle biter', () => {
  assert.equal(new Set(DIRTY).size, DIRTY.length)
  const full = Object.fromEntries(SLOTS.map(s => [s.id, s.variants[0].id]))
  for (const a of AREAS) {
    assert.ok(areaTasks(a, [], {}).every(t => !t.done))
    assert.ok(areaTasks(a, DIRTY, full).every(t => t.done))
  }
  assert.ok(areaTasks(AREAS[0], [], { bench: 'bench_oak' }).find(t => t.id === 'clean-bench')!.done, 'eski kayıtta dolu yer temiz sayılır')
})
test('yüz ayarı: eski kayıt doğal yüzle açılır, geçersiz değer sıfırlanır', () => {
  const save = (look: unknown) => parseSave(JSON.stringify({ ...newGame(), player: { ...player, look } })).player!.look
  assert.deepEqual(save(undefined), PLAIN)
  assert.deepEqual(save({ eyes: 9, brows: -1, nose: 2.5, mouth: 'x', tone: 99 }), PLAIN)
  assert.deepEqual(save({ eyes: 4, brows: 1, nose: 2, mouth: 3, tone: 4 }), { eyes: 4, brows: 1, nose: 2, mouth: 3, tone: 4 })
})
test('gezinme ve yüz görselleri eksiksiz', () => {
  const file = (f: string) => existsSync(new URL(`../public/assets/player/${f}.webp`, import.meta.url))
  const heads = FACES.flatMap(f => WEAR.hair.filter(h => fits(f, h.id)).map(h => headOf(f, h.id)))
  for (const v of ['side', 'back']) for (const id of [...heads, ...WEAR.outfit.map(w => bodyOf(w.id))]) assert.ok(file(`${v}/${id}`), `${v}/${id}`)
  for (const id of heads) for (const v of ['', 'side/', 'back/']) assert.ok(file(`tone/${v}${id}`), `tone/${v}${id}`)
  for (const k of ['eyes', 'brows', 'nose', 'mouth']) for (const n of [1, 2]) for (const i of [1, 2, 3, 4]) assert.ok(file(`parts/${k}_${n}_${i}`))
})
test('ses: her sahnenin ortamı var, notalar ölçü içinde ve duyulur aralıkta', () => {
  for (const a of assets) if (a.category === 'scene' && !a.id.startsWith('ui_')) assert.ok(AIR[a.id], a.id)
  for (const m of Object.keys(TUNES) as Mood[]) for (let n = 0; n < 48; n++) {
    const notes = bar(m, n)
    assert.ok(notes.length > 0)
    for (const x of notes) {
      assert.ok(x.at >= 0 && x.at < TUNES[m].beats && x.len > 0 && x.vel > 0 && x.vel <= 1, `${m} ${n}`)
      if (x.voice === 'bass') assert.ok(x.midi >= 36 && x.midi <= 62, `${m} bas ${x.midi}`)
      if (x.voice === 'lead' || x.voice === 'chord') assert.ok(x.midi >= 52 && x.midi <= 88, `${m} ${x.voice} ${x.midi}`)
      if (x.voice === 'lead') assert.ok(TUNES[m].chords[n % TUNES[m].chords.length].some(c => (x.midi - c) % 12 === 0), 'ezgi akora uyar')
    }
  }
})
test('çeviri: her metnin Azerbaycanca ve İngilizcesi var, yer tutucular aynı', async () => {
  const { GROUPS } = await import('../scripts/story-strings.mjs')
  const src = new URL('../src/', import.meta.url), used = new Set<string>(Object.values(GROUPS as Record<string, string[]>).flat())
  for (const f of readdirSync(src, { recursive: true }) as string[]) if (/\.tsx?$/.test(f) && !f.startsWith('i18n')) {
    const code = readFileSync(new URL(f.replaceAll('\\', '/'), src), 'utf8')
    for (const m of code.matchAll(/\bt(?:r)?\('((?:[^'\\]|\\.)*)'/g)) used.add(m[1])
    for (const m of code.matchAll(/\bt(?:r)?\([^()']*(?:\([^)]*\))?[^()']*\? '([^']+)' : (?:p \? '([^']+)' : )?'([^']+)'/g)) m.slice(1).forEach(x => x && used.add(x))
  }
  for (const a of assets) if (!/^(char|body|ui)_/.test(a.id)) used.add(a.label)
  for (const a of AREAS) { [a.name, a.hello].forEach(x => used.add(x)); a.slots.forEach(s => { used.add(s.name); used.add(s.line) }); a.mess.forEach(m => used.add(m.name)); areaTasks(a, [], {}).forEach(x => used.add(x.text)) }
  for (const p of PARTS) { used.add(p.name); Object.values(p.options).flat().forEach(x => used.add(x)) }
  const holes = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join()
  assert.ok(used.size > 800, `${used.size}`)
  for (const l of ['az', 'en'] as const) { setLang(l); for (const s of used) { assert.ok(has(l, s), `${l}: ${s}`); assert.equal(holes(t(s)), holes(s), `${l}: ${s}`) } }
  setLang('tr')
})
test('dil değişince dava aynı kalır, yalnız metin değişir', () => {
  const shape = (i: number) => { const c = caseAt(i); return JSON.stringify([c.id, c.killer, c.suspects.map(s => [s.id, s.traits]), c.evidence.map(e => [e.item, e.trait, e.seconds]), c.items]) }
  for (let i = 0; i < 40; i++) {
    setLang('tr'); const a = shape(i), title = caseAt(i).title
    for (const l of ['az', 'en'] as const) {
      setLang(l); assert.equal(shape(i), a); assert.notEqual(caseAt(i).title, title)
      if (l === 'en') { const names = new RegExp(CAST.map(p => p.name).join('|'), 'g'), text = JSON.stringify(caseAt(i)).replace(names, ''); assert.ok(!/ (Hanım|Bey)\b| (ve|bir|için) /.test(text), `${i}: ${text.match(/.{30} (Hanım|Bey|ve|bir|için) .{20}/)?.[0]}`) }
    }
  }
  setLang('tr')
})
test('bozuk kayıt oyunu bozmaz', () => {
  for (const r of [null, '', '{', '[]', 'null', '{"version":1,"player":5,"coins":"x","cases":[],"garden":{"bench":"yok"}}']) assert.deepEqual(parseSave(r), newGame())
})
test('yol: her bölümde her yere ulaşılır, engelden geçilmez', () => {
  for (const area of AREAS) {
    const goals = [area.start, ...area.slots.map(s => s.stand), ...area.mess.map(m => m.stand)]
    for (const g of goals) assert.ok(walkable(g, area), `${area.id} ${g.x},${g.y}`)
    for (const from of goals) for (const to of goals) {
      const path = findPath(from, to, area)
      assert.deepEqual(path.at(-1), to)
      let a = from
      for (const b of path) { for (let k = 0; k <= 20; k++) assert.ok(walkable({ x: a.x + (b.x - a.x) * k / 20, y: a.y + (b.y - a.y) * k / 20 }, area), `${area.id} ${from.x}->${to.x}`); a = b }
    }
    assert.ok(walkable(findPath(area.start, { x: 0, y: 0 }, area).at(-1)!, area))
  }
})
