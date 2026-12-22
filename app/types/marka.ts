export interface MarkaKarti {
  baslik: string
  metin: string
  gorsel: string
  yil?: string
  altBaslik?: string
}

export interface MarkaBaglantisi {
  ad: string
  yol: string
  gorsel?: string
}

export interface MarkaBolumu {
  tur: string
  /** İlk parça düz, ikinci parça yeşil italik yazılır. */
  baslik: string[]
  altBaslik?: string
  video?: string
  gorsel?: string
  kucuk?: boolean
  paragraflar?: string[]
  kartlar?: MarkaKarti[]
  baglantilar?: MarkaBaglantisi[]
}

export interface MarkaSayfasiIcerigi {
  baslik: string[]
  altBaslik?: string
  aciklama: string
  video?: string
  gorsel?: string
  afis?: string
  afisLogosu?: string
  /** Başlık solda, görsel sayfa genişliğinden dar gösterilir. */
  solda?: boolean
  yanGorseller?: string[]
  bolumler: MarkaBolumu[]
  baglanti?: MarkaBaglantisi
}
