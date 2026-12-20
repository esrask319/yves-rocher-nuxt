import kayitlar from './yeni-urunler.json'
import type { KatalogKarti } from '../types/katalog'

export interface ProductItem {
  id: string
  code: string
  name: string | null
  category?: string
  lineName?: string
  volume?: string | null
  price: number | null
  oldPrice?: number
  currency: string
  rating?: number | null
  reviewCount?: number
  promotion?: string | null
  imageUrl: string
}

export const products: ProductItem[] = kayitlar

const kategoriAdlari: Record<string, string> = {
  'cilt bakimi': 'CİLT BAKIMI',
  vucut: 'VÜCUT VE BANYO',
  tirnak: 'MAKYAJ VE PARFÜM',
  makyaj: 'MAKYAJ',
  parfum: 'PARFÜM',
  sac: 'SAÇ',
  setler: 'SETLER',
}

export const yeniUrunler: KatalogKarti[] = products.map(kayit => ({
  id: kayit.id,
  urunKodu: kayit.code,
  ad: kayit.name ?? 'Ürün #' + kayit.code,
  ...(kayit.category ? { kategori: kategoriAdlari[kayit.category] ?? kayit.category } : {}),
  seri: kayit.lineName,
  miktar: kayit.volume ?? '',
  fiyat: kayit.price,
  ...(kayit.oldPrice ? {
    fiyatKarsilastirmasi: {
      oncekiFiyat: kayit.oldPrice,
      not: 'SON 10 GÜNÜN EN DÜŞÜK FİYATI',
    },
  } : {}),
  gorsel: kayit.imageUrl,
  yeni: true,
  stokta: kayit.price !== null,
  puan: kayit.rating ?? null,
  yorumAdedi: kayit.reviewCount ?? 0,
  fiyatEtiketi: kayit.promotion,
}))
