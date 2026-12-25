import type { Urun } from './urun'

export interface AdresBilgileri {
  baslik: string
  alici: string
  il: string
  ilce: string
  acikAdres: string
  telefon: string
}

/** Adres formundaki alanlar, kayıtta AdresBilgileri biçimine çevrilir. */
export interface AdresFormBilgileri {
  baslik: string
  ad: string
  soyad: string
  il: string
  ilce: string
  mahalle: string
  sokak: string
  postaKodu: string
  telefon: string
}

export interface TeslimatAdresi extends AdresBilgileri {
  id: string
}

export type KargoKodu = 'standart'

export interface SiparisKalemi {
  urunId: Urun['id']
  ad: string
  adet: number
  birimKurus: number
  /** Kampanya öncesi birim fiyat */
  oncekiBirimKurus?: number
  miktar?: string
  gorsel?: string
}

/** Yalnızca form içinde tutulur, kaydedilmez ve gönderilmez. */
export interface DenemeKarti {
  adSoyad: string
  numara: string
  sonKullanma: string
  cvv: string
}

export interface SiparisTaslagi {
  id: string
  adresId: string
  kalemler: SiparisKalemi[]
  kargoKodu: KargoKodu
}

export interface SiparisBilgileri extends Omit<SiparisTaslagi, 'id'> {
  adres: AdresBilgileri
  araToplamKurus: number
  kargoKurus: number
  toplamKurus: number
  odemeTuru: 'demo'
  durum: 'alindi'
}

export interface Siparis extends SiparisBilgileri {
  id: string
  olusturulma: Date | null
}

export type AdresFormAlani = keyof AdresFormBilgileri

export type AdresFormHatalari = Partial<Record<AdresFormAlani, string>>
