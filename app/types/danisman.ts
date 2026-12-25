import type { KatalogKarti } from './katalog'

export interface DanismanSecenegi {
  ad: string
  /** Önerilerde kullanılacak kategoriler. */
  kategoriler?: string[]
  /** Listenin başında gösterilecek ürün kodları. */
  urunler?: string[]
  /** Yanıta göre sorulacak soru. Boş metin soruları bitirir. */
  sonraki?: string
  /** Bu kategorideki ürünler listede öne alınır. */
  onceKategori?: string
}

export interface DanismanSorusu {
  id: string
  metin: string
  gorsel: string
  /** Yanıtın öneriye etkisi. */
  agirlik?: number
  /** Birden fazla seçenek işaretlenebilir. */
  coklu?: boolean
  secenekler: DanismanSecenegi[]
  sonraki?: string
}

export interface DanismanYaniti {
  soru: DanismanSorusu
  secenek: DanismanSecenegi
}

/** Soru sorup ürün öneren pencerenin içeriği. */
export interface Danisman {
  ad: string
  kartGorseli: string
  kartAciklamasi: string
  cagri: string
  tema: 'yesil' | 'yilbasi'
  ilkSoru: string
  sorular: Readonly<Record<string, DanismanSorusu>>
  /** Her yanıtın ilerleme çubuğuna eklediği yüzde. */
  adimYuzdesi: number
  /** Önerilerin alınacağı katalog adresleri. */
  adresler: (yanitlar: DanismanYaniti[]) => string[]
  oner: (urunler: KatalogKarti[], yanitlar: DanismanYaniti[]) => KatalogKarti[]
}
