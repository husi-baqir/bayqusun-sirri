import type { CaseDef } from './types.ts'

export const case2: CaseDef = {
  id: 'case2', title: 'Sahne Tozu Cinayeti', victim: 'char_selin', weapon: 'item_glass', scene: 'scene_theatre', photo: 'evidence_photo2',
  targetsPerRound: 8,
  body: { id: 'item_body2', width: 27, x: 56, y: 86 },
  items: [
    { id: 'item_glass', width: 4.5 }, { id: 'item_torn_poster', width: 7 }, { id: 'item_cane_tip', width: 4 }, { id: 'item_chess', width: 4 },
    { id: 'item_fan', width: 7 }, { id: 'item_wig', width: 7 }, { id: 'item_opera_glasses', width: 6 }, { id: 'item_bouquet', width: 8 },
    { id: 'item_candle', width: 5.5 }, { id: 'item_heel', width: 6 }, { id: 'item_mask', width: 6.5 },
  ],
  // Makyaj masası, tabure, şezlong, sandık, halı ve zemin
  spots: [
    { x: 7, y: 62 }, { x: 16, y: 60 }, { x: 25, y: 58 }, { x: 33, y: 56 }, { x: 32, y: 74 }, { x: 46, y: 62 }, { x: 55, y: 65 }, { x: 72, y: 74 },
    { x: 79, y: 92 }, { x: 90, y: 78 }, { x: 83, y: 66 }, { x: 20, y: 90 }, { x: 34, y: 93 }, { x: 64, y: 70 }, { x: 95, y: 93 },
  ],
  traits: { scratch: 'Elinde tırmık izi var', almond: 'Badem likörü içiyor', scarf: 'Kırmızı fular takıyor', cane: 'Baston kullanıyor', chess: 'Satranç oynuyor' },
  evidence: [
    { item: 'item_body2', kind: 'lab', seconds: 25, trait: 'scratch', found: 'Selin Varol... Tırnaklarının altında bir şey var. Otopsi şart.', report: 'Otopsi: zehirlenme. Kurban ölmeden önce birini tırmalamış. Katilin elinde tırmık izi var.' },
    { item: 'item_glass', kind: 'lab', seconds: 15, trait: 'almond', found: 'Kadehin dibinde tortu kalmış. Zehir bununla verilmiş olabilir.', report: 'Zehir, badem likörünün içine karıştırılmış. Kadehi hazırlayan aynı şişeden içmiş. Katil badem likörü içiyor.' },
    { item: 'item_torn_poster', kind: 'photo', seconds: 0, trait: 'scarf', found: 'Biri bu fotoğrafı kulisten söküp parçalamış. Birleştirelim.', report: 'Fotoğrafta kulis kapısında kırmızı fularlı biri duruyor. Katil kırmızı fular takıyor.' },
    { item: 'item_cane_tip', kind: 'lab', seconds: 18, trait: 'cane', found: 'Küçük bir lastik uç. Neyin parçası bu?', report: 'Baston lastiği, yeni kopmuş. Katil baston kullanıyor.' },
    { item: 'item_chess', kind: 'lab', seconds: 20, trait: 'chess', found: 'Makyaj masasında tek başına bir satranç taşı mı?', report: 'Taş her gün elde tutulmaktan parlamış. Sahibinin cebinden düşmüş. Katil satranç oynuyor.' },
  ],
  suspects: [
    { id: 'char_kerem', role: 'Yönetmen', age: 52, traits: ['scratch', 'almond', 'scarf', 'cane', 'chess'], talk: [
      { who: 'player', text: 'Kerem Bey, prova saat kaçta bitti?' },
      { who: 'char_kerem', text: 'Onda. Sonra odamda tek başıma satranç çalıştım. Yanında bir kadeh badem likörü, eski alışkanlık.' },
      { who: 'player', text: 'Elinizdeki çizik yeni görünüyor.' },
      { who: 'char_kerem', text: 'Dekor çivisi. Bastonum kaydı, tutunurken oldu. Fularımı bile yırtıyordum.' },
    ] },
    { id: 'char_derya', role: 'Rakip oyuncu', age: 38, traits: ['scratch', 'almond', 'scarf', 'chess'], talk: [
      { who: 'player', text: 'Derya Hanım, başrolü istiyormuşsunuz.' },
      { who: 'char_derya', text: 'Kim istemez? Ama ben rakibimi satranç tahtasında yenerim, zehirle değil.' },
      { who: 'player', text: 'Zehirden size kim bahsetti?' },
      { who: 'char_derya', text: 'Bütün kulis konuşuyor! Badem likörüm bile boğazıma dizildi. Şu çizik mi? Kedimin işi. Kırmızı fularımı takıp merdivenleri koşarak çıktım, bana ihtiyar muamelesi yapmayın.' },
    ] },
    { id: 'char_bulent', role: 'Tiyatro eleştirmeni', age: 61, traits: ['almond', 'scarf', 'cane', 'chess'], talk: [
      { who: 'player', text: 'Bülent Bey, Selin Hanım hakkında ağır yazılar yazmışsınız.' },
      { who: 'char_bulent', text: 'Kalemim ağırdır, elim değil. Bakın, bu eller piyanist eli: tek bir çizik bulamazsınız.' },
      { who: 'player', text: 'Dün gece kuliste miydiniz?' },
      { who: 'char_bulent', text: 'Fuayede satranç oynadım, badem likörümü içtim. Kırmızı fularım boynumda, bastonum elimde, o dik merdiveni inmem on dakika sürer.' },
    ] },
    { id: 'char_melis', role: 'Kostüm tasarımcısı', age: 27, traits: ['scratch', 'almond', 'chess'], talk: [
      { who: 'player', text: 'Melis, kostümü en son sen mi düzelttin?' },
      { who: 'char_melis', text: 'Evet, dokuz buçukta. Ellerim iğne ve tırmık içinde, işim bu.' },
      { who: 'player', text: 'Kırmızı bir fuların var mı?' },
      { who: 'char_melis', text: 'Kırmızı bana yakışmaz, hiç takmam. Molada satranç oynadık, Kerem Bey likör ikram etti. Bir yudum aldım, badem tadı hoşuma gider.' },
    ] },
  ],
  killer: 'char_kerem',
  intro: [
    { who: 'char_leyla', text: '{ad}, antikacı dosyası herkesin dilinde. Yeni dosyan daha zor: tiyatro yıldızı Selin Varol, kendi makyaj odasında ölü bulundu.', show: 'char_selin' },
    { who: 'char_leyla', text: 'Prova bitmişti, kapılar kilitliydi. Kuliste yalnız dört kişi vardı.', show: 'scene_theatre' },
    { who: 'player', text: 'Dört kişi, dört hikâye. Perdeyi biz açalım.' },
  ],
  confession: [
    { who: 'player', text: 'Bastonunuzun lastiği, satranç taşınız, elinizdeki tırmık. Hepsi o odadaydı, Kerem Bey.' },
    { who: 'char_kerem', text: 'Tiyatroyu satıp yurt dışına gidecekti! Otuz yılımı bu sahneye verdim. Onsuz perde açılır sandım.' },
    { who: 'char_leyla', text: 'Perde kapandı, Kerem Bey. Götürün.' },
    { who: 'char_leyla', text: 'İki dosya, iki katil. Adın duyulmaya başladı, {ad}. Sıradaki dosya daha da karışık olacak.' },
  ],
  solveReward: 900, wrongPenalty: 150, minReward: 350,
}
