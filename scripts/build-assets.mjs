// asset-defs.mjs -> assets/manifest.json, MISSING_ASSETS.md, GEMINI_BATCH_PROMPTS.md
import { existsSync, writeFileSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { assets } from './asset-defs.mjs'
const root = fileURLToPath(new URL('..', import.meta.url))
const write = (f, s) => { if (!existsSync(root + f) || readFileSync(root + f, 'utf8') !== s) writeFileSync(root + f, s) }
const list = assets.map(a => ({ ...a, status: existsSync(root + a.file_path) ? 'ready' : 'missing' }))
write('assets/manifest.json', JSON.stringify({ version: 1, style_reference: 'scene_antique_shop', assets: list }, null, 2) + '\n')

const missing = list.filter(a => a.status === 'missing')
const cats = [['scene', 'Sahneler'], ['character', 'Karakterler ve avatar katmanları'], ['outfit', 'Kıyafetler'], ['hidden_item', 'Gizli nesneler ve deliller'], ['my_map_prop', 'My Map eşyaları']]
let m = `# Eksik görseller\n\n> Otomatik üretilir (\`npm run assets\`), elle düzenleme. Hazır: ${list.length - missing.length}/${list.length}\n\n`
for (const [c, t] of cats) {
  const rows = missing.filter(a => a.category === c)
  if (!rows.length) continue
  m += `## ${t} (\`${c}\`): ${rows.length} eksik\n\n| id | Ad | Dosya | Oran | Boyut | Arka plan |\n|---|---|---|---|---|---|\n`
  for (const a of rows) m += `| \`${a.id}\` | ${a.label} | \`${a.file_path}\` | ${a.aspect_ratio} | ${a.size} | ${a.background} |\n`
  m += '\n'
}
if (!missing.length) m += 'Eksik görsel yok.\n'
write('MISSING_ASSETS.md', m)

let g = `# Gemini toplu görsel istemleri

> Otomatik üretilir (\`npm run assets\`). İstemlerin kaynağı: \`scripts/asset-defs.mjs\`

## Nasıl kullanılır

1. İstemleri aşağıdaki sırayla üret. **İlk görsel \`scene_antique_shop\` stil referansıdır**; beğenmeden diğerlerine geçme.
2. Her istemde yazan **Referans** görselini Gemini'ye ekle ve istemin başına şu cümleyi koy:
   \`Use the attached image only as a reference for art style, line weight, palette and light direction. Do not copy its content.\`
3. \`head_*\` ve \`outfit_*\` tek tek değil tablo halinde üretilir (baş: 4x4, kıyafet: 4x2), \`assets/raw/sheets/\` içine konur ve \`python scripts/build_avatar.py\` ile hizalanır. Şapka ve gözlükte 2. adımdaki cümle yerine şunu kullan:
   \`Match the attached image exactly in canvas, scale, head position and camera so that the new layer aligns with it.\`
4. En-boy oranını Gemini'de istemdeki değere ayarla.
5. Sonucu \`assets/raw/<id>.png\` olarak kaydet (jpg ve webp de olur), sonra \`npm run import-art\` çalıştır. Boyutlandırma, kesme ve doğru klasöre koyma otomatiktir.

## Tutarlılık kuralları

- **Kamera:** sahne = göz hizası, portre = düz karşıdan bel üstü, nesne = 30° üstten, My Map = sabit 2:1 izometrik.
- **Işık:** her zaman sol üstten.
- **Kesme:** \`transparent_cutout\` görseller düz macenta (#FF00FF) zeminde istenir, çünkü görsel modeller gerçek saydamlığı güvenilir vermez. Macenta içe aktarırken silinir.
- **Metin yok:** görselde yazı, sayı veya logo çıkarsa yeniden üret.

`
for (const [c, t] of cats) {
  g += `## ${t}\n\n`
  for (const a of list.filter(a => a.category === c))
    g += `### ${a.status === 'ready' ? '[x]' : '[ ]'} ${a.id} (${a.label})\n\n- Kaydet: \`assets/raw/${a.id}.png\` → \`${a.file_path}\`\n- Oran: ${a.aspect_ratio} · Hedef: ${a.size} · Arka plan: \`${a.background}\` · Referans: \`${a.reference}\`\n\n\`\`\`text\n${a.gemini_prompt}\n\`\`\`\n\n`
}
write('GEMINI_BATCH_PROMPTS.md', g)
console.log(`assets: ${list.length - missing.length}/${list.length} hazır, ${missing.length} eksik`)
