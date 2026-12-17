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
  ciltTipleri?: string[]
  ihtiyac?: string
  doku?: string
  ambalaj?: string
  hacim?: string
  fiyat: number
  kampanyaliFiyat?: number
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
  promosyonMetni?: string
}

export interface KesifBaglantisi {
  ad: string
  yol: string
}