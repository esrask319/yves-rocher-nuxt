import type { UrunKartiVerisi } from './urun'

export interface UrunGorseli {
  src: string
  alt: string
}

export interface KatalogGrubuBaglantisi {
  slug: string
  ad: string
}

export interface KatalogGrubu extends KatalogGrubuBaglantisi {
  aciklama: string
  ornek?: boolean
  ustSlug?: string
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

export type KatalogGrupTuru = 'kategori' | 'marka' | 'kampanya'

export type KatalogSiralama = '' | 'artan' | 'azalan'

export interface KatalogFiltreleri {
  kategori?: string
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
}

export interface KatalogSayfaYaniti<T extends KatalogGrubuOzeti = KatalogGrubuOzeti> {
  grup: T | null
  liste: KatalogYaniti<KatalogKarti>
}

export interface UrunSecenegi {
  id: string
  miktar: string
}

export interface UrunDetayYaniti {
  urun: KatalogKarti
  secenekler: UrunSecenegi[]
  benzerUrunler: KatalogKarti[]
}
