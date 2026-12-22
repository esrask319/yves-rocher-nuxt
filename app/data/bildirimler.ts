import menuUrunleri from './makyaj-urunleri.json'
import yilbasiUrunleri from './yilbasi-koleksiyonu.json'
import type { Bildirim } from '~/types/bildirim'

function kucukGorsel(urunler: { id: string, gorsel: string }[], id: string) {
  return urunler.find(urun => urun.id === id)?.gorsel.replace('resize=468', 'resize=100')
}

export const bildirimler: Bildirim[] = [
  { id: 'firsat', tur: 'Baktığın üründe yeni fırsat', baslik: 'Yılbaşı Çubuklu Oda Kokusu- Yaban Mersini Ormanı', aciklama: '-40%', gorsel: kucukGorsel(yilbasiUrunleri, '51614'), yol: '/urun/51614' },
  { id: 'kampanya', tur: 'Kampanya', baslik: 'Tüm Cilt Bakımında %40 İndirim!', aciklama: '31 Aralık tarihine kadar geçerli', simge: 'etiket', yol: '/kategori/cilt-bakimi' },
  { id: 'oneri', tur: 'Senin için yeni öneriler', baslik: 'Konik Profesyonel Makyaj Süngeri', aciklama: 'Zevkine göre seçtiklerimize göz at', gorsel: kucukGorsel(menuUrunleri, '81109'), yol: '/urun/81109' },
  { id: 'ayricalik', baslik: 'Size özel ayrıcalıklarınızı keşfedin!', simge: 'bilet', yol: '/puanlarim' },
  { id: 'siparis', baslik: 'Siparişinizi buradan takip edebilirsiniz.', simge: 'teslimat', yol: '/siparislerim' },
]
