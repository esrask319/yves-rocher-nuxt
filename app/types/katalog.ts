import type { Urun, UrunKartiVerisi } from './urun'

export interface UrunGorseli {
  src: string
  alt: string
}

export interface KatalogGrubuBaglantisi {
  slug: string
  ad: string
}

export interface FiltreGrubu {
  id: string
  ad: string
  secenekler: FiltreSecenegi[]
  /** Seçenekler ad yerine ürün sayısına göre sıralanır. */
  adeteGore?: boolean
}

/** `kategori` sorgusuna gönderilen filtre seçeneği. */
export interface FiltreSecenegi {
  ad: string
  kategori: string
  renk?: string
}

export interface KatalogGrubu extends KatalogGrubuBaglantisi {
  aciklama: string
  ornek?: boolean
  ustSlug?: string
  menudeGizli?: boolean
}

export interface KatalogGrubuOzeti extends KatalogGrubu {
  urunAdedi: number
}

export interface KatalogDizinYaniti<T extends KatalogGrubuOzeti = KatalogGrubuOzeti> {
  gruplar: T[]
}

export interface KampanyaOzeti extends KatalogGrubuOzeti {
  gorsel: UrunGorseli
  kosullar: string[]
  anaSayfada?: boolean
}

export interface Banner extends UrunGorseli {
  id: string
  hedef?: string
}

export interface BannerYaniti {
  ust: Banner[]
  alt: Banner[]
}

/** Ana sayfadaki yılbaşı serileri ve önerilen ürünler */
export interface AnaSayfaUrunleri {
  seriler: { ad: string, kapak: string, urunler: Urun[] }[]
  oneriler: Urun[]
}

export type KatalogGrupTuru = 'kategori' | 'marka' | 'kampanya'

export type KatalogSiralama = '' | 'begeni' | 'ad-artan' | 'ad-azalan' | 'artan' | 'azalan'

export interface KatalogFiltreleri {
  /** Her öğe bir filtre grubundaki seçimleri `|` ile ayırarak tutar. Gruplar birlikte, gruptaki seçimler ayrı ayrı aranır. */
  kategori: string[]
  ara: string
  minFiyat: string
  maxFiyat: string
  siralama: KatalogSiralama
}

export interface KatalogKarti extends UrunKartiVerisi {
  id: string
  urunKodu?: string
  gorsel: string
  galeri?: UrunGorseli[]
  stokta: boolean
  yeni: boolean
  kategori?: string
  kategoriler?: string[]
  katalogKategorileri?: KatalogGrubuBaglantisi[]
  /** "Renk: Pembe" biçiminde, kategori dışındaki filtre değerleri. */
  ozellikler?: string[]
  marka?: KatalogGrubuBaglantisi
}

export interface KatalogUrunu extends KatalogKarti {
  fiyat: number
  urunAdresi: string
}

export interface KatalogYaniti<T extends KatalogKarti = KatalogUrunu> {
  urunler: T[]
  toplam: number
  sayfa: number
  limit: number
  /** Filtre uygulanmadan önceki ürünlerde her seçeneğin ürün sayısı ve fiyat sınırları */
  secenekSayilari: Record<string, number>
  fiyatAraligi: { enAz: number, enCok: number }
  /** Yalnızca arama yanıtında bulunur. */
  ilgiliKategoriler?: KatalogGrubuBaglantisi[]
}

export interface KatalogSayfaYaniti<T extends KatalogGrubuOzeti = KatalogGrubuOzeti> {
  grup: T | null
  liste: KatalogYaniti<KatalogKarti>
}

export interface UrunSecenegi {
  id: string
  miktar: string
}

/** Aynı ürünün renk çeşidi */
export interface RenkSecenegi {
  id: string
  ad: string
  renk: string
}

export interface UrunDetayYaniti {
  urun: KatalogKarti
  renkler: RenkSecenegi[]
  secenekler: UrunSecenegi[]
  benzerUrunler: KatalogKarti[]
}

export type SiralamaTuru = 'varsayilan' | 'fiyat-artan' | 'fiyat-azalan'

export interface ProductItem {
  id: string
  code: string
  name: string | null
  category?: string
  lineName?: string
  volume?: string | null
  price: number | null
  oldPrice?: number
  currency: string
  rating?: number | null
  reviewCount?: number
  promotion?: string | null
  imageUrl: string
}

export interface BolumBanneri {
  gorsel: string
  /** Fotoğraflı kartların üstünde başlık bulunmaz. */
  baslik?: string
  etiketler: { ad: string, kategori: string, gorsel?: string }[]
}
