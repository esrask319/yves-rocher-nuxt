export interface HesapListesiDeposu<T> {
  getir: () => Promise<T[]>
  degistir: (islem: (liste: T[]) => T[]) => Promise<{ liste: T[], degisti: boolean }>
  dinle: (guncelle: (liste: T[]) => void, hata: () => void) => () => void
}

export interface FavoriUrun {
  id: string
  ad: string
  yol: string
  gorsel?: string
}

export interface DegerlendirmeFormu {
  puan: number
  metin: string
}

export interface Degerlendirme extends DegerlendirmeFormu {
  urunId: string
  urunAdi: string
  guncellenme: Date | null
}
