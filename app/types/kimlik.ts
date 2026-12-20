export interface OturumKullanicisi {
  uid: string
  eposta: string | null
}

export interface KimlikBilgileri {
  eposta: string
  sifre: string
}

export type KimlikIslemi = 'giris' | 'kayit' | 'sifre-sifirla'
export type OturumDurumu = 'bekleniyor' | 'hazir' | 'baglanti-yok'
