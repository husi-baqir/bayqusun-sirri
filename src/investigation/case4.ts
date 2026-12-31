import type { CaseDef } from './types.ts'

export const case4: CaseDef = {
  id: 'case4', title: 'Son Gösteri', victim: 'char_boksor', weapon: 'item_glass', scene: 'scene_circus', photo: 'evidence_photo2',
  targetsPerRound: 9,
  body: { id: 'item_body_covered', width: 24, x: 48, y: 84 },
  items: [
    { id: 'item_glass', width: 4.5 }, { id: 'item_torn_poster', width: 7 }, { id: 'item_wig', width: 7 }, { id: 'item_compass', width: 5.5 }, { id: 'item_ash', width: 6 }, { id: 'item_mask', width: 7 },
    { id: 'item_doll', width: 7 }, { id: 'item_chess', width: 4 }, { id: 'item_heel', width: 6 }, { id: 'item_fan', width: 7 }, { id: 'item_opera_glasses', width: 6 }, { id: 'item_key', width: 5.5 },
  ],
  spots: [{ x: 7, y: 88 }, { x: 16, y: 88 }, { x: 30, y: 84 }, { x: 33, y: 70 }, { x: 41, y: 74 }, { x: 58, y: 66 }, { x: 50, y: 70 }, { x: 69, y: 73 }, { x: 76, y: 79 }, { x: 88, y: 88 }, { x: 95, y: 92 }, { x: 24, y: 94 }, { x: 66, y: 86 }, { x: 14, y: 58 }, { x: 86, y: 60 }],
  traits: { wool: 'Yün giysi giyiyor', almond: 'Badem likörü içiyor', scarf: 'Kırmızı fular takıyor', wig: 'Peruk takıyor', sea: 'Denizcilikle uğraşıyor', pipe: 'Pipo içiyor' },
  evidence: [
    { item: 'item_body_covered', kind: 'lab', seconds: 28, trait: 'wool', found: 'Cihan Yıldız, sirkin güçlü adamı. Bu adamı devirmek kolay olmamalı.', report: 'Otopsi: zehirlenme, darbe izi yok. Avucunda kalın yün lifleri var. Katil yün giyiyor.' },
    { item: 'item_glass', kind: 'lab', seconds: 18, trait: 'almond', found: 'Topun arkasında bir kadeh. Gösteriden sonra kutlama mı yapmışlar?', report: 'Zehir badem likörünün içinde. Şişeyi getiren bu içkiyi iyi tanıyor. Katil badem likörü içiyor.' },
    { item: 'item_torn_poster', kind: 'photo', seconds: 0, trait: 'scarf', found: 'Sihirbaz kutusunun içinden yırtık bir fotoğraf çıktı.', report: 'Kapıda kırmızı fularlı biri. Kurban bu fotoğrafı bir sebeple saklamış. Katil kırmızı fular takıyor.' },
    { item: 'item_wig', kind: 'lab', seconds: 20, trait: 'wig', found: 'Palyaçonunki değil bu, çok daha pahalı bir peruk.', report: 'Günlük kullanım için yapılmış, tutkalı taze. Katil peruk takıyor.' },
    { item: 'item_compass', kind: 'lab', seconds: 22, trait: 'sea', found: 'Çadırın ortasında bir gemici pusulası.', report: 'Kapağında deniz tuzu var. Katil denizcilikle uğraşıyor.' },
    { item: 'item_ash', kind: 'lab', seconds: 24, trait: 'pipe', found: 'Kundaklanmasın diye çadırda sigara yasak. Bu kül nereden?', report: 'Pipo tütünü. Kurala aldırmayan biri. Katil pipo içiyor.' },
  ],
  suspects: [
    { id: 'char_denizci', role: 'Sirkin yeni ortağı', age: 48, traits: ['wool', 'almond', 'scarf', 'wig', 'sea', 'pipe'], talk: [
      { who: 'player', text: 'Rıza Bey, bir kaptan neden sirk satın alır?' },
      { who: 'char_denizci', text: 'Denizden yoruldum. Gemi hâlâ duruyor ama, yılda iki kez açılırım. Pipomu da orada öğrendim.' },
      { who: 'player', text: 'Berenizi hiç çıkarmıyorsunuz.' },
      { who: 'char_denizci', text: 'Altı kel de ondan. Dışarıda peruk takarım, bugün rüzgârda uçtu gitti. Yün kazak, kırmızı fular, bir kadeh badem likörü... denizci böyle ısınır.' },
    ] },
    { id: 'char_kemanci', role: 'Orkestranın kemancısı', age: 26, traits: ['wool', 'almond', 'scarf', 'wig', 'pipe'], talk: [
      { who: 'player', text: 'İrem Hanım, kurbanla aranız iyi miydi?' },
      { who: 'char_kemanci', text: 'Ağabeyim gibiydi. Gösteriden sonra bana hep badem likörü getirirdi, birlikte içerdik.' },
      { who: 'player', text: 'Sahne kıyafetinizi anlatır mısınız?' },
      { who: 'char_kemanci', text: 'Peruk, kırmızı fular, altına yün hırka, çadır buz gibi. Pipo da babamdan kaldı, gülmeyin. Deniz mi? Vapurda bile midem bulanır.' },
    ] },
    { id: 'char_galerici', role: 'Sirkin afiş ressamı', age: 39, traits: ['almond', 'scarf', 'wig', 'sea', 'pipe'], talk: [
      { who: 'player', text: 'Lale Hanım, gerçek saçınız değil sanırım.' },
      { who: 'char_galerici', text: 'Platin peruk, markam oldu. Kırmızı fularım da öyle. Yelkenli yarışlarında bile çıkarmam.' },
      { who: 'player', text: 'Gece neredeydiniz?' },
      { who: 'char_galerici', text: 'Karavanda. Pipo, badem likörü ve boş bir tuval. Yün mü? Dokununca kaşınırım, dolabımda bile yok.' },
    ] },
    { id: 'char_gazeteci', role: 'Sirki izleyen muhabir', age: 29, traits: ['wool', 'scarf', 'wig', 'sea', 'pipe'], talk: [
      { who: 'player', text: 'Emre Bey, sirkte üç haftadır ne arıyorsunuz?' },
      { who: 'char_gazeteci', text: 'Gizli çalışıyordum: peruk, kırmızı fular, yün palto. Bir de pipo, daha yaşlı göstersin diye. Sonra alıştım.' },
      { who: 'player', text: 'Neyin peşindeydiniz?' },
      { who: 'char_gazeteci', text: 'Kaçakçılık. Kendi teknemle limanda gemileri izledim. İçki teklif ettiler, almadım. Ağzıma alkol koymam.' },
    ] },
    { id: 'char_asci', role: 'Sirkin aşçısı', age: 45, traits: ['wool', 'almond', 'wig', 'sea', 'pipe'], talk: [
      { who: 'player', text: 'Orhan Bey, kurbanın son yemeğini siz verdiniz.' },
      { who: 'char_asci', text: 'Verdim, ben de aynı tencereden yedim. Üstüne bir yudum badem likörü, bir pipo. Yirmi yıl gemi aşçılığı yaptım, zehri kokusundan tanırım.' },
      { who: 'player', text: 'Fotoğraftaki siz misiniz?' },
      { who: 'char_asci', text: 'Fular mı? Boynuma bir şey dolamam, mutfakta tehlikelidir. Yün yelek tamam, peruk da tamam, kel kafaya ter damlar. Ama fular asla.' },
    ] },
  ],
  killer: 'char_denizci',
  intro: [
    { who: 'char_leyla', text: 'Seyirci alkışlarken kimse fark etmemiş. Güçlü adam selama çıkmamış.', show: 'char_boksor' },
    { who: 'char_leyla', text: 'Beş kişi çadırdaydı, {ad}. Beşinin de saklayacak bir şeyi var.', show: 'scene_circus' },
    { who: 'player', text: 'Işıkları yakın. Bu kez numarayı biz bozacağız.' },
  ],
  confession: [
    { who: 'player', text: 'Sirk için değil, topun namlusu için geldiniz. İçindekiler gümrükten böyle geçiyordu.' },
    { who: 'char_denizci', text: 'Topu tek başına kaldırdı, ağırlığını anladı. Güçlü adam işte! Bir kadeh teklif ettim, son kez kadeh kaldırdık.' },
    { who: 'char_leyla', text: 'Namludan on iki gümüş baykuş çıktı. Hepsi yeni dökülmüş.' },
    { who: 'char_leyla', text: 'Kulüp büyüyor, {ad}. Birisi yeni üyeler topluyor.' },
  ],
  solveReward: 1200, wrongPenalty: 200, minReward: 450,
}
