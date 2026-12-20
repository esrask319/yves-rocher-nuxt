import type { Urun } from './urun'

export interface AdresBilgileri {
  baslik: string
  alici: string
  il: string
  ilce: string
  acikAdres: string
  telefon: string
}

export interface TeslimatAdresi extends AdresBilgileri {
  id: string
}

export type KargoKodu = 'standart' | 'hizli'

export interface SiparisKalemi {
  urunId: Urun['id']
  ad: string
  adet: number
  birimKurus: number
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
