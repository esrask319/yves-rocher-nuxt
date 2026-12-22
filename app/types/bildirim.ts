export interface Bildirim {
  id: string
  tur?: string
  baslik: string
  aciklama?: string
  gorsel?: string
  simge?: 'etiket' | 'bilet' | 'teslimat'
  yol: string
}
