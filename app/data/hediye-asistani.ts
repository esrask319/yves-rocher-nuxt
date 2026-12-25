import type { Danisman, DanismanSorusu, DanismanYaniti } from '~/types/danisman'
import type { KatalogKarti } from '~/types/katalog'

const gorselYolu = '/images/hediye-asistani/'
const ihtiyac = 'cilt-bakimi-ihtiyaca-gore-'
const sacTipi = 'sac-sac-tipine-gore-'
const oneriAdedi = 6
const sacOneriAdedi = 10

const sorular: DanismanSorusu[] = [
  {
    id: 'kisi', metin: 'Öncelikle kim için hediye arıyorsun?', gorsel: 'kisi',
    secenekler: [{ ad: 'Kadın', sonraki: 'kadin' }, { ad: 'Erkek', sonraki: 'erkek' }],
  },
  {
    id: 'kadin', metin: 'Hediye almak istediğin özel bir kategori var mı?', gorsel: 'kategori',
    secenekler: [
      { ad: 'Karar veremiyorum, fikir alabilirim', kategoriler: ['yilbasi-koleksiyonu', 'vucut-bakim-setleri'] },
      { ad: 'Parfüm', sonraki: 'koku' },
      { ad: 'Makyaj', sonraki: 'makyaj' },
      { ad: 'Kişisel bakım', sonraki: 'bakim' },
      { ad: 'Saç bakımı', sonraki: 'sac' },
    ],
  },
  {
    id: 'erkek', metin: 'Hediye almak istediğin özel bir kategori var mı?', gorsel: 'erkek',
    secenekler: [
      { ad: 'Karar veremiyorum, fikir alabilirim', kategoriler: ['erkek-parfumleri', 'erkek-cilt-bakimi'] },
      { ad: 'Parfüm', kategoriler: ['erkek-parfumleri'] },
      { ad: 'Kişisel bakım', sonraki: 'erkek-bakim' },
      { ad: 'Saç bakımı', sonraki: 'erkek-sac' },
    ],
  },
  {
    id: 'erkek-bakim', metin: 'Hangi bakım ürününü arıyorsun?', gorsel: 'erkek',
    secenekler: [
      { ad: 'Cilt ve sakal bakımı', kategoriler: ['erkek-cilt-bakimi'] },
      { ad: 'Banyo ve duş', kategoriler: ['erkek-banyo-ve-dus-bakimi'] },
    ],
  },
  {
    id: 'erkek-sac', metin: 'Saçıyla ilgili beklentileri?', gorsel: 'sac', coklu: true, sonraki: 'erkek-vakit',
    secenekler: [
      { ad: 'Daha parlak görünüm', kategoriler: ['sac-ihtiyaca-gore-parlaklik-veren'] },
      { ad: 'Kepeksiz, sağlıklı saçlar', urunler: ['44273', '93680', '58162', '57026'] },
      { ad: 'Saç köklerini güçlendirme', kategoriler: ['sac-ihtiyaca-gore-sac-dokulmesine-karsi'] },
    ],
  },
  {
    id: 'erkek-vakit', metin: 'Saç bakımına ne kadar vakit ayırabilir?', gorsel: 'erkek-sac',
    secenekler: [
      { ad: 'Düzenli bakım yapmaya vakit ayırabilir' },
      { ad: 'Her gün değil ama arada sırada yapabilir' },
      { ad: 'Çok vakti yok, sadece duştayken', onceKategori: 'sampuanlar' },
    ],
  },
  {
    id: 'koku', metin: 'Hangi kokuları sever?', gorsel: 'kategori',
    secenekler: [
      { ad: 'Çiçeksi', kategoriler: ['ciceksi-kokular', 'kadin-parfum'] },
      { ad: 'Meyveli', kategoriler: ['meyveli-kokular', 'kadin-parfum'] },
      { ad: 'Ferah', kategoriler: ['ferahlik-veren-kokular', 'kadin-parfum'] },
      { ad: 'Bilmiyorum', kategoriler: ['edp-parfumler'] },
    ],
  },
  {
    id: 'makyaj', metin: 'Makyajda özellikle öne çıkarmayı sevdiği yer?', gorsel: 'makyaj',
    secenekler: [
      { ad: 'Göz', sonraki: 'goz' },
      { ad: 'Dudak', sonraki: 'dudak' },
      { ad: 'Tırnak', kategoriler: ['tirnak-makyaji'] },
      { ad: 'Ten', kategoriler: ['fondoten', 'allik', 'pudra-ve-kontur', 'ten-makyaji'] },
    ],
  },
  {
    id: 'dudak', metin: 'Dudak makyajında önceliğin hangisi?', gorsel: 'dudak',
    secenekler: [
      { ad: 'Mat ve kalıcılık', urunler: ['17848', '03117', '18335', '03120', '19275', '03125'] },
      { ad: 'Parlak ve ışıltılı seçenekler', urunler: ['03186', '03195', '03152', '03160', '03178', '03183'] },
      { ad: 'Yoğun nemlendiren doğal renkler', urunler: ['14837', '03023'], kategoriler: ['dudak-nemlendirici'] },
    ],
  },
  {
    id: 'goz', metin: 'Göz makyajında önceliğin hangisi?', gorsel: 'dudak',
    secenekler: [
      { ad: 'Hacimli kirpikler', kategoriler: ['maskara', 'goz-makyaji'] },
      { ad: 'Renkli göz kapakları', kategoriler: ['goz-fari', 'goz-makyaji'] },
      { ad: 'Belirgin kaşlar', kategoriler: ['kas-kalemi-ve-maskarasi'] },
      { ad: 'Net çizgiler', kategoriler: ['goz-kalemi', 'eyeliner'] },
    ],
  },
  {
    id: 'bakim', metin: 'Hangi bakım ürününü arıyorsun?', gorsel: 'kategori',
    secenekler: [
      { ad: 'Cilt bakımı', sonraki: 'cilt' },
      { ad: 'Vücut bakımı', kategoriler: ['vucut-nemlendiricileri', 'vucut-peelingleri'] },
      { ad: 'Banyo ve duş', kategoriler: ['dus-jelleri', 'banyo'] },
      { ad: 'El bakımı', kategoriler: ['el-bakimi'] },
    ],
  },
  {
    id: 'cilt', metin: 'Cilt bakımında neye önem veriyor?', gorsel: 'kategori',
    secenekler: [
      { ad: 'Nem', kategoriler: [ihtiyac + 'nemsizlik-kuruluk'] },
      { ad: 'Arınma ve gözenek bakımı', kategoriler: [ihtiyac + 'akne-gozenek-siyah-nokta'] },
      { ad: 'Aydınlık görünüm', kategoriler: ['cilt-bakimi-seriye-gore-bright-botanical'] },
      { ad: 'Yaşlanma karşıtı bakım', kategoriler: [ihtiyac + 'ilk-kirisikliklar'] },
    ],
  },
  {
    id: 'sac', metin: 'Saç tipi hangisi?', gorsel: 'makyaj',
    secenekler: [
      { ad: 'Kuru', kategoriler: [sacTipi + 'kuru'] },
      { ad: 'Yağlı', kategoriler: [sacTipi + 'yagli', 'sac'] },
      { ad: 'Boyalı', kategoriler: [sacTipi + 'boyali', 'sac'] },
      { ad: 'Kıvırcık', kategoriler: [sacTipi + 'kivircik', 'sac'] },
      { ad: 'Bilmiyorum', kategoriler: [sacTipi + 'normal'] },
    ],
  },
]

/** Ürün belirten son yanıt kullanılır: seçili ürünler önce, kategoriler ardından gelir. */
function adresler(yanitlar: DanismanYaniti[]) {
  const { urunler = [], kategoriler = [] } = yanitlar.findLast(({ secenek }) => secenek.urunler || secenek.kategoriler)?.secenek ?? {}
  return [
    ...urunler.map(kod => '/api/urunler/' + kod),
    ...kategoriler.map(slug => `/api/kategoriler/${slug}/urunler?limit=30`),
  ]
}

function oner(urunler: KatalogKarti[], yanitlar: DanismanYaniti[]) {
  const kadinIcin = yanitlar[0]?.secenek.ad === 'Kadın'
  const sacIcin = yanitlar.some(({ soru }) => soru.id === 'erkek-sac')
  const once = yanitlar.at(-1)?.secenek.onceKategori
  const kategoride = (urun: KatalogKarti, aranan?: string) => urun.katalogKategorileri?.some(({ slug }) => slug === aranan) ?? false
  return urunler
    .filter(urun => urun.stokta && urun.gorsel && !(kadinIcin && kategoride(urun, 'erkek')))
    .sort((a, b) => once ? Number(kategoride(b, once)) - Number(kategoride(a, once)) : 0)
    .slice(0, sacIcin ? sacOneriAdedi : oneriAdedi)
}

export const hediyeAsistani: Danisman = {
  ad: 'Yılbaşı Hediye Asistanı',
  kartGorseli: gorselYolu + 'kart.webp',
  kartAciklamasi: 'Aradığın hediyeyi birlikte bulalım',
  cagri: 'Hemen Başla ❯',
  tema: 'yilbasi',
  ilkSoru: 'kisi',
  sorular: Object.fromEntries(sorular.map(soru => [soru.id, { ...soru, gorsel: `${gorselYolu}${soru.gorsel}.webp` }])),
  adimYuzdesi: 36,
  adresler,
  oner,
}
