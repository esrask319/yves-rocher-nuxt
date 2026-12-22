export interface OturumKullanicisi {
  uid: string
  eposta: string | null
  ad?: string | null
}

export interface KimlikBilgileri {
  eposta: string
  sifre: string
  /** Yalnızca kayıt formunda bulunur. */
  adSoyad?: string
}

export type KimlikIslemi = 'giris' | 'kayit' | 'sifre-sifirla'
export type OturumDurumu = 'bekleniyor' | 'hazir' | 'baglanti-yok'
