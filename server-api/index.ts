import cors from 'cors'
import express, { type ErrorRequestHandler, type Request, type RequestHandler } from 'express'
import type { KatalogDizinYaniti, KatalogKarti, KatalogYaniti, UrunDetayYaniti } from '../app/types/katalog'
import {
  bannerlar, hediyeSetleri, kampanyaKataloglari, katalogUrunleri, katalogUrunuBul, kategoriKataloglari, markaKataloglari,
  urunKategoriEtiketleri, yeniUrunler, yilbasiKoleksiyonu,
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
    .replace(/\s+/g, ' ')
    .trim()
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
  const kategori = metinParametresi(sorgu.kategori, 'kategori')
  const duzKategori = kategori ? aramaIcinDuzelt(kategori) : undefined
  const minFiyat = fiyatParametresi(sorgu.minFiyat, 'minFiyat')
  const maxFiyat = fiyatParametresi(sorgu.maxFiyat, 'maxFiyat')
  const siralama = metinParametresi(sorgu.siralama, 'siralama')
  const sayfa = adetParametresi(sorgu.sayfa, 'sayfa', 1)
  const limit = adetParametresi(sorgu.limit, 'limit', 100, 100)

  if (minFiyat !== undefined && maxFiyat !== undefined && minFiyat > maxFiyat) {
    throw new KatalogSorguHatasi('minFiyat, maxFiyat değerini aşamaz.')
  }
  if (siralama !== undefined && siralama !== 'artan' && siralama !== 'azalan') {
    throw new KatalogSorguHatasi('siralama artan veya azalan olmalı.')
  }

  const eslesen = katalog.filter((urun) => {
    const kategoriler = [
      ...urunKategoriEtiketleri(urun),
      ...(urun.katalogKategorileri ?? []).flatMap(({ ad, slug }) => [ad, slug]),
    ]
    if (duzKategori && !kategoriler.some(ad => aramaIcinDuzelt(ad) === duzKategori)) return false
    if (minFiyat !== undefined && (urun.fiyat === null || urun.fiyat < minFiyat)) return false
    if (maxFiyat !== undefined && (urun.fiyat === null || urun.fiyat > maxFiyat)) return false
    if (!arananSozcukler.length) return true

    const aranacakMetin = aramaIcinDuzelt([
      urun.id, urun.urunKodu, urun.ad, urun.seri, urun.miktar, urun.marka?.ad, ...kategoriler,
    ].join(' '))
    return arananSozcukler.every(sozcuk => aranacakMetin.includes(sozcuk))
  })

  if (siralama) {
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
app.get('/api/urunler', katalogListele(katalogUrunleri))

grupRotalariniEkle('/api/kategoriler', kategoriKataloglari, 'Kategori bulunamadı.')
grupRotalariniEkle('/api/markalar', markaKataloglari, 'Marka bulunamadı.')
grupRotalariniEkle('/api/kampanyalar', kampanyaKataloglari, 'Kampanya bulunamadı.')

app.get('/api/bannerlar', (_req, res) => { res.json(bannerlar) })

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
  const benzerUrunler = katalogUrunleri.filter((aday) =>
    aday.id !== urun.id && !secenekKodlari.has(aday.id) &&
    ((urun.seri && urun.seri === aday.seri) || urunKategoriEtiketleri(aday).some(ad => kategoriler.has(ad))),
  ).slice(0, 4)

  const yanit: UrunDetayYaniti = { urun, secenekler, benzerUrunler }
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
