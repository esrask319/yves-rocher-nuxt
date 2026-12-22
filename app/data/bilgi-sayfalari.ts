import type { BilgiSayfasiIcerigi } from '~/types/bilgi'

export const bilgiSayfalari = {
  hakkimizda: {
    yol: '/hakkimizda',
    baslik: 'Biz Kimiz?',
    aciklama: 'Markanın hikâyesini ve bu mağaza demosunda deneyebileceğin adımları tanı.',
  },
  sss: {
    yol: '/sss',
    baslik: 'Sıkça Sorulan Sorular',
    aciklama: 'Ürün arama, hesap, teslimat ve deneme siparişleriyle ilgili yanıtları bul.',
  },
  iletisim: {
    yol: '/iletisim',
    baslik: 'İletişim',
    aciklama: 'Hesap ve siparişle ilgili yardım sayfalarına ulaş veya örnek mesajını önizle.',
  },
  magazalar: {
    yol: '/magazalar',
    baslik: 'Mağaza Bulucu',
    aciklama: 'Örnek mağazaları şehre göre filtrele, adres ve çalışma saatlerini incele.',
  },
  islemRehberi: {
    yol: '/islem-rehberi',
    baslik: 'İşlem Rehberi',
    aciklama: 'Ürün seçme, sepeti düzenleme ve deneme siparişini takip etme adımları.',
  },
  firma: {
    yol: '/firma-bilgileri',
    baslik: 'Firma Bilgileri',
    aciklama: 'Kozmetik mağazası ders projesinin kapsamı ve deneme işlemleri hakkında bilgi.',
  },
  yesilEtki: {
    yol: '/yesil-etki',
    baslik: 'Yeşil Etki Rehberi',
    aciklama: 'Ürün seçerken ambalajı, kullanım miktarını ve doldurma seçeneklerini değerlendir.',
  },
  gizlilik: {
    yol: '/gizlilik-politikasi',
    baslik: 'Gizlilik Politikası',
    aciklama: 'Ders projesinin deneme hesapları, adresler ve sipariş bilgilerini nasıl kullandığını öğren.',
  },
  iade: {
    yol: '/iade-ve-degisim',
    baslik: 'İade ve Değişim Koşulları',
    aciklama: 'Deneme siparişi için bir iade veya değişim talebinde hangi bilgilerin yer aldığını incele.',
  },
  kosullar: {
    yol: '/kullanim-kosullari',
    baslik: 'Kullanım Koşulları',
    aciklama: 'Kozmetik mağazası demosundaki katalog, hesap ve sipariş özelliklerinin kullanımını öğren.',
  },
} satisfies Record<string, BilgiSayfasiIcerigi>
