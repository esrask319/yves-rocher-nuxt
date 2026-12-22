import type { HizliUrun, SepeteEklenenUrun } from './urun'

export type MagazaPenceresi =
  | { tur: 'giris' }
  | { tur: 'sepet', urun: SepeteEklenenUrun }
  | { tur: 'urun', urun: HizliUrun, detayYolu?: string }
