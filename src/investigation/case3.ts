import type { CaseDef } from './types.ts'

export const case3: CaseDef = {
  id: 'case3', title: '313 Numaralı Oda', victim: 'char_dul', weapon: 'item_candle', scene: 'scene_hotel', photo: 'evidence_photo',
  targetsPerRound: 8,
  body: { id: 'item_body_covered', width: 25, x: 42, y: 86 },
  items: [
    { id: 'item_candle', width: 5.5 }, { id: 'item_torn_photo', width: 7 }, { id: 'item_key', width: 5.5 }, { id: 'item_teacup', width: 6 }, { id: 'item_gramophone', width: 8 },
    { id: 'item_fan', width: 7 }, { id: 'item_heel', width: 6 }, { id: 'item_mask', width: 7 }, { id: 'item_pocket_watch', width: 5 }, { id: 'item_bouquet', width: 8 }, { id: 'item_doll', width: 7 },
  ],
  spots: [{ x: 4, y: 63 }, { x: 13, y: 61 }, { x: 22, y: 59 }, { x: 28, y: 59 }, { x: 44, y: 60 }, { x: 52, y: 68 }, { x: 73, y: 70 }, { x: 83, y: 76 }, { x: 92, y: 69 }, { x: 58, y: 74 }, { x: 10, y: 94 }, { x: 20, y: 90 }, { x: 38, y: 74 }, { x: 57, y: 94 }],
  traits: { left: 'Solak', night: 'Geceleri mum ışığında çalışıyor', pin: 'Gümüş baykuş rozeti takıyor', antique: 'Antika topluyor', tea: 'Bergamotlu çay içiyor' },
  evidence: [
    { item: 'item_body_covered', kind: 'lab', seconds: 25, trait: 'left', found: 'Mualla Seren, otelin sahibi. Asansörün önünde bulunmuş.', report: 'Otopsi: başın sağına tek, ağır bir darbe. Karşısındaki sol elini kullanmış. Katil solak.' },
    { item: 'item_candle', kind: 'lab', seconds: 16, trait: 'night', found: 'Resepsiyondaki şamdanın tabanı ezik. Silah bu olabilir.', report: 'Üzerinde kat kat taze mum var, elektrik kesintisi yokken bile yakılmış. Katil geceleri mum ışığında çalışıyor.' },
    { item: 'item_torn_photo', kind: 'photo', seconds: 0, trait: 'pin', found: 'Kasanın içinden yırtık bir fotoğraf çıktı.', report: 'Yakada gümüş bir baykuş rozeti. O koleksiyoncular kulübü yine karşımızda. Katil bu rozeti takıyor.' },
    { item: 'item_key', kind: 'lab', seconds: 20, trait: 'antique', found: '313 numaranın anahtarı değil bu. Çok daha eski.', report: 'Otelin ilk kasasının anahtarı, özenle yağlanmış. Katil antika topluyor.' },
    { item: 'item_teacup', kind: 'lab', seconds: 18, trait: 'tea', found: 'Lobideki sehpada iki fincan. Biri hiç dokunulmamış.', report: 'İçilen fincanda bergamotlu çay var. Katil bergamotlu çay içiyor.' },
  ],
  suspects: [
    { id: 'char_profesor', role: 'Otelin en eski müşterisi', age: 67, traits: ['left', 'night', 'pin', 'antique', 'tea'], talk: [
      { who: 'player', text: 'Nevzat Bey, on dokuz yıldır 313 numarada kalıyormuşsunuz.' },
      { who: 'char_profesor', text: 'Kitabımı orada yazıyorum. Geceleri, mum ışığında, yanımda bergamotlu çayımla. Lambalar düşünceyi kaçırır.' },
      { who: 'player', text: 'Yazınız ters yöne yatık.' },
      { who: 'char_profesor', text: 'Solakların kaderi. Odam eski eşya doludur, bu baykuş rozeti de kulüpten kalma. Hepsinin bir hikâyesi var.' },
    ] },
    { id: 'char_avukat', role: 'Otelin avukatı', age: 34, traits: ['left', 'pin', 'antique', 'tea'], talk: [
      { who: 'player', text: 'Elif Hanım, dün gece otelde ne işiniz vardı?' },
      { who: 'char_avukat', text: 'Satış sözleşmesi. Sol elimle iki yüz sayfa imzaladım, bergamotlu çay olmasa dayanamazdım.' },
      { who: 'player', text: 'Rozetiniz tanıdık geldi.' },
      { who: 'char_avukat', text: 'Baykuşlu mu? Antika kulübünün rozeti, ben de toplarım. Gece mi? On birde bütün ışıkları açıp uyudum, karanlıktan korkarım.' },
    ] },
    { id: 'char_kemanci', role: 'Lobi müzisyeni', age: 26, traits: ['night', 'pin', 'tea'], talk: [
      { who: 'player', text: 'İrem Hanım, son parçayı saat kaçta çaldınız?' },
      { who: 'char_kemanci', text: 'Gece yarısı. Sonra odamda mum yakıp nota yazdım, bergamotlu çayım soğudu.' },
      { who: 'player', text: 'Yayı hangi elinizle tutuyorsunuz?' },
      { who: 'char_kemanci', text: 'Sağ elimle, herkes gibi. Baykuş rozetini Mualla Hanım hediye etti. Eski eşya sevmem, evimde her şey yeni.' },
    ] },
    { id: 'char_sofor', role: 'Otelin şoförü', age: 50, traits: ['left', 'night', 'antique'], talk: [
      { who: 'player', text: 'Hasan Bey, Mualla Hanım sizi işten çıkarmış.' },
      { who: 'char_sofor', text: 'Çıkarmadı, tartıştık. Garajda mum ışığında eski bir arabayı onarıyorum, antika merakım bana pahalıya patladı.' },
      { who: 'player', text: 'Elinizdeki anahtar solak işi.' },
      { who: 'char_sofor', text: 'Doğru, solağım. Kulüp rozetleri zenginlere göre, bende yok. Çay da sevmem, sade kahve içerim.' },
    ] },
  ],
  killer: 'char_profesor',
  intro: [
    { who: 'char_leyla', text: 'Bu dosya eski bir tanıdık getiriyor, {ad}. Baykuş rozeti yine ortaya çıktı.', show: 'char_dul' },
    { who: 'char_leyla', text: 'Otel sabah satılacaktı. Sahibi, imzadan altı saat önce lobide bulundu.', show: 'scene_hotel' },
    { who: 'player', text: 'Birinin bu otelin satılmasını hiç istemediği belli.' },
  ],
  confession: [
    { who: 'player', text: 'Satılan yalnız bir otel değildi, Nevzat Bey. 313 numaranın duvarında ne var?' },
    { who: 'char_profesor', text: 'On dokuz yıl... Duvarın arkasında kulübün defteri var. Yıkım ekibi gelince bütün isimler ortaya çıkacaktı.' },
    { who: 'char_leyla', text: 'Duvarı açtık. Defter boş, Profesör. Biri sizden önce davranmış.' },
    { who: 'char_leyla', text: 'Baykuş Kulübü... Bu işin arkası var, {ad}. Gözünü açık tut.' },
  ],
  solveReward: 1000, wrongPenalty: 150, minReward: 400,
}
