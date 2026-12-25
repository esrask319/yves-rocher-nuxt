import type { KatalogKarti } from '~/types/katalog'
import { sadelestir } from '~/utils/magaza'

const tip = 'cilt-bakimi-cilt-tipine-gore-'
const ihtiyac = 'cilt-bakimi-ihtiyaca-gore-'

export const ciltTipleri = {
  kuru: { ad: 'Kuru', slug: tip + 'kuru-cilt', oneri: 'Nazik temizleyicilerle zengin nemlendiriciler kullanabilirsin.' },
  yagli: { ad: 'Yağlı', slug: tip + 'yagli-cilt', oneri: 'Arındırıcı temizleyicilerle hafif yapılı nemlendiriciler kullanabilirsin.' },
  karma: { ad: 'Karma', slug: tip + 'karma-cilt', oneri: 'Alın ve burun bölgesini arındırıp yanakları nemlendirebilirsin.' },
  normal: { ad: 'Normal', slug: tip + 'normal-cilt', oneri: 'Düzenli temizlik ve nemlendirme yeterli olabilir.' },
  hassas: { ad: 'Hassas', slug: tip + 'hassas-cilt', oneri: 'Az sayıda ve yatıştırıcı ürün kullanabilirsin.' },
} as const
export type CiltTipi = keyof typeof ciltTipleri

export const ciltIhtiyaclari = {
  nem: { ad: 'Kuruluk ve nemsizlik', slug: ihtiyac + 'nemsizlik-kuruluk', ara: ['nem', 'kurulu', 'pul pul'] },
  akne: { ad: 'Sivilce ve siyah nokta', slug: ihtiyac + 'akne-gozenek-siyah-nokta', ara: ['sivilce', 'akne', 'siyah nokta', 'gozenek'] },
  leke: { ad: 'Leke ve ton eşitsizliği', slug: ihtiyac + 'leke-ton-esitsizligi', ara: ['leke', 'mat gorun', 'aydinlik', 'ton esit'] },
  kirisiklik: { ad: 'İnce çizgi ve kırışıklık', slug: ihtiyac + 'ilk-kirisikliklar', ara: ['kirisik', 'cizgi', 'yaslan'] },
} as const
export type CiltIhtiyaci = keyof typeof ciltIhtiyaclari

export const ciltSorulari = [
  { metin: 'Yüzünü yıkadıktan bir saat sonra cildin nasıl hissettiriyor?', secenekler: [
    { ad: 'Gergin ve kuru', tip: 'kuru' }, { ad: 'Her yeri parlak', tip: 'yagli' },
    { ad: 'Yalnızca alnım ve burnum parlak', tip: 'karma' }, { ad: 'Rahat', tip: 'normal' },
  ] },
  { metin: 'Yeni bir ürün denediğinde cildin kızarıyor mu?', secenekler: [
    { ad: 'Sık sık', tip: 'hassas' }, { ad: 'Nadiren' }, { ad: 'Hayır' },
  ] },
] as const satisfies readonly { metin: string, secenekler: readonly { ad: string, tip?: CiltTipi }[] }[]

export const rutinAdimlari = [
  { ad: 'Temizle', slug: 'yuz-temizleyiciler' },
  { ad: 'Serum uygula', slug: 'yuz-serumlari' },
  { ad: 'Nemlendir', slug: 'yuz-nemlendiricileri' },
  { ad: 'Gündüz güneşten koru', slug: 'gunes-koruyucu-krem-ve-losyon' },
] as const

const iceriyor = (urun: KatalogKarti, slug: string) => urun.katalogKategorileri?.some(kategori => kategori.slug === slug) ?? false

/** Seçilen kategorilerin çoğuna uyan, stokta bulunan ürünleri öne alır. */
export function ciltOnerileri(urunler: KatalogKarti[], sluglar: string[], enFazla = 3) {
  return urunler
    .filter(urun => urun.stokta)
    .map(urun => ({ urun, puan: sluglar.filter(slug => iceriyor(urun, slug)).length }))
    .filter(({ puan }) => puan > 0)
    .sort((a, b) => b.puan - a.puan)
    .slice(0, enFazla)
    .map(({ urun }) => urun)
}

/** Rutinin her adımı için cilt tipine uyan ürünü, yoksa adımın ilk ürününü bulur. */
export function ciltRutini(urunler: KatalogKarti[], ciltTipi: CiltTipi) {
  const { slug } = ciltTipleri[ciltTipi]
  return rutinAdimlari.flatMap((adim) => {
    const adaylar = urunler.filter(urun => urun.stokta && iceriyor(urun, adim.slug))
    return adaylar.find(urun => iceriyor(urun, slug)) ?? adaylar[0] ?? []
  })
}

/** Yazılan mesajdaki anahtar sözcüklerden isteği çıkarır. */
export function mesajiAnla(mesaj: string) {
  const metin = sadelestir(mesaj)
  const tipler = Object.keys(ciltTipleri) as CiltTipi[]
  const ihtiyaclar = Object.keys(ciltIhtiyaclari) as CiltIhtiyaci[]
  return {
    ciltTipi: tipler.find(ad => ad !== 'normal' ? metin.includes(ad) : metin.includes('normal cilt')),
    ihtiyac: ihtiyaclar.find(ad => ciltIhtiyaclari[ad].ara.some(sozcuk => metin.includes(sozcuk))),
    rutin: metin.includes('rutin'),
    tipSorusu: /cilt tipi|tipimi/.test(metin),
    siparis: /siparis|kargo|iade|teslimat/.test(metin),
    selam: /^(merhaba|selam|gunaydin|iyi (gunler|aksamlar))/.test(metin),
  }
}
