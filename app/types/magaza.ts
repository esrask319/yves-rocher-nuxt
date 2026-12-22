export interface MagazaKaydi {
  slug: string
  ad: string
  il: string
  ilce: string
  postaKodu: string
  /** Adresin ekrandaki satırları. */
  adres: string[]
  telefon: string
  /** 45050 Şehzadeler aramasına göre uzaklık; yalnızca yakındaki mağazalarda bulunur. */
  manisaUzakligi?: number
  hizmet?: string
  /** Pazartesiden pazara; bilinmiyorsa boş bırakılır. */
  saatler?: string[]
}
