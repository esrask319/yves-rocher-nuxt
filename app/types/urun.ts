export interface UrunKampanya {
  enAzAdet: number
  birimFiyat: number
}

export interface KoleksiyonKampanya {
  metin: string
  birimFiyat?: number
  ozel?: boolean
}

export interface Urun {
  id: string | number
  urunKodu?: string
  ad: string
  kartAdi?: string
  kategori: string
  altKategori?: string
  tur?: string
  seri?: string
  cilt?: string
  ciltTipi?: string
  ciltTipleri?: string[]
  ihtiyac?: string
  doku?: string
  ambalaj?: string
  hacim?: string
  fiyat: number
  kampanyaliFiyat?: number
  fiyatKarsilastirmasi?: { oncekiFiyat: number, not?: string }
  kampanyaAdedi?: number
  puan?: number
  puanSayisi?: number
  stok?: number
  stokta?: boolean
  gorsel?: string
  gorseller?: string[]
  aciklama?: string
  icerik?: string
  kullanim?: string
  kaynak?: string
  urunAdresi?: string
  promosyonMetni?: string
}

export interface KesifBaglantisi {
  ad: string
  yol: string
}

export interface SepetUrunAdayi {
  id: Urun['id']
  ad: string
  fiyat: number | null
  stok?: number
  stokta?: boolean
  kampanyaAdedi?: number
  kampanyaliFiyat?: number
  kampanya?: UrunKampanya
  koleksiyonKampanyasi?: KoleksiyonKampanya
}

export interface SepetKalemi {
  urun: SepetUrunAdayi & { fiyat: number }
  adet: number
}

export interface UrunKartiVerisi extends SepetUrunAdayi {
  cokSatan?: boolean
  kategori?: string
  kartAdi?: string
  kartAltAciklamasi?: string
  kartAciklamasi?: string
  oneCikanGorseli?: string
  gorsel?: string
  yedekGorsel?: string
  urunAdresi?: string
  yeni?: boolean
  seri?: string | null
  ciltTipi?: string | null
  miktar?: string
  fiyatEtiketi?: string | null
  fiyatKarsilastirmasi?: { oncekiFiyat: number, not?: string }
  puan?: number | null
  yorumAdedi?: number | null
}

export interface HizliUrun extends UrunKartiVerisi {
  hacim?: string
  cilt?: string
  aciklama?: string
  icerik?: string
  kullanim?: string
  gorseller?: string[]
  galeri?: { src: string, alt: string }[]
}
