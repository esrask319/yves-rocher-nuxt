export interface OturumKullanicisi {
  uid: string
  eposta: string | null
  telefon?: string | null
  ad?: string | null
}

export interface KimlikBilgileri {
  eposta: string
  sifre: string
  /** Yalnızca kayıt formunda bulunur. */
  adSoyad?: string
  telefon?: string
  kod?: string
}

/** Telefonla giriş üç adımdır: numara, SMS kodu ve ilk girişte ad soyad. */
export type KimlikIslemi = 'telefon' | 'kod' | 'ad' | 'giris' | 'kayit' | 'sifre-sifirla'
export type OturumDurumu = 'bekleniyor' | 'hazir' | 'baglanti-yok'
