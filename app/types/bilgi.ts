export interface BilgiSayfasiIcerigi {
  yol: string
  baslik: string
  aciklama: string
}

export interface TanitimBolumu {
  /** Kısa sayfalarda metin başlıksız devam eder. */
  baslik?: string
  paragraflar: string[]
  maddeler?: string[]
  /** Maddeler numaralı gösterilir. */
  sirali?: boolean
}

export interface SikSorulan {
  soru: string
  cevap: string
  baglanti?: { ad: string, yol: string }
  /** Sağdaki kısa listede de gösterilir. */
  one?: boolean
}
