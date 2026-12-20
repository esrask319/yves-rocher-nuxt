import type { HizliUrun } from './urun'

export type MagazaPenceresi =
  | { tur: 'sepet' | 'giris' }
  | { tur: 'urun', urun: HizliUrun, detayYolu?: string }
