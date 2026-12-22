export interface SikSorulan {
  soru: string
  cevap: string
  baglanti?: { ad: string, yol: string }
  /** Sağdaki kısa listede de gösterilir. */
  one?: boolean
}

/** Yanıtlar bu projedeki işleyişi anlatır. */
export const sikSorulanBolumler = [
  {
    id: 'hesap', ad: 'HESAP HAKKINDA', simge: 'hesapKilidi', sorular: [
      { soru: 'Nasıl yeni bir hesap açabilirim?', cevap: 'Üstteki kişi simgesinden Üye Ol seçeneğine gidin, ad, soyad, e-posta ve şifrenizi yazın.', baglanti: { ad: 'Üye ol', yol: '/kayit' }, one: true },
      { soru: 'Şifremi nasıl değiştirebilirim?', cevap: 'Giriş yaptıysanız Kişisel Bilgilerim sayfasından, yapmadıysanız şifre sıfırlama sayfasından bağlantı isteyin. Yerel denemede bağlantı Firebase emülatörünün çıktısında görünür.', baglanti: { ad: 'Şifremi sıfırla', yol: '/sifre-sifirla' }, one: true },
      { soru: 'Adımı nasıl değiştirebilirim?', cevap: 'Hesabınıza giriş yapıp Kişisel Bilgilerim sayfasında adınızı güncelleyin.', baglanti: { ad: 'Kişisel Bilgilerim', yol: '/kisisel-bilgilerim' } },
      { soru: 'Teslimat adresimi nasıl eklerim?', cevap: 'Adreslerim sayfasında yeni adres ekleyebilir, kayıtlı adresleri düzenleyebilir veya silebilirsiniz.', baglanti: { ad: 'Adreslerim', yol: '/adreslerim' } },
    ],
  },
  {
    id: 'yr-kart', ad: 'YR KART HAKKINDA', simge: 'uyelikKarti', sorular: [
      { soru: 'YR Club seviyem nasıl belirlenir?', cevap: 'İlk siparişten sonra Green Hero, son 6 ayda 7.500 TL alışverişten sonra Green VIP olursunuz.', baglanti: { ad: 'YR Club seviyeleri', yol: '/yr-club' } },
      { soru: 'Puanlarımı nerede görebilirim?', cevap: 'Puanlarım sayfasında deneme siparişlerinden hesaplanan puanı görebilirsiniz.', baglanti: { ad: 'Puanlarım', yol: '/puanlarim' } },
    ],
  },
  {
    id: 'urunler', ad: 'ÜRÜNLERİMİZ VE KAMPANYALARIMIZ', simge: 'urunler', sorular: [
      { soru: 'Aradığım ürünü nasıl bulurum?', cevap: 'Üstteki arama alanına ürün adını veya kodunu yazın ya da kategori sayfalarındaki filtreleri kullanın.', baglanti: { ad: 'Tüm ürünler', yol: '/urunler' }, one: true },
      { soru: 'Kampanyalı fiyat sepetimde ne zaman görünür?', cevap: 'Kampanya koşulundaki sayıda ürünü sepete eklediğinizde toplam kendiliğinden güncellenir.', baglanti: { ad: 'Kampanyalar', yol: '/kampanyalar' } },
    ],
  },
  {
    id: 'siparis', ad: 'SİPARİŞ - KARGO HAKKINDA', simge: 'canta', sorular: [
      { soru: 'Ödeme seçenekleri nelerdir?', cevap: 'Bu bir ders projesidir. Yalnızca ödeme sayfasında yazan deneme kartı kabul edilir, para çekilmez.', one: true },
      { soru: 'Kredi kartımı kullanmak güvenli midir?', cevap: 'Gerçek kart bilgisi girmeyin. Kart alanları kaydedilmez ve hiçbir yere gönderilmez.', one: true },
      { soru: 'Siparişimi nasıl takip edebilirim?', cevap: 'Siparişlerim sayfasında ürünleri, teslimat adresini ve toplamı görebilirsiniz.', baglanti: { ad: 'Siparişlerim', yol: '/siparislerim' }, one: true },
      { soru: 'Ürün iadesi veya değişimini nasıl yapabilirim?', cevap: 'Deneme siparişlerinde ürün gönderilmediği için iade işlemi yoktur. Örnek koşulları inceleyebilirsiniz.', baglanti: { ad: 'İade ve değişim', yol: '/iade-ve-degisim' }, one: true },
      { soru: 'Kargo bedeli nedir?', cevap: 'Kargo ücreti 69,90 TL’dir. 1.500 TL ve üzeri siparişlerde ücretsizdir.', one: true },
    ],
  },
  {
    id: 'hediye-kart', ad: 'HEDİYE KART', simge: 'hediye', sorular: [
      { soru: 'Hediye kart satın alabilir miyim?', cevap: 'Bu projede hediye kart satışı bulunmuyor. Hediye setlerine göz atabilirsiniz.', baglanti: { ad: 'Hediye önerileri', yol: '/HediyeOnerileri' } },
    ],
  },
  {
    id: 'kariyer', ad: 'YVES ROCHER’DE KARİYER', simge: 'tokalasma', sorular: [
      { soru: 'İş başvurusu yapabilir miyim?', cevap: 'Bu site bir ders projesidir, başvuru alınmıyor.', baglanti: { ad: 'Firma bilgileri', yol: '/firma-bilgileri' } },
    ],
  },
] as const satisfies readonly { id: string, ad: string, simge: string, sorular: readonly SikSorulan[] }[]
