import type { HizliUrun, SepeteEklenenUrun } from './urun'

export type MagazaPenceresi =
  | { tur: 'giris' }
  | { tur: 'sepet', urun: SepeteEklenenUrun, renkSecimi?: boolean }
  | { tur: 'urun', urun: HizliUrun, detayYolu?: string }
