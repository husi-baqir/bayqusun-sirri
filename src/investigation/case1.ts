// Dava 1 verisi. Yeni dava = aynı biçimde yeni bir dosya + cases.ts içinde bir satır.
import type { CaseDef } from './types.ts'

export const case1: CaseDef = {
  id: 'case1', title: 'Baykuşlu Dükkân Cinayeti', victim: 'char_cemal', weapon: 'item_letter_opener', scene: 'scene_antique_shop', photo: 'evidence_photo',
  targetsPerRound: 6,
  body: { id: 'item_body', width: 27, x: 49, y: 82 },
  items: [
    { id: 'item_letter_opener', width: 7 }, { id: 'item_torn_photo', width: 7 }, { id: 'item_ash', width: 6 },
    { id: 'item_pocket_watch', width: 5 }, { id: 'item_key', width: 5.5 }, { id: 'item_mask', width: 7 }, { id: 'item_compass', width: 5.5 },
    { id: 'item_teacup', width: 6 }, { id: 'item_doll', width: 7 }, { id: 'item_gramophone', width: 8 },
  ],
  // Resimdeki gerçek yüzeyler: tezgâh, sandık, kitap yığını, sehpa, halı, raf, zemin (nesne merkezi, sahne yüzdesi)
  spots: [
    { x: 36, y: 49 }, { x: 10.5, y: 77 }, { x: 26.5, y: 71 }, { x: 29, y: 90 }, { x: 96, y: 60 }, { x: 84, y: 85 }, { x: 69, y: 91 },
    { x: 51, y: 60 }, { x: 60, y: 67 }, { x: 69.5, y: 68 }, { x: 18.5, y: 73 }, { x: 17, y: 50 }, { x: 57.5, y: 51 }, { x: 78, y: 76 },
  ],
  traits: { left: 'Solak', wool: 'Yün giysi giyiyor', pin: 'Gümüş baykuş rozeti takıyor', pipe: 'Pipo içiyor' },
  evidence: [
    { item: 'item_body', kind: 'lab', seconds: 15, trait: 'left', found: 'Cemal Arıkan... Onu otopsiye gönderelim, uzman bize katil hakkında bir şey söyleyebilir.', report: 'Otopsi: tek darbe, kurbanın sağ tarafından. Karşısındaki kişi sol elini kullanmış. Katil solak.' },
    { item: 'item_letter_opener', kind: 'lab', seconds: 8, trait: 'wool', found: 'Ucunda kan var. Cinayet silahı bu olabilir.', report: 'Sapına yün lifleri takılmış, kurbanın hırkasıyla eşleşmiyor. Katil yün giysi giyiyor.' },
    { item: 'item_torn_photo', kind: 'photo', seconds: 0, trait: 'pin', found: 'Biri bu fotoğrafı yırtıp atmış. Birleştirelim.', report: 'Fotoğrafta yakasına gümüş baykuş rozeti takan biri var. Katil bu rozeti takıyor.' },
    { item: 'item_ash', kind: 'lab', seconds: 12, trait: 'pipe', found: 'Cemal Bey tütün içmezdi. Bu kül kimin?', report: 'Kiraz aromalı pipo tütünü, birkaç saatlik. Katil pipo içiyor.' },
  ],
  suspects: [
    { id: 'char_nermin', role: 'Kurbanın yeğeni', age: 41, traits: ['left', 'pin', 'pipe', 'wool'], talk: [
      { who: 'player', text: 'Nermin Hanım, amcanızı en son ne zaman gördünüz?' },
      { who: 'char_nermin', text: 'Dün öğlen. İmza atmam gereken evraklar vardı. Sol elimle yazarım, mürekkep yine yün elbisemin manşetine bulaştı, bakın.' },
      { who: 'player', text: 'Yakanızdaki baykuş rozeti dikkatimi çekti.' },
      { who: 'char_nermin', text: 'Aile yadigârı. Dedemin piposu da bende. Akşamları yakarım, kimseye zararı yok.' },
    ] },
    { id: 'char_viktor', role: 'Koleksiyoncu', age: 57, traits: ['pin', 'pipe', 'wool'], talk: [
      { who: 'player', text: 'Viktor Bey, Cemal Bey ile aranız nasıldı?' },
      { who: 'char_viktor', text: 'Bana sahte bir saat sattı! Yün takımımı bile onu mahkemeye vermek için giydim. Ama insan bir saat için öldürülmez. Baykuş rozetimi bile ondan almıştım.' },
      { who: 'player', text: 'Şu tutanağı imzalar mısınız?' },
      { who: 'char_viktor', text: 'Pipomu sol elime alayım da... Sağ elim olmadan adımı bile yazamam.' },
    ] },
    { id: 'char_tolga', role: 'Çırak', age: 24, traits: ['left', 'pipe'], talk: [
      { who: 'player', text: 'Tolga, dün gece neredeydin?' },
      { who: 'char_tolga', text: 'Atölyede cila yapıyordum. Sol elim hâlâ vernik kokuyor. Pamuklu kapüşonlum da mahvoldu.' },
      { who: 'player', text: 'O pipo senin mi? Peki baykuş rozetin var mı?' },
      { who: 'char_tolga', text: 'Pipo benim. Rozet mi? Onlar gümüş, benim bir aylık maaşım. Bende ne gezer!' },
    ] },
  ],
  killer: 'char_nermin',
  intro: [
    { who: 'char_leyla', text: '{ad}, hoş geldin. İlk gecen sakin geçmeyecek. Antikacı Cemal Arıkan dükkânında ölü bulundu.', show: 'char_cemal' },
    { who: 'char_leyla', text: 'Kapı zorlanmamış. Yani katili içeri kendisi almış.', show: 'scene_antique_shop' },
    { who: 'player', text: 'Demek ki onu tanıyordu. Dükkâna bakalım.' },
  ],
  confession: [
    { who: 'player', text: 'Solaksınız, rozet yakanızda, piponuz çantanızda. Külü dükkânda bıraktınız, Nermin Hanım.' },
    { who: 'char_nermin', text: 'Sahte belgeleri bulmuştu. Yıllardır o belgelerle satış yapıyordum. Sabah polise gidecekti!' },
    { who: 'char_leyla', text: 'Fotoğrafı da bu yüzden yırttınız. Götürün.' },
    { who: 'char_leyla', text: 'İyi işti, {ad}. Ödülünü hak ettin. Şu bakımsız bahçene harcarsın artık.' },
  ],
  solveReward: 600, wrongPenalty: 100, minReward: 250,
}
