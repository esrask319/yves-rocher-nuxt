import type { KatalogKarti } from '~/types/katalog'

interface DanismanSecenegi {
  ad: string
  /** Bu kategorilerde bulunan ürünler öne çıkar. */
  kategoriler?: string[]
  /** Yanıta göre sorulacak soru. */
  sonraki?: string
}

export interface DanismanSorusu {
  id: string
  metin: string
  gorsel: string
  /** Yanıtın öneriye etkisi. */
  agirlik: number
  secenekler: DanismanSecenegi[]
  sonraki?: string
}

const gorselYolu = 'https://cdn.poltio.com/960x1280/content/gcp/'
const tip = 'sac-sac-tipine-gore-'
const ihtiyac = 'sac-ihtiyaca-gore-'

export const danismanGorseli = 'https://sdk.poltio.com/sdk/assets/widget/1785762536.0513.png'

/** Referans sitede danışmanın gösterildiği sayfalar. */
export const sacDanismaniSayfalari: ReadonlySet<string> = new Set([
  '/kategori/sac', '/kategori/sac-urune-gore', '/kategori/sac-ihtiyaca-gore',
  '/kategori/sac-sac-tipine-gore', '/kategori/sac-erkek-sac-bakimi',
])

export const ilkSoru = 'tip'

export const danismanSorulari: Readonly<Record<string, DanismanSorusu>> = Object.fromEntries(([
  {
    id: 'tip', metin: 'Saç tipiniz hangisi?', gorsel: '1770805108.2597.jpeg', agirlik: 3, sonraki: 'tanim',
    secenekler: [
      { ad: 'Normal', kategoriler: [tip + 'normal'] },
      { ad: 'Yağlı', kategoriler: [tip + 'yagli'] },
      { ad: 'Kuru', kategoriler: [tip + 'kuru'] },
      { ad: 'Boyalı', kategoriler: [tip + 'boyali'] },
    ],
  },
  {
    id: 'tanim', metin: 'Saçlarınızı nasıl tanımlarsınız?', gorsel: '1770805119.7122.jpeg', agirlik: 2, sonraki: 'amac',
    secenekler: [
      { ad: 'Düz' },
      { ad: 'Kıvırcık', kategoriler: [tip + 'kivircik'] },
      { ad: 'Bukleli', kategoriler: [tip + 'kivircik'] },
      { ad: 'Dalgalı', kategoriler: [tip + 'kivircik'] },
      { ad: 'İnce telli', kategoriler: [tip + 'ince-telli'] },
      { ad: 'Kalın' },
    ],
  },
  {
    id: 'amac', metin: 'Saçlarınız için hangisini arıyorsunuz?', gorsel: '1770805175.3566.jpeg', agirlik: 0,
    secenekler: [
      { ad: 'Saç problemlerimi gidermek', sonraki: 'kaygi' },
      { ad: 'Saç sağlığımı korumak', sonraki: 'saglik' },
      { ad: 'Saçlarımı daha iyi şekillendirmek', sonraki: 'sekil' },
    ],
  },
  {
    id: 'kaygi', metin: 'Saçınızla ilgili ana kaygınızı paylaşır mısınız?', gorsel: '1770805184.5703.jpeg', agirlik: 6, sonraki: 'vakit',
    secenekler: [
      { ad: 'Kepek, kaşıntı', kategoriler: [ihtiyac + 'kepek-onleyici'] },
      { ad: 'Dökülme, saç kaybı', kategoriler: [ihtiyac + 'sac-dokulmesine-karsi'] },
      { ad: 'Kırıklar, yıpranma', kategoriler: [ihtiyac + 'onarici'] },
      { ad: 'Zayıf, cansız saç', kategoriler: [ihtiyac + 'hacim', ihtiyac + 'parlaklik-veren'] },
      { ad: 'Diğer' },
    ],
  },
  {
    id: 'saglik', metin: 'Saçınızla ilgili beklentinizi paylaşır mısınız?', gorsel: '1770805239.417.jpeg', agirlik: 6, sonraki: 'vakit',
    secenekler: [
      { ad: 'Belirgin bukleler', kategoriler: [tip + 'kivircik'] },
      { ad: 'Kolay tarama ve ipeksi saçlar', kategoriler: [ihtiyac + 'besleyici'] },
      { ad: 'Daha hacimli saçlar', kategoriler: [ihtiyac + 'hacim'] },
      { ad: 'Daha parlak görünüm', kategoriler: [ihtiyac + 'parlaklik-veren'] },
    ],
  },
  {
    id: 'sekil', metin: 'Saçınızla ilgili beklentinizi paylaşır mısınız?', gorsel: '1770805256.6674.jpeg', agirlik: 6, sonraki: 'vakit',
    secenekler: [
      { ad: 'Daha parlak görünüm', kategoriler: [ihtiyac + 'parlaklik-veren'] },
      { ad: 'Elektriklenmeyen ipeksi saçlar', kategoriler: [tip + 'asi-ve-kabarik'] },
      { ad: 'Belirgin bukleler', kategoriler: [tip + 'kivircik'] },
    ],
  },
  {
    id: 'vakit', metin: 'Saç bakımınıza ne kadar vakit ayırabilirsiniz?', gorsel: '1770805292.1674.jpeg', agirlik: 1, sonraki: 'yikama',
    secenekler: [
      { ad: 'Düzenli bakım yapmaya vakit ayırabilirim', kategoriler: ['sac-maskeleri', 'sac-serumlari'] },
      { ad: 'Her gün değil ama arada sırada yapabilirim', kategoriler: ['sac-kremleri', 'sac-maskeleri'] },
      { ad: 'Sadece duştayken, çok vaktim yok', kategoriler: ['sampuanlar', 'sac-kremleri'] },
    ],
  },
  {
    id: 'yikama', metin: 'Saçlarınızı ne sıklıkla yıkıyorsunuz?', gorsel: '1770805333.7736.jpeg', agirlik: 0, sonraki: 'cinsiyet',
    secenekler: [{ ad: 'Her gün' }, { ad: 'Her 2-3 günde bir' }, { ad: 'Hafta 1 kez' }, { ad: '2 haftada 1 kez' }],
  },
  {
    id: 'cinsiyet', metin: 'Cinsiyetinizi öğrenebilir miyiz?', gorsel: '1770805350.6005.jpeg', agirlik: 1, sonraki: 'yas',
    secenekler: [{ ad: 'Kadın' }, { ad: 'Erkek', kategoriler: ['sac-erkek-sac-bakimi'] }, { ad: 'Belirtmek istemiyorum' }],
  },
  {
    id: 'yas', metin: 'Son olarak, yaş aralığınızı bizimle paylaşır mısınız?', gorsel: '1770805375.5751.jpeg', agirlik: 0,
    secenekler: [{ ad: '18 - 24' }, { ad: '25 - 34' }, { ad: '35 - 44' }, { ad: '45+' }, { ad: 'Belirtmek istemiyorum' }],
  },
] satisfies DanismanSorusu[]).map(soru => [soru.id, { ...soru, gorsel: gorselYolu + soru.gorsel }]))

export interface DanismanYaniti {
  soru: DanismanSorusu
  secenek: DanismanSecenegi
}

/** Yanıtlara en çok uyan, stokta bulunan ürünleri sıralar. */
export function danismanOnerileri(urunler: KatalogKarti[], yanitlar: DanismanYaniti[], enFazla = 10): KatalogKarti[] {
  return urunler
    .filter(urun => urun.stokta)
    .map((urun) => {
      const uyelikler = new Set(urun.katalogKategorileri?.map(kategori => kategori.slug))
      const puan = yanitlar.reduce((toplam, { soru, secenek }) =>
        toplam + (secenek.kategoriler?.some(slug => uyelikler.has(slug)) ? soru.agirlik : 0), 0)
      return { urun, puan }
    })
    .filter(({ puan }) => puan > 1)
    .sort((a, b) => b.puan - a.puan)
    .slice(0, enFazla)
    .map(({ urun }) => urun)
}
