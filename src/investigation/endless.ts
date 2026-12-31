import { honorific, lower, t } from '../i18n/index.ts'
import type { CaseDef, Evidence, Line, Suspect } from './types.ts'

/** Tohumlu rastgele: aynı dava numarası her zaman aynı dosyayı verir, kayıt bozulmaz. */
function rng(seed: number) {
  let s = (seed * 2654435761) >>> 0
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
type Rnd = () => number
const pick = <T,>(r: Rnd, l: readonly T[]) => l[Math.floor(r() * l.length)]
function mix<T>(r: Rnd, l: readonly T[]) { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }

export interface Place { scene: string; name: string; body: { x: number; y: number; width: number }; spots: { x: number; y: number }[]; open: string[] }
export const PLACES: Place[] = [
  { scene: 'scene_street', name: 'Yağmurlu Sokak', body: { x: 60, y: 86, width: 24 }, open: ['Yağmur izleri siliyor, acele etmeliyiz.', 'Sokağın ortasında, herkesin gözü önünde. Ama kimse bir şey görmemiş.'],
    spots: [{ x: 9, y: 88 }, { x: 19, y: 78 }, { x: 33, y: 90 }, { x: 45, y: 77 }, { x: 34, y: 60 }, { x: 57, y: 66 }, { x: 69, y: 61 }, { x: 78, y: 63 }, { x: 89, y: 77 }, { x: 82, y: 90 }, { x: 94, y: 92 }, { x: 13, y: 59 }, { x: 22, y: 94 }, { x: 74, y: 78 }] },
  { scene: 'scene_train', name: 'Gece Treni', body: { x: 50, y: 87, width: 25 }, open: ['Tren bir sonraki istasyona kadar durmayacak. Katil hâlâ içeride.', 'Vagonun iki kapısı da içeriden kilitliydi.'],
    spots: [{ x: 12, y: 70 }, { x: 20, y: 70 }, { x: 28, y: 69 }, { x: 71, y: 70 }, { x: 79, y: 71 }, { x: 88, y: 70 }, { x: 34, y: 83 }, { x: 67, y: 83 }, { x: 44, y: 69 }, { x: 56, y: 69 }, { x: 48, y: 49 }, { x: 14, y: 90 }, { x: 84, y: 90 }, { x: 24, y: 60 }] },
  { scene: 'scene_harbor', name: 'Sisli Liman', body: { x: 50, y: 85, width: 25 }, open: ['Sis yüzünden bekçi hiçbir şey görmemiş, yalnız ayak sesi duymuş.', 'Son gemi gece yarısı kalkmış. Katil karada kaldı.'],
    spots: [{ x: 23, y: 71 }, { x: 34, y: 70 }, { x: 45, y: 68 }, { x: 56, y: 67 }, { x: 66, y: 70 }, { x: 71, y: 57 }, { x: 91, y: 62 }, { x: 97, y: 66 }, { x: 84, y: 73 }, { x: 73, y: 88 }, { x: 90, y: 94 }, { x: 36, y: 95 }, { x: 14, y: 92 }, { x: 27, y: 88 }] },
  { scene: 'scene_museum', name: 'Müze', body: { x: 50, y: 86, width: 25 }, open: ['Alarm hiç çalmamış. Demek ki biri şifreyi biliyordu.', 'Müze kapandıktan sonra içeride yalnız davetliler kalmış.'],
    spots: [{ x: 23, y: 71 }, { x: 29, y: 71 }, { x: 13, y: 86 }, { x: 34, y: 80 }, { x: 44, y: 77 }, { x: 54, y: 77 }, { x: 63, y: 78 }, { x: 72, y: 77 }, { x: 20, y: 92 }, { x: 31, y: 93 }, { x: 72, y: 92 }, { x: 80, y: 84 }, { x: 92, y: 71 }, { x: 58, y: 66 }] },
  { scene: 'scene_park', name: 'Şehir Parkı', body: { x: 50, y: 86, width: 25 }, open: ['Parkın kapıları gece on birde kilitlenmiş. Duvar da tırmanılacak gibi değil.', 'Köpeğini gezdiren biri bulmuş. Hâlâ titriyor.'],
    spots: [{ x: 19, y: 76 }, { x: 27, y: 74 }, { x: 10, y: 90 }, { x: 24, y: 92 }, { x: 33, y: 92 }, { x: 41, y: 76 }, { x: 52, y: 74 }, { x: 62, y: 73 }, { x: 77, y: 62 }, { x: 70, y: 82 }, { x: 79, y: 80 }, { x: 90, y: 72 }, { x: 74, y: 94 }, { x: 95, y: 93 }] },
]

PLACES.push(
  { scene: 'scene_hotel', name: 'Büyük Otel', body: { x: 42, y: 86, width: 24 }, open: ['Kapıcı o gece kimsenin çıkmadığına yemin ediyor.', 'Asansör iki kat arasında durdurulmuş. Tesadüf değil.'],
    spots: [{ x: 4, y: 63 }, { x: 13, y: 61 }, { x: 22, y: 59 }, { x: 28, y: 59 }, { x: 44, y: 60 }, { x: 52, y: 68 }, { x: 73, y: 70 }, { x: 83, y: 76 }, { x: 92, y: 69 }, { x: 58, y: 74 }, { x: 10, y: 94 }, { x: 20, y: 90 }, { x: 38, y: 74 }, { x: 57, y: 94 }] },
  { scene: 'scene_circus', name: 'Sirk Çadırı', body: { x: 48, y: 84, width: 24 }, open: ['Gösteri bitmiş, ışıklar sönmüş. Beş dakika sonra çığlık duyulmuş.', 'Çadırın tek çıkışı vardı, o da kilitliydi.'],
    spots: [{ x: 7, y: 88 }, { x: 16, y: 88 }, { x: 30, y: 84 }, { x: 33, y: 70 }, { x: 41, y: 74 }, { x: 58, y: 66 }, { x: 50, y: 70 }, { x: 69, y: 73 }, { x: 76, y: 79 }, { x: 88, y: 88 }, { x: 95, y: 92 }, { x: 24, y: 94 }, { x: 66, y: 86 }, { x: 14, y: 58 }, { x: 86, y: 60 }] },
  { scene: 'scene_metro', name: 'Son Metro', body: { x: 30, y: 91, width: 24 }, open: ['Kameralar on üç dakika boyunca kararmış.', 'Son tren kalkmış, peronda bir kişi eksilmemiş, bir kişi hiç kalkmamış.'],
    spots: [{ x: 39, y: 77 }, { x: 47, y: 65 }, { x: 36, y: 61 }, { x: 25, y: 61 }, { x: 18, y: 78 }, { x: 8, y: 86 }, { x: 47, y: 80 }, { x: 55, y: 86 }, { x: 62, y: 94 }, { x: 50, y: 94 }, { x: 6, y: 95 }, { x: 90, y: 72 }, { x: 77, y: 68 }, { x: 55, y: 70 }, { x: 21, y: 70 }] },
  { scene: 'scene_dig', name: 'Kazı Kampı', body: { x: 57, y: 91, width: 23 }, open: ['En yakın köy iki saat uzakta. Katil hâlâ kampta.', 'Kum fırtınası izleri sildi, geriye yalnız eşyalar kaldı.'],
    spots: [{ x: 9, y: 84 }, { x: 20, y: 74 }, { x: 28, y: 74 }, { x: 33, y: 92 }, { x: 43, y: 74 }, { x: 53, y: 78 }, { x: 62, y: 80 }, { x: 75, y: 84 }, { x: 85, y: 86 }, { x: 92, y: 70 }, { x: 85, y: 52 }, { x: 12, y: 56 }, { x: 40, y: 92 }, { x: 96, y: 92 }] },
  { scene: 'scene_cabin', name: 'Kar Altındaki Kulübe', body: { x: 63, y: 87, width: 24 }, open: ['Yol üç gündür kapalı. Kulübeye kimse girip çıkmamış.', 'Telsiz bozulmuş. Belki de biri bozmuş.'],
    spots: [{ x: 9, y: 64 }, { x: 17, y: 63 }, { x: 26, y: 64 }, { x: 6, y: 88 }, { x: 30, y: 77 }, { x: 44, y: 72 }, { x: 56, y: 66 }, { x: 70, y: 68 }, { x: 77, y: 60 }, { x: 88, y: 66 }, { x: 91, y: 54 }, { x: 36, y: 90 }, { x: 18, y: 94 }, { x: 88, y: 94 }] },
)

interface Person { id: string; name: string; hon: string; role: string; age: number }
/** Hikâye davalarında ölen veya tutuklananlar burada yok */
export const CAST: Person[] = [
  { id: 'char_sofor', name: 'Hasan Gür', hon: 'Hasan Bey', role: 'Taksi şoförü', age: 50 },
  { id: 'char_avukat', name: 'Elif Karaca', hon: 'Elif Hanım', role: 'Avukat', age: 34 },
  { id: 'char_asci', name: 'Orhan Pala', hon: 'Orhan Bey', role: 'Aşçıbaşı', age: 45 },
  { id: 'char_kemanci', name: 'İrem Solmaz', hon: 'İrem Hanım', role: 'Kemancı', age: 26 },
  { id: 'char_galerici', name: 'Lale Ersoy', hon: 'Lale Hanım', role: 'Galeri sahibi', age: 39 },
  { id: 'char_hemsire', name: 'Sevgi Aydın', hon: 'Sevgi Hanım', role: 'Hemşire', age: 31 },
  { id: 'char_sihirbaz', name: 'Selim Oray', hon: 'Selim Bey', role: 'Sihirbaz', age: 44 },
  { id: 'char_arkeolog', name: 'Defne Uçar', hon: 'Defne Hanım', role: 'Arkeolog', age: 37 },
  { id: 'char_banker', name: 'Kenan Baysal', hon: 'Kenan Bey', role: 'Banka müdürü', age: 58 },
  { id: 'char_muhabir', name: 'Meryem Çelik', hon: 'Meryem Hanım', role: 'Haber spikeri', age: 30 },
  { id: 'char_kondoktor', name: 'İsmail Duran', hon: 'İsmail Bey', role: 'Tren kondüktörü', age: 53 },
  { id: 'char_bale', name: 'Nadya Koral', hon: 'Nadya Hanım', role: 'Bale öğretmeni', age: 48 },
  { id: 'char_piyanist', name: 'Deniz Akman', hon: 'Deniz Bey', role: 'Piyanist', age: 25 },
  { id: 'char_yargic', name: 'Suzan Erdem', hon: 'Suzan Hanım', role: 'Emekli yargıç', age: 60 },
  { id: 'char_rehber', name: 'Kemal Taş', hon: 'Kemal Bey', role: 'Dağ rehberi', age: 41 },
  { id: 'char_cicekci', name: 'Pelin Güneş', hon: 'Pelin Hanım', role: 'Çiçekçi', age: 33 },
  { id: 'char_general', name: 'Fahri Tekin', hon: 'Fahri Bey', role: 'Emekli general', age: 70 },
  { id: 'char_modaci', name: 'Jale Sönmez', hon: 'Jale Hanım', role: 'Modacı', age: 45 },
]

interface Trait { id: string; label: string; item?: string; found?: string; report: string; yes: string[]; no: string[] }
/** Cesetten anlaşılan özellikler */
export const BODY_TRAITS: Trait[] = [
  { id: 'left', label: 'Solak', report: 'İzlerin açısı şaşmaz: saldırgan sol elini kullanmış.', yes: ['Tutanağı sol elimle imzalarım, sakıncası yoksa.', 'Kalemi sola alayım, sağ elim yalnız süs.'], no: ['Sol elimle kapı bile açamam, sağlağım.', 'İmza mı? Sağ elimle, herkes gibi.'] },
  { id: 'scratch', label: 'Elinde tırmık izi var', report: 'Kurbanın tırnaklarında deri parçası var. Katilin elinde tırmık izi olmalı.', yes: ['Elimdeki çizik mi? Bahçedeki dikenlerden.', 'Bu tırmık eski bir kedinin hatırası, taze görünüyor ama.'], no: ['Ellerime bakın, tek çizik yok.', 'Eldivensiz iş yapmam, ellerim tertemizdir.'] },
  { id: 'wool', label: 'Yün giysi giyiyor', report: 'Kurbanın avucunda kalın yün lifleri var. Katil yün giyiyordu.', yes: ['Yün olmadan çıkmam, çok üşürüm.', 'O gece yün kazağım üzerimdeydi, hava ayazdı.'], no: ['Yün mü? Kaşıntı yapar, dolabımda bile yok.', 'Yalnız pamuklu giyerim, yüne alerjim var.'] },
  { id: 'dye', label: 'Saçını boyuyor', report: 'Kurbanın yakasında boyalı bir saç teli var. Katil saçını boyuyor.', yes: ['Saçımın rengi mi? Kuaför sırrı, ama evet, boya.', 'Her ay saçımı boyatırım, o gün de boyatmıştım.'], no: ['Saçıma boya değdirmem, ne görüyorsanız o.', 'Boya kokusuna dayanamam, saçım doğal.'] },
]
export const ITEM_TRAITS: Trait[] = [
  { id: 'pipe', label: 'Pipo içiyor', item: 'item_ash', found: 'Taze kül. Kurban tütün içmezmiş.', report: 'Pipo tütünü, birkaç saatlik. Katil pipo içiyor.', yes: ['Pipomu yakabilir miyim? Sinirlerime iyi geliyor.', 'Akşam pipomu tüttürürüm, tek kötü huyum.'], no: ['Tütün mü? Dumanından bile başım ağrır.', 'Hayatımda pipo içmedim.'] },
  { id: 'chess', label: 'Satranç oynuyor', item: 'item_chess', found: 'Tek başına bir satranç taşı. Takımı nerede?', report: 'Taş elde tutulmaktan parlamış. Katil satranç oynuyor.', yes: ['Her pazar satranç oynarım, kolay kolay yenilmem.', 'Satrançta kural basittir: önce düşün, sonra oyna.'], no: ['Satrançtan anlamam, at nasıl gider onu bile bilmem.', 'Benim oyunum tavla, satranç uyutur.'] },
  { id: 'cane', label: 'Baston kullanıyor', item: 'item_cane_tip', found: 'Lastik bir uç. Neyin parçası bu?', report: 'Baston lastiği, yeni kopmuş. Katil baston kullanıyor.', yes: ['Bastonumu kapıda bıraktım, dizim yine tuttu.', 'Eski bir kaza, bastonsuz uzun yürüyemem.'], no: ['Her sabah beş kilometre koşarım, ayaklarım sağlam.', 'Baston mu? O kadar yaşlı mı görünüyorum?'] },
  { id: 'tea', label: 'Bergamotlu çay içiyor', item: 'item_teacup', found: 'Fincan hâlâ ılık. İki kişi oturmuş.', report: 'Fincanda bergamotlu çay var, kurban yalnız kahve içermiş. Katil bergamotlu çay içiyor.', yes: ['Bergamotlu bir çay olsa ne iyi olurdu.', 'Çayımı bergamotlu içerim, başka türlüsü çay değil.'], no: ['Çay sevmem, varsa sade kahve.', 'Bergamot kokusu midemi bulandırır.'] },
  { id: 'sea', label: 'Denizcilikle uğraşıyor', item: 'item_compass', found: 'Bir gemici pusulası. Burada ne işi var?', report: 'Pusulanın kapağında deniz tuzu var. Katil denizcilikle uğraşıyor.', yes: ['Yelkenlimle açılırım, deniz beni dinlendirir.', 'Denizde büyüdüm, gemi düğümü atmayı uykumda bile bilirim.'], no: ['Beni deniz tutar, vapura bile binmem.', 'Yüzme bile bilmem, denizden uzak dururum.'] },
  { id: 'watch', label: 'Köstekli saat taşıyor', item: 'item_pocket_watch', found: 'Camı kırık bir köstekli saat. Düşerken durmuş.', report: 'Zinciri zorlanarak kopmuş, kurbanın değil. Katil köstekli saat taşıyor.', yes: ['Saat kaç? Köstekli saatim tamirde, söyleyemem.', 'Dedemden kalma köstekli saatimi yanımdan ayırmam.'], no: ['Saat taşımam, telefonum yeter.', 'Köstekli saat mi? Müzelik şeylere merakım yok.'] },
  { id: 'rose', label: 'Gül yetiştiriyor', item: 'item_bouquet', found: 'Solmuş bir gül buketi. Kart yok.', report: 'Güller dükkândan değil, evde yetişmiş. Katil gül yetiştiriyor.', yes: ['Güllerim bu yıl erken açtı, görmelisiniz.', 'Balkonum gül dolu, tek ailem onlar.'], no: ['Kaktüsü bile kuruttum, çiçekten anlamam.', 'Polenden hapşırırım, eve çiçek sokmam.'] },
  { id: 'opera', label: 'Operaya gidiyor', item: 'item_opera_glasses', found: 'Bir opera dürbünü. Birini mi gözlüyordu?', report: 'Dürbünün kılıfında yeni bilet koçanı var. Katil operaya gidiyor.', yes: ['Operada aboneliğim var, tek gece kaçırmam.', 'O akşam operadan dönüyordum, hâlâ aryayı mırıldanıyordum.'], no: ['Operaya gitsem ilk perdede uyurum.', 'Opera bana göre değil, ben türkü severim.'] },
  { id: 'record', label: 'Plak biriktiriyor', item: 'item_gramophone', found: 'Küçük bir gramofon. Plağı hâlâ dönüyor.', report: 'Üzerindeki parmak izi kurbanın değil, iğnesi yeni değişmiş. Katil plak biriktiriyor.', yes: ['Plaklarım evin yarısını kaplıyor.', 'Bir plak bulmuştum o gün, eve koşup dinledim.'], no: ['Müziği radyodan dinlerim, plakla uğraşamam.', 'Evimde tek plak bile yok.'] },
  { id: 'antique', label: 'Antika topluyor', item: 'item_key', found: 'Eski bir anahtar. Bu kapıya uymuyor.', report: 'On dokuzuncu yüzyıl işi, özenle yağlanmış. Katil antika topluyor.', yes: ['Antikaya zaafım var, maaşım oraya gidiyor.', 'Pazarları antika pazarını gezerim.'], no: ['Eski eşya toz demek, evimde her şey yeni.', 'Antika mı? Hurdaya para vermem.'] },
  { id: 'ball', label: 'Maskeli balolara katılıyor', item: 'item_mask', found: 'Bir balo maskesi. Kimliğini saklamak istemiş.', report: 'Maskenin içindeki pudra taze. Katil maskeli balolara katılıyor.', yes: ['Maskeli baloları severim, bir geceliğine başkası olursunuz.', 'Geçen haftaki baloda maskemi herkes konuştu.'], no: ['Balo mu? Dans etmekten nefret ederim.', 'Maske takmam, yüzüm neyse o.'] },
  { id: 'wig', label: 'Peruk takıyor', item: 'item_wig', found: 'Bir peruk. Kaçarken düşürmüş olmalı.', report: 'Perukta tutkal izi var, düzenli kullanılıyor. Katil peruk takıyor.', yes: ['Aramızda kalsın, bu benim saçım değil, peruk.', 'Sahne alışkanlığı, peruksuz sokağa çıkmam.'], no: ['Çekin bakalım saçımı, kökünden bağlı.', 'Peruk mu? Kafamda böcek varmış gibi olur.'] },
]
export const PHOTO_TRAITS: (Trait & { photo: string })[] = [
  { id: 'pin', label: 'Gümüş baykuş rozeti takıyor', item: 'item_torn_photo', photo: 'evidence_photo', found: 'Biri bu fotoğrafı yırtmış. Birleştirelim.', report: 'Fotoğraftaki kişinin yakasında gümüş baykuş rozeti var. Katil bu rozeti takıyor.', yes: ['Baykuş rozetim uğurumdur, bugün evde unuttum.', 'Gümüş baykuş rozetini kulüpte hepimize verdiler.'], no: ['Rozet takmam, ceketimi deler.', 'Baykuş uğursuzluktur, rozetini bile istemem.'] },
  { id: 'scarf', label: 'Kırmızı fular takıyor', item: 'item_torn_poster', photo: 'evidence_photo2', found: 'Parçalanmış bir fotoğraf. Görülmesi istenmemiş.', report: 'Fotoğraftaki kişi kırmızı fular takıyor. Katilin fuları kırmızı.', yes: ['Kırmızı fularım temizlikçide, yarın alacağım.', 'Kışın kırmızı fularımı boynumdan çıkarmam.'], no: ['Boynuma bir şey dolamam, boğulur gibi olurum.', 'Kırmızı mı? Fularlarımın hepsi gri.'] },
]
/** Cinayet yöntemi: silah kendi özelliğini de ele verir */
export const METHODS: { weapon: string; cause: string; trait: Trait }[] = [
  { weapon: 'item_letter_opener', cause: 'tek bir kesici darbe', trait: { id: 'letters', label: 'Mektupla yazışıyor', item: 'item_letter_opener', found: 'Bir mektup açacağı, ucu lekeli. Silah bu olabilir.', report: 'Kabzasında mühür mumu kalıntısı var. Katil hâlâ mektupla yazışıyor.', yes: ['Mektup yazarım, elle. Kimse kalmadı böyle yapan.', 'Posta bekliyordum, her hafta mektup alırım.'], no: ['En son mektubu ilkokulda yazdım.', 'Mektup mu? Bir mesaj atar geçerim.'] } },
  { weapon: 'item_glass', cause: 'zehirlenme', trait: { id: 'almond', label: 'Badem likörü içiyor', item: 'item_glass', found: 'Kadehin dibinde tortu var. Zehir olabilir.', report: 'Zehir badem likörüne karıştırılmış, aynı şişeden katil de içmiş. Katil badem likörü içiyor.', yes: ['Bir yudum badem likörü, uyumadan önce. Fazlası değil.', 'Badem likörünü kendim yaparım, tarifini vermem.'], no: ['Ağzıma içki koymam.', 'Bademe alerjim var, kokusu bile yeter.'] } },
  { weapon: 'item_candle', cause: 'başa alınan ağır bir darbe', trait: { id: 'candle', label: 'Mum ışığında çalışıyor', item: 'item_candle', found: 'Ağır bir şamdan, tabanı ezik. Silah bu mu?', report: 'Tabanı darbeyle ezilmiş, üzerinde kat kat eski mum var. Katil geceleri mum ışığında çalışıyor.', yes: ['Lamba gözümü yorar, geceleri mumla çalışırım.', 'Mum ışığı olmadan tek satır yazamam.'], no: ['Mum mu? Evi yakarım diye korkarım.', 'Bütün ışıkları açmadan oturamam.'] } },
  { weapon: 'item_heel', cause: 'şakağa gelen sivri bir darbe', trait: { id: 'dance', label: 'Dans dersi alıyor', item: 'item_heel', found: 'Tek bir ayakkabı, topuğu lekeli. Öteki teki yok.', report: 'Tabanında dans pisti cilası var. Ayakkabıyı getiren kişi dans dersi alıyor.', yes: ['Salı akşamları dans dersim var.', 'Tangoya başladım, hoca umutlu.'], no: ['Dans pistine adım atmam, iki sol ayağım var.', 'Dans mı? Düğünlerde bile otururum.'] } },
]

interface Plot { title: string; lead: string; ties: string[]; accuse: string; confess: string; end: string }
/** Her olay kendi sebebiyle gelir */
export const PLOTS: Plot[] = [
  { title: 'Kayıp Vasiyet', lead: 'Kurban dün vasiyetini değiştirmiş. Yeni kâğıt ortada yok.', ties: ['Vasiyette adım vardı, evet. Ama bunu herkes biliyordu.', 'Bana borcu vardı, ölüsü değil dirisi işime yarardı.', 'Bana bir yüzük bırakacaktı, o kadar.'], accuse: 'Yeni vasiyette adınız yoktu.', confess: 'Yirmi yıl yanında durdum, bir gecede sildi beni! Kâğıdı yaktım ama elim boş kaldı.', end: 'Mirasın bedeli ağır oldu.' },
  { title: 'Kıskanç Kalp', lead: 'Cebinden imzasız bir aşk mektubu çıktı. Üzerinde gözyaşı izi var.', ties: ['Bir zamanlar yakındık. Uzun zaman önce bitti.', 'Bana içini dökerdi, sevdiği biri vardı.', 'Aramızda yalnız dostluk vardı.'], accuse: 'O mektubu siz yazdınız, cevabı ise başkasına gitti.', confess: 'Gözümün önünde başkasına güldü. Yalnız konuşmak istemiştim, sonra her şey karardı.', end: 'Aşk değil bu, gurur.' },
  { title: 'Şantaj Dosyası', lead: 'Çantasında kalın bir zarf bulduk: kopyalanmış belgeler ve bir fiyat listesi.', ties: ['Benden de para istemişti. Güldüm geçtim.', 'Hakkımda hiçbir şey bulamazdı, defterim temizdir.', 'Son günlerde çok para harcıyordu, dikkatimi çekti.'], accuse: 'Fiyat listesindeki en büyük rakam sizindi.', confess: 'Her ay daha fazlasını istedi. Evimi sattım, yetmedi. O zarfı almaya gittim, onu öldürmeye değil!', end: 'Şantajcı da, kurbanı da kaybetti.' },
  { title: 'Çalınan Koleksiyon', lead: 'Kurban, değerli bir parçanın çalındığını fark etmiş. Sabah polise gelecekti.', ties: ['Koleksiyonu bir kez gördüm, elimi bile sürmedim.', 'Bana alıcı bulmamı istedi, reddettim.', 'Parçaların sigortasını ben hatırlattım, keşke yapsaydı.'], accuse: 'Hırsızlığı fark etti, siz de onu susturdunuz.', confess: 'Yalnız bir parçaydı! Borçlarımı kapatıp yerine koyacaktım. Işığı yaktı, yüzümü gördü.', end: 'Bir parça için bir can.' },
  { title: 'Eski Hesap', lead: 'Otuz yıllık bir gazete kupürü bulduk: kapanmış bir yangın davası. Kurbanın adı altı çizili.', ties: ['O yangını duymuştum. Kimse ceza almamıştı.', 'Geçmişinden hiç konuşmazdı.', 'Onu yalnız birkaç aydır tanıyorum.'], accuse: 'O yangında aileniz vardı.', confess: 'Otuz yıl aradım onu. Beni tanımadı bile. Adımı söyleyince yüzündeki ifade... yetti bana.', end: 'İntikam, yangını söndürmedi.' },
  { title: 'Sahte İmza', lead: 'Kurban bir muhasebe defterini incelemeye almış. Üç sayfa koparılmış.', ties: ['Ortak bir işimiz vardı, küçük bir şey.', 'Rakamları severdi, ben sevmem.', 'Defteri bana göstermek istemişti, zamanım olmadı.'], accuse: 'Kopan sayfalardaki imza sizin elinizden çıkmış.', confess: 'Bir imzaydı, bir tek imza! Sonra bir tane daha gerekti. Hepsini tek tek buldu.', end: 'Rakamlar yalan söylemez.' },
  { title: 'İkinci Kimlik', lead: 'Kurbanın not defterinde tek cümle var: "O, söylediği kişi değil."', ties: ['Bana geçmişimi sordu, ne tuhaf adamdı diye düşündüm.', 'Herkesin arkasından araştırma yapardı.', 'Sırları severdi, bana da birkaçını anlatmıştı.'], accuse: 'Kurban gerçek adınızı bulmuştu.', confess: 'Bu adı on beş yılda kurdum. Eski hayatımda beni bekleyen bir hücre var. Ona yalvardım, dinlemedi.', end: 'Yeni bir isim, eski bir suç.' },
  { title: 'Büyük Rekabet', lead: 'Kurban yarın büyük bir ödül alacaktı. Konuşma metni cebinde.', ties: ['Onu kıskanan çoktu. Ben tebrik etmiştim.', 'Ödülü hak ediyordu, bunu söylemekten çekinmem.', 'Yarışmaya ben de katılmıştım, eleme turunda kaldım.'], accuse: 'Ödül kazanan çalışma aslında sizindi, öyle mi?', confess: 'Benim fikrimdi! Yıllarca anlattım ona, dinledi, yazdı, altına kendi adını koydu.', end: 'Hakkını mahkemede arayabilirdi.' },
  { title: 'Lanetli Tablo', lead: 'Kurbanın elinde bir müzayede kataloğu vardı. Tek bir sayfanın köşesi kıvrılmış.', ties: ['O tabloyu herkes istiyordu, ben yalnız baktım.', 'Müzayedede yan yana oturduk, tek kelime etmedik.', 'Bana tablonun uğursuz olduğunu söylemişti, güldüm.'], accuse: 'Tablo sahteydi ve onu siz yaptınız.', confess: 'En iyi eserim bir başkasının adını taşıyordu. O ise bir bakışta anladı. Tek bakışta!', end: 'Gerçek olan tek şey suçunuz.' },
  { title: 'Kayıp Tanık', lead: 'Kurban yarın mahkemede konuşacaktı. İfadesinin yalnız ilk sayfası duruyor.', ties: ['Mahkemeden haberim vardı, gazetede yazdı.', 'Bana korktuğunu söylemişti, polise git dedim.', 'O davayla hiçbir ilgim yok.'], accuse: 'İkinci sayfada sizin adınız yazıyordu.', confess: 'Bir gece, bir kaza, on yıl sustu. Neden şimdi? Vicdanıymış... Ya benim çocuklarım?', end: 'Tanık sustu, deliller konuştu.' },
  { title: 'Gizli Formül', lead: 'Ayakkabısının tabanından mikrofilm çıktı. Üzerinde yarım bir formül var.', ties: ['Buluşlarından söz ederdi, anlamazdım.', 'Ona laboratuvar parası bulmaya çalışmıştım.', 'Defterini hep yanında taşırdı, tuhaftı.'], accuse: 'Formülün öteki yarısı sizdeydi.', confess: 'Birlikte bulduk, tek başına satacaktı! İmzamı bile silmiş. Yalnız yarımı geri istedim.', end: 'Yarım formül, bütün bir suç.' },
  { title: 'Sahte Ölüm', lead: 'Kayıtlara göre kurban sekiz yıl önce ölmüş. Mezarı bile var.', ties: ['Onu tanımıyordum, adını yeni öğrendim.', 'Birine benzettim ama emin olamadım.', 'Sekiz yıl önce buralarda değildim.'], accuse: 'Sekiz yıl önce onun sigorta parasını siz aldınız.', confess: 'Ölü kalması gerekiyordu, anlaşmamız buydu! Geri döndü ve payını istedi.', end: 'İkinci ölümü gerçek oldu.' },
  { title: 'Kırık Söz', lead: 'Parmağında yüzük izi var, yüzük yok. Kuyumcu fişi iki gün önceye ait.', ties: ['Nişandan haberim vardı, davetli değildim.', 'Yüzüğü bana göstermişti, çok heyecanlıydı.', 'Son günlerde kararsız görünüyordu.'], accuse: 'Yüzük sizin içindi, sonra vazgeçti.', confess: 'Herkese söylemiştim. Elbisem hazırdı, davetiyeler basılmıştı. "Olmuyor" dedi, öylece, kapıda.', end: 'Söz kırılır, can geri gelmez.' },
  { title: 'Kumar Borcu', lead: 'Ceketinin astarında bir borç listesi dikili. En alttaki isim karalanmış.', ties: ['Birkaç el oynadık, kaybettim, ödedim.', 'Kumar yüzünden arası herkesle bozuktu.', 'Ondan borç istemiştim, vermemişti.'], accuse: 'Karalanan isim sizinkiydi.', confess: 'Evim, arabam, sonunda kızımın okul parası. "Son bir el" dedi. Hile yapıyordu, kartı kolunda gördüm.', end: 'Son eli siz kaybettiniz.' },
  { title: 'Yanlış Hedef', lead: 'Kurban başkasının paltosunu giyiyormuş. Cebindeki davetiye de onun değil.', ties: ['Paltosunu karıştırmış olmalı, dalgındı.', 'O gece herkes birbirine benziyordu, hava karanlıktı.', 'Ona kimse zarar vermek istemezdi, inanın.'], accuse: 'Karanlıkta paltoyu gördünüz, yüzünü görmediniz.', confess: 'O değildi... O olmamalıydı. Dönünce yüzünü gördüm, artık çok geçti. Asıl hak eden hâlâ yaşıyor.', end: 'Yanlış kişi, gerçek suç.' },
  { title: 'Bozuk İlaç', lead: 'Kurban bir ilaç şirketini araştırıyormuş. Masasında sekiz hasta dosyası var.', ties: ['Bana ilaçları sormuştu, uzmanına git dedim.', 'Şirkette kısa süre çalıştım, ayrıldım.', 'Hasta dosyalarını nereden bulduğunu bilmiyorum.'], accuse: 'Sekiz hastanın reçetesinde sizin onayınız var.', confess: 'Düzeltecektim! Bir ay daha verseydi kimse zarar görmeyecekti. Yarın basılacaktı her şey.', end: 'Sekiz dosya, dokuzuncu kurban.' },
]
export const ALIBI = ['Evdeydim, kitap okuyordum. Yalnızdım, evet.', 'Uzun bir yürüyüşteydim. Beni gören olmadı sanırım.', 'Erken yattım, telefon sesiyle uyandım.', 'Arkadaşlarla yemekteydim, erken kalktım.', 'Çalışıyordum. Saatin nasıl geçtiğini anlamadım.', 'Yoldaydım, arabam bozuldu.']
export const ASK = ['Biraz kendinizden söz edin.', 'Alışkanlıklarınızı öğrenmek istiyorum.', 'Rahat olun, birkaç basit soru.', 'Boş zamanlarınızda ne yaparsınız?']
export const MORE = ['Sizi tanıyanlara da soracağım, baştan doğrusunu söyleyin.', 'Peki ya bunlar?', 'Devam edin, dinliyorum.', 'Eklemek istediğiniz bir şey var mı?']
const WIDTH: Record<string, number> = { item_letter_opener: 7, item_torn_photo: 7, item_ash: 6, item_pocket_watch: 5, item_key: 5.5, item_mask: 7, item_compass: 5.5, item_teacup: 6, item_doll: 7, item_gramophone: 8, item_glass: 4.5, item_torn_poster: 7, item_cane_tip: 4, item_chess: 4, item_fan: 7, item_wig: 7, item_opera_glasses: 6, item_bouquet: 8, item_candle: 5.5, item_heel: 6 }
const clamp = (v: number, max: number) => Math.min(max, v)

/** n = 0, 1, 2...: sonsuz dava. Sayı büyüdükçe şüpheli, delil ve nesne artar, masumlar katile daha çok benzer. */
export function generate(n: number): CaseDef {
  const r = rng(n + 11), id = `endless${n + 1}`
  const place = PLACES[n % PLACES.length], plot = PLOTS[(n * 5) % PLOTS.length], method = METHODS[(n + Math.floor(n / METHODS.length)) % METHODS.length]
  const nSuspects = clamp(3 + Math.floor((n + 1) / 2), 5), nTraits = clamp(4 + Math.floor(n / 2), 7)
  const cast = mix(r, CAST), victim = cast[0], people = cast.slice(1, 1 + nSuspects), killer = pick(r, people)
  const bodyTrait = pick(r, BODY_TRAITS), photo = pick(r, PHOTO_TRAITS)
  const others = mix(r, ITEM_TRAITS).slice(0, nTraits - 3)
  const traits: Trait[] = [bodyTrait, method.trait, photo, ...others]
  const secs = (base: number) => clamp(base + n * 4, 60)

  const evidence: Evidence[] = [
    { item: 'item_body_covered', kind: 'lab', seconds: secs(15), trait: bodyTrait.id, found: t('Kurban {ad}, {meslek}. Otopsiye gönderelim.', { ad: victim.name, meslek: lower(t(victim.role)) }), report: `${t('Otopsi: ölüm sebebi {sebep}.', { sebep: t(method.cause) })} ${t(bodyTrait.report)}` },
    ...traits.slice(1).map((x): Evidence => ({ item: x.item!, kind: x === photo ? 'photo' : 'lab', seconds: x === photo ? 0 : secs(8 + Math.floor(r() * 6)), trait: x.id, found: t(x.found!), report: t(x.report) })),
  ]
  // Masumlar: her birinin en az bir özelliği eksik; ileride yalnız biri eksik kalır
  const lacking = mix(r, traits.map(x => x.id))
  let k = 0
  const ties = mix(r, plot.ties), alibis = mix(r, ALIBI)
  const suspects: Suspect[] = people.map((p, i) => {
    const miss = new Set<string>()
    if (p !== killer) { miss.add(lacking[k++ % lacking.length]); const extra = n < 2 ? 2 : n < 6 ? 1 : 0; for (let e = 0; e < extra; e++) miss.add(pick(r, lacking)) }
    const says = mix(r, traits.map((x, j) => { const l = miss.has(x.id) ? x.no : x.yes; return t(l[(i + j) % l.length]) }))
    const half = Math.ceil(says.length / 2)
    const talk: Line[] = [
      { who: 'player', text: t('{hitap}, olay saatinde neredeydiniz?', { hitap: honorific(p.hon, p.name) }) },
      { who: p.id, text: `${t(alibis[i % alibis.length])} ${t(ties[i % ties.length])}` },
      { who: 'player', text: t(pick(r, ASK)) },
      { who: p.id, text: says.slice(0, half).join(' ') },
      { who: 'player', text: t(pick(r, MORE)) },
      { who: p.id, text: says.slice(half).join(' ') },
    ]
    return { id: p.id, role: t(p.role), age: p.age, traits: traits.map(x => x.id).filter(x => !miss.has(x)), talk }
  })
  const need = evidence.slice(1).map(e => e.item), fill = mix(r, Object.keys(WIDTH).filter(i => !need.includes(i))).slice(0, 12 - need.length)
  return {
    id, title: `${t(place.name)}: ${t(plot.title)}`, victim: victim.id, weapon: method.weapon, scene: place.scene, photo: photo.photo,
    targetsPerRound: clamp(Math.max(7, evidence.length + 1) + Math.floor(n / 3), 11),
    body: { id: 'item_body_covered', ...place.body },
    items: [...need, ...fill].map(i => ({ id: i, width: WIDTH[i] })), spots: place.spots,
    evidence, traits: Object.fromEntries(traits.map(x => [x.id, t(x.label)])), suspects, killer: killer.id,
    intro: [
      { who: 'char_leyla', text: t('Yeni dosya, {ad}. Kurban {kurban}, {yas} yaşında, {meslek}.', { kurban: victim.name, yas: victim.age, meslek: lower(t(victim.role)) }), show: victim.id },
      { who: 'char_leyla', text: t(pick(r, place.open)), show: place.scene },
      { who: 'char_leyla', text: t(plot.lead) },
      { who: 'player', text: t('{n} şüpheli, tek gerçek. Başlayalım.', { n: nSuspects }) },
    ],
    confession: [
      { who: 'player', text: `${t('Bütün deliller sizi gösteriyor, {hitap}.', { hitap: honorific(killer.hon, killer.name) })} ${t(plot.accuse)}` },
      { who: killer.id, text: t(plot.confess) },
      { who: 'char_leyla', text: `${t(plot.end)} ${t('Götürün.')}` },
      { who: 'char_leyla', text: t('Bir dosya daha kapandı, {ad}. Ama telefon yine çalıyor.') },
    ],
    solveReward: clamp(800 + n * 60, 2000), wrongPenalty: 150, minReward: 350,
  }
}
