import type { CaseDef } from './types.ts'

export const case5: CaseDef = {
  id: 'case5', title: 'Baykuş Kulübü', victim: 'char_gazeteci', weapon: 'item_letter_opener', scene: 'scene_metro', photo: 'evidence_photo',
  targetsPerRound: 10,
  body: { id: 'item_body_covered', width: 24, x: 30, y: 91 },
  items: [
    { id: 'item_letter_opener', width: 7 }, { id: 'item_torn_photo', width: 7 }, { id: 'item_pocket_watch', width: 5 }, { id: 'item_opera_glasses', width: 6 }, { id: 'item_cane_tip', width: 4 }, { id: 'item_bouquet', width: 8 },
    { id: 'item_key', width: 5.5 }, { id: 'item_teacup', width: 6 }, { id: 'item_mask', width: 7 }, { id: 'item_gramophone', width: 8 }, { id: 'item_chess', width: 4 }, { id: 'item_doll', width: 7 },
  ],
  spots: [{ x: 39, y: 77 }, { x: 47, y: 65 }, { x: 36, y: 61 }, { x: 25, y: 61 }, { x: 18, y: 78 }, { x: 8, y: 86 }, { x: 47, y: 80 }, { x: 55, y: 86 }, { x: 62, y: 94 }, { x: 50, y: 94 }, { x: 6, y: 95 }, { x: 90, y: 72 }, { x: 77, y: 68 }, { x: 55, y: 70 }, { x: 21, y: 70 }],
  traits: { scratch: 'Elinde tırmık izi var', letters: 'Mektupla yazışıyor', pin: 'Gümüş baykuş rozeti takıyor', watch: 'Köstekli saat taşıyor', opera: 'Operaya gidiyor', rose: 'Gül yetiştiriyor' },
  evidence: [
    { item: 'item_body_covered', kind: 'lab', seconds: 30, trait: 'scratch', found: 'Emre Tunç... Sirkte konuştuğumuz gazeteci. Yaklaşmış olmalı.', report: 'Otopsi: tek kesici darbe. Emre kendini savunmuş, tırnaklarında deri var. Katilin elinde tırmık izi var.' },
    { item: 'item_letter_opener', kind: 'lab', seconds: 20, trait: 'letters', found: 'Cemal Arıkan dosyasındakinin aynısı. Takım hâlinde satılmış.', report: 'Kabzasında mühür mumu var. Katil hâlâ mektupla yazışıyor.' },
    { item: 'item_torn_photo', kind: 'photo', seconds: 0, trait: 'pin', found: 'Emre bu fotoğrafı ayakkabısının içine saklamış.', report: 'Kulübün kurucusu. Yüzü yok, rozeti var. Katil gümüş baykuş rozeti takıyor.' },
    { item: 'item_pocket_watch', kind: 'lab', seconds: 24, trait: 'watch', found: 'Saat 00.13’te durmuş. Son trenden bir dakika sonra.', report: 'Zinciri boğuşmada kopmuş. Katil köstekli saat taşıyor.' },
    { item: 'item_opera_glasses', kind: 'lab', seconds: 22, trait: 'opera', found: 'Metro istasyonunda opera dürbünü. Emre’yi karşı perondan izlemiş.', report: 'Kılıfında dün geceye ait bilet koçanı var. Katil operaya gidiyor.' },
    { item: 'item_bouquet', kind: 'lab', seconds: 26, trait: 'rose', found: 'Cesedin yanına gül bırakmış. Özür mü, imza mı?', report: 'Nadir bir tür, evde yetiştirilmiş. Katil gül yetiştiriyor.' },
  ],
  suspects: [
    { id: 'char_doktor', role: 'Emre’nin doktoru', age: 42, traits: ['scratch', 'letters', 'pin', 'watch', 'opera', 'rose'], talk: [
      { who: 'player', text: 'Zeynep Hanım, Emre sizi neden arıyordu?' },
      { who: 'char_doktor', text: 'Uyuyamıyordu, takip edildiğini söylüyordu. Ona mektup yazmasını önerdim, ben de öyle yaparım. El yazısı insanı sakinleştirir.' },
      { who: 'player', text: 'Eliniz sargılı.' },
      { who: 'char_doktor', text: 'Güllerim. Seramda kırk tür var, hepsi tırmalar. Akşam operadaydım, köstekli saatim koltuğa takıldı, zinciri koptu. Rozetim mi? Rahmetli hocamdan.' },
    ] },
    { id: 'char_galerici', role: 'Galeri sahibi', age: 39, traits: ['scratch', 'letters', 'pin', 'watch', 'opera'], talk: [
      { who: 'player', text: 'Lale Hanım, galerinizde on iki gümüş baykuş satılmış.' },
      { who: 'char_galerici', text: 'Sanat eseri diye aldım. Birini kendime ayırdım, yakamda. Alıcıyla yalnız mektupla yazıştık, adını hiç vermedi.' },
      { who: 'player', text: 'Dün gece?' },
      { who: 'char_galerici', text: 'Operadaydım, köstekli saatime bakıp durdum, çok uzundu. Elimdeki çizik çerçeve camından. Çiçek mi? Kaktüsü bile kuruttum.' },
    ] },
    { id: 'char_hemsire', role: 'Gece hemşiresi', age: 31, traits: ['scratch', 'letters', 'watch', 'opera', 'rose'], talk: [
      { who: 'player', text: 'Sevgi Hanım, cesedi siz bulmuşsunuz.' },
      { who: 'char_hemsire', text: 'Son trenden indim, operadan dönüyordum. Nabzına köstekli saatimle baktım, meslek alışkanlığı.' },
      { who: 'player', text: 'Yanındaki gülleri tanıdınız mı?' },
      { who: 'char_hemsire', text: 'Balkonumda ben de yetiştiririm, elim hep çizik. Ama bunlar bambaşka. Rozet mi? Takmam, forma yasak eder. Anneme her hafta mektup yazarım, başka bir sırrım yok.' },
    ] },
    { id: 'char_avukat', role: 'Avukat', age: 34, traits: ['scratch', 'letters', 'pin', 'opera', 'rose'], talk: [
      { who: 'player', text: 'Elif Hanım, otel dosyasından sonra yine karşılaştık.' },
      { who: 'char_avukat', text: 'Rozetimi hâlâ takıyorum, saklayacak bir şeyim yok. Emre bana mektup yazdı, ben de yazdım: polise git, dedim.' },
      { who: 'player', text: 'Gitmedi. Siz neredeydiniz?' },
      { who: 'char_avukat', text: 'Operada, sonra bahçemde. Gülleri gece budarım, ellerime bakın, delik deşik. Saat mi? Telefonum yeter, köstekli saat müzelik.' },
    ] },
    { id: 'char_sofor', role: 'Taksi şoförü', age: 50, traits: ['scratch', 'pin', 'watch', 'opera', 'rose'], talk: [
      { who: 'player', text: 'Hasan Bey, Emre son yolculuğunu sizinle yapmış.' },
      { who: 'char_sofor', text: 'İstasyona bıraktım. Üstü kalsın dedi, bir de şu baykuş rozetini verdi. Köstekli saatime baktım, on ikiye beş vardı.' },
      { who: 'player', text: 'Sizi operada görenler var.' },
      { who: 'char_sofor', text: 'Şoförler operaya gidemez mi? Gül de yetiştiririm, elimdeki tırmık ondan. Ama mektupmuş, zarfmış... en son ilkokulda yazdım.' },
    ] },
  ],
  killer: 'char_doktor',
  intro: [
    { who: 'char_leyla', text: 'Emre bu gece beni aradı, {ad}. "Baykuşun kim olduğunu biliyorum" dedi. Buluşmaya gelmedi.', show: 'char_gazeteci' },
    { who: 'char_leyla', text: 'Son tren 00.12’de kalkmış. Peron o saatte boş olmalıydı.', show: 'scene_metro' },
    { who: 'player', text: 'Dükkân, otel, sirk... Hepsi buraya çıkıyordu. Bu gece bitiriyoruz.' },
  ],
  confession: [
    { who: 'player', text: 'Kurucu sizsiniz, Zeynep Hanım. Hastalarınızın sırlarını dinlediniz, sonra onlara birer rozet taktınız.' },
    { who: 'char_doktor', text: 'Ben kimseyi zorlamadım. Herkes sırrını saklayacak birini arar. Ben yalnız sakladım... ve gerektiğinde hatırlattım.' },
    { who: 'char_doktor', text: 'Emre’ye acı çektirmedim. Gülleri de bu yüzden bıraktım.' },
    { who: 'char_leyla', text: 'Kulüp dağıldı, {ad}. Ama bu şehirde sır bitmez. Telefon çalıyor bile.' },
  ],
  solveReward: 1500, wrongPenalty: 200, minReward: 600,
}
