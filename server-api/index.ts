import cors from 'cors'
import express, { type ErrorRequestHandler, type Request, type RequestHandler } from 'express'
import type { KatalogDizinYaniti, KatalogKarti, KatalogYaniti, UrunDetayYaniti } from '../app/types/katalog'
import {
  anaSayfaUrunleri, bannerlar, hediyeSetleri, kampanyaKataloglari, katalogUrunleri, katalogUrunuBul, kategoriKataloglari, markaKataloglari,
  populerUrunler, renkSecenekleriBul, urunKategoriEtiketleri, yeniUrunler, yilbasiKoleksiyonu,
} from './veriler'

const app = express()
const port = Number(process.env.KATALOG_API_PORT ?? 3001)
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('KATALOG_API_PORT 1 ile 65535 arasında bir tamsayı olmalı.')
}

const nuxtAdresleri = (process.env.KATALOG_NUXT_ORIGIN ?? 'http://localhost:3000,http://127.0.0.1:3000')
  .split(',')
  .map(adres => adres.trim())
  .filter(Boolean)

app.disable('x-powered-by')
app.use(cors({ origin: nuxtAdresleri, methods: ['GET', 'HEAD'] }))

class KatalogSorguHatasi extends Error {}

function metinParametresi(deger: unknown, ad: string): string | undefined {
  if (deger === undefined) return
  if (typeof deger !== 'string' || !deger.trim()) {
    throw new KatalogSorguHatasi(ad + ' geçerli bir metin olmalı.')
  }
  return deger.trim()
}

function fiyatParametresi(deger: unknown, ad: string): number | undefined {
  const metin = metinParametresi(deger, ad)
  if (metin === undefined) return
  if (!/^\d+(\.\d+)?$/.test(metin) || !Number.isFinite(Number(metin))) {
    throw new KatalogSorguHatasi(ad + ' sıfır veya pozitif bir sayı olmalı.')
  }
  return Number(metin)
}

function adetParametresi(deger: unknown, ad: string, varsayilan: number, ustSinir = Number.MAX_SAFE_INTEGER): number {
  const metin = metinParametresi(deger, ad)
  if (metin === undefined) return varsayilan
  const adet = Number(metin)
  if (!/^\d+$/.test(metin) || !Number.isSafeInteger(adet) || adet < 1 || adet > ustSinir) {
    throw new KatalogSorguHatasi(ad + ' geçerli bir pozitif tamsayı olmalı.')
  }
  return adet
}

function aramaIcinDuzelt(metin: string) {
  return metin.toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('ı', 'i')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

const turkceEk = /^(?:[iu]|s[iu]|l[ea]ri?)$/

/** Aranan sözcük metindeki bir sözcüğün başıyla eşleşmeli. Ekler için "kremi" yazınca "krem" de bulunur. */
function sozcukPuani(aranan: string, sozcukler: string[]): number {
  if (sozcukler.includes(aranan)) return 3
  if (sozcukler.some(sozcuk => sozcuk.startsWith(aranan))) return 2
  return sozcukler.some(sozcuk => sozcuk.length > 2 && aranan.startsWith(sozcuk) && turkceEk.test(aranan.slice(sozcuk.length))) ? 1 : 0
}

/** Ürün adındaki eşleşme, kategori ve seri eşleşmesinden değerlidir. `eslesen` bulunan sözcük sayısıdır. */
function aramaSonucu(urun: KatalogKarti, digerAlanlar: unknown[], arananSozcukler: string[]) {
  const ad = aramaIcinDuzelt(urun.ad)
  const adSozcukleri = ad.split(' ')
  const digerSozcukler = aramaIcinDuzelt(digerAlanlar.filter(Boolean).join(' ')).split(' ')
  let eslesen = 0
  let puan = (' ' + ad).includes(' ' + arananSozcukler.join(' ')) ? 20 : 0
  for (const sozcuk of arananSozcukler) {
    const sozcukDegeri = sozcukPuani(sozcuk, adSozcukleri) * 4 || sozcukPuani(sozcuk, digerSozcukler)
    if (sozcukDegeri) eslesen += 1
    puan += sozcukDegeri
  }
  return { eslesen, puan }
}

/** Sonuçlardaki ürünlerin ana kategorileri, en çok ürün içerenden başlayarak */
function ilgiliKategorileriBul(urunler: KatalogKarti[]) {
  const adetler = new Map<string, number>()
  for (const { slug } of urunler.flatMap(urun => urun.katalogKategorileri ?? [])) {
    adetler.set(slug, (adetler.get(slug) ?? 0) + 1)
  }
  return [...kategoriKataloglari.values()]
    .filter(({ bilgi }) => !bilgi.ustSlug && bilgi.slug !== 'green-impact-index' && adetler.has(bilgi.slug))
    .sort((a, b) => adetler.get(b.bilgi.slug)! - adetler.get(a.bilgi.slug)!)
    .slice(0, 5)
    .map(({ bilgi }) => ({ slug: bilgi.slug, ad: bilgi.ad }))
}

/** Bir ürünün `kategori` sorgusuyla bulunabildiği değerler */
function filtreDegerleri(urun: KatalogKarti): string[] {
  return [
    ...urunKategoriEtiketleri(urun),
    ...(urun.katalogKategorileri ?? []).flatMap(({ ad, slug }) => [ad, slug]),
    ...(urun.ozellikler ?? []),
    ...(urun.cokSatan ? ['Etiket: En Çok Satan'] : []),
    ...(urun.yeni ? ['Etiket: Yeni ürün'] : []),
    ...((urun.puan ?? 0) >= 4.5 ? ['Etiket: En Yüksek Puan'] : []),
  ]
}

function katalogSorgula<T extends KatalogKarti>(
  katalog: T[],
  sorgu: Request['query'],
  aramaZorunlu = false,
): KatalogYaniti<T> {
  const arama = metinParametresi(sorgu.ara, 'ara')
  if ((aramaZorunlu && !arama) || (arama && arama.length > 100)) {
    throw new KatalogSorguHatasi('Arama metni 1 ile 100 karakter arasında olmalı.')
  }
  const arananSozcukler = arama ? aramaIcinDuzelt(arama).split(' ').filter(Boolean) : []
  const kategoriGruplari = [sorgu.kategori ?? []].flat().map(grup =>
    (metinParametresi(grup, 'kategori') ?? '').slice(0, 1000).split('|').map(aramaIcinDuzelt).filter(Boolean))
  const kodlar = metinParametresi(sorgu.kodlar, 'kodlar')?.split(',')
  const minFiyat = fiyatParametresi(sorgu.minFiyat, 'minFiyat')
  const maxFiyat = fiyatParametresi(sorgu.maxFiyat, 'maxFiyat')
  const siralama = metinParametresi(sorgu.siralama, 'siralama')
  const sayfa = adetParametresi(sorgu.sayfa, 'sayfa', 1)
  const limit = adetParametresi(sorgu.limit, 'limit', 100, 200)

  if (minFiyat !== undefined && maxFiyat !== undefined && minFiyat > maxFiyat) {
    throw new KatalogSorguHatasi('minFiyat, maxFiyat değerini aşamaz.')
  }
  if (siralama !== undefined && !['begeni', 'ad-artan', 'ad-azalan', 'artan', 'azalan'].includes(siralama)) {
    throw new KatalogSorguHatasi('siralama begeni, ad-artan, ad-azalan, artan veya azalan olmalı.')
  }

  const aramaSonuclari = new Map<T, ReturnType<typeof aramaSonucu>>()
  const secenekSayilari: Record<string, number> = {}
  const fiyatlar: number[] = []
  let eslesen = katalog.filter((urun) => {
    if (kodlar && !kodlar.includes(urun.urunKodu ?? urun.id)) return false
    const kategoriler = [
      ...urunKategoriEtiketleri(urun),
      ...(urun.katalogKategorileri ?? []).flatMap(({ ad, slug }) => [ad, slug]),
    ]
    if (!arananSozcukler.length) return true

    const sonuc = aramaSonucu(urun, [urun.id, urun.urunKodu, urun.seri, urun.miktar, urun.marka?.ad, ...kategoriler], arananSozcukler)
    aramaSonuclari.set(urun, sonuc)
    return sonuc.eslesen > 0
  })
  if (arananSozcukler.length) {
    // Bütün sözcükleri içeren ürün yoksa genel aramada en çok sözcüğü içerenler gösterilir.
    const enCok = Math.max(0, ...eslesen.map(urun => aramaSonuclari.get(urun)!.eslesen))
    const gereken = aramaZorunlu && enCok * 2 > arananSozcukler.length ? enCok : arananSozcukler.length
    eslesen = eslesen
      .filter(urun => aramaSonuclari.get(urun)!.eslesen >= gereken)
      .sort((a, b) => Number(!a.gorsel) - Number(!b.gorsel) || aramaSonuclari.get(b)!.puan - aramaSonuclari.get(a)!.puan || (b.yorumAdedi ?? 0) - (a.yorumAdedi ?? 0))
  }

  eslesen = eslesen.filter((urun) => {
    const degerler = [...new Set(filtreDegerleri(urun))]
    for (const deger of degerler) secenekSayilari[deger] = (secenekSayilari[deger] ?? 0) + 1
    if (urun.fiyat !== null) fiyatlar.push(urun.fiyat)

    const duzDegerler = new Set(degerler.map(aramaIcinDuzelt))
    if (!kategoriGruplari.every(grup => grup.some(deger => duzDegerler.has(deger)))) return false
    if (minFiyat !== undefined && (urun.fiyat === null || urun.fiyat < minFiyat)) return false
    return maxFiyat === undefined || (urun.fiyat !== null && urun.fiyat <= maxFiyat)
  })

  if (siralama === 'begeni') {
    eslesen.sort((a, b) => (b.puan ?? 0) - (a.puan ?? 0) || (b.yorumAdedi ?? 0) - (a.yorumAdedi ?? 0))
  } else if (siralama === 'ad-artan' || siralama === 'ad-azalan') {
    const yon = siralama === 'ad-artan' ? 1 : -1
    eslesen.sort((a, b) => a.ad.localeCompare(b.ad, 'tr') * yon)
  } else if (siralama) {
    const yon = siralama === 'artan' ? 1 : -1
    eslesen.sort((a, b) => {
      if (a.fiyat === null) return b.fiyat === null ? 0 : 1
      if (b.fiyat === null) return -1
      return (a.fiyat - b.fiyat) * yon
    })
  }

  const baslangic = (sayfa - 1) * limit
  return {
    urunler: eslesen.slice(baslangic, baslangic + limit),
    toplam: eslesen.length,
    sayfa,
    limit,
    secenekSayilari,
    fiyatAraligi: fiyatlar.length ? { enAz: Math.floor(Math.min(...fiyatlar)), enCok: Math.ceil(Math.max(...fiyatlar)) } : { enAz: 0, enCok: 0 },
    ...(aramaZorunlu ? { ilgiliKategoriler: ilgiliKategorileriBul(eslesen) } : {}),
  }
}

function katalogListele(katalog: KatalogKarti[], aramaZorunlu = false): RequestHandler {
  return (req, res) => {
    res.json(katalogSorgula(katalog, req.query, aramaZorunlu))
  }
}

function grupRotalariniEkle(yol: string, gruplar: typeof kategoriKataloglari, bulunamadi: string) {
  app.get(yol, (_req, res) => {
    const yanit: KatalogDizinYaniti = { gruplar: [...gruplar.values()].map(grup => grup.bilgi) }
    res.json(yanit)
  })

  app.get<{ slug: string }>(yol + '/:slug', (req, res) => {
    const grup = gruplar.get(req.params.slug)
    if (!grup) {
      res.status(404).json({ mesaj: bulunamadi })
      return
    }
    res.json(grup.bilgi)
  })

  app.get<{ slug: string }>(yol + '/:slug/urunler', (req, res) => {
    const grup = gruplar.get(req.params.slug)
    if (!grup) {
      res.status(404).json({ mesaj: bulunamadi })
      return
    }
    res.json(katalogSorgula(grup.urunler, req.query))
  })
}

app.get('/api/yilbasi-ozel-koleksiyonu', katalogListele(yilbasiKoleksiyonu))
app.get('/api/hediye-setleri', katalogListele(hediyeSetleri))

app.get('/api/yeni-urunler', katalogListele(yeniUrunler))
app.get('/api/arama', katalogListele(katalogUrunleri, true))
app.get('/api/populer-urunler', katalogListele(populerUrunler))
app.get('/api/urunler', katalogListele(katalogUrunleri))

grupRotalariniEkle('/api/kategoriler', kategoriKataloglari, 'Kategori bulunamadı.')
grupRotalariniEkle('/api/markalar', markaKataloglari, 'Marka bulunamadı.')
grupRotalariniEkle('/api/kampanyalar', kampanyaKataloglari, 'Kampanya bulunamadı.')

app.get('/api/bannerlar', (_req, res) => { res.json(bannerlar) })
app.get('/api/ana-sayfa-urunleri', (_req, res) => { res.json(anaSayfaUrunleri) })

app.get('/api/urunler/:id', (req, res) => {
  const urun = katalogUrunuBul(req.params.id)
  if (!urun) {
    res.status(404).json({ mesaj: 'Ürün bulunamadı.' })
    return
  }

  const adaGore = katalogUrunleri.filter(aday => aday.ad === urun.ad)
  const farkliBoyutlar = new Map(adaGore.flatMap((aday) =>
    aday.miktar ? [[aday.miktar, { id: aday.id, miktar: aday.miktar }] as const] : [],
  ))
  const secenekler = farkliBoyutlar.size > 1 ? [...farkliBoyutlar.values()] : []
  const secenekKodlari = new Set(secenekler.map(secenek => secenek.id))
  const kategoriler = new Set(urunKategoriEtiketleri(urun))
  const sluglar = new Set(urun.katalogKategorileri?.map(({ slug }) => slug))
  const ortakKategori = (aday: KatalogKarti) => aday.katalogKategorileri?.filter(({ slug }) => sluglar.has(slug)).length ?? 0
  // Aynı alt kategorideki ürünler önce gelir.
  const benzerUrunler = katalogUrunleri.filter((aday) =>
    aday.id !== urun.id && !secenekKodlari.has(aday.id) &&
    ((urun.seri && urun.seri === aday.seri) || urunKategoriEtiketleri(aday).some(ad => kategoriler.has(ad))),
  ).sort((a, b) => ortakKategori(b) - ortakKategori(a)).slice(0, 12)

  const yanit: UrunDetayYaniti = { urun, renkler: renkSecenekleriBul(urun.urunKodu ?? urun.id), secenekler, benzerUrunler }
  res.json(yanit)
})

app.use((_req, res) => {
  res.status(404).json({ mesaj: 'Katalog ucu bulunamadı.' })
})

const hataYakala: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (res.headersSent) {
    next(error)
    return
  }
  if (error instanceof KatalogSorguHatasi) {
    res.status(400).json({ mesaj: error.message })
    return
  }
  // Express, adresi çözemediği istekleri 400 koduyla bildirir.
  if (typeof error === 'object' && error !== null && 'status' in error && error.status === 400) {
    res.status(400).json({ mesaj: 'İstek adresi geçersiz.' })
    return
  }
  console.error(error)
  res.status(500).json({ mesaj: 'Katalog şu anda yüklenemiyor.' })
}
app.use(hataYakala)

app.listen(port, '127.0.0.1', (hata) => {
  if (hata) {
    console.error('Express katalog API başlatılamadı.', hata.message)
    process.exitCode = 1
    return
  }
  console.log('Express katalog API http://127.0.0.1:' + port)
})
