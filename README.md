# E-ticaret ders projesi

Yves Rocher Türkiye, ürün listeleme, arama, kampanya ve sepet gibi farklı alışveriş akışlarını bir arada incelemeye elverişli olduğu için referans alındı. Proje Web Programlama dersi için geliştiriliyor.

## Çalıştırma

Node.js 24 ile doğrulandı. Proje kökünde bir kez `npm ci` çalıştır.

İlk terminalde Express kataloğunu başlat.

```powershell
npm run api
```

İkinci terminalde Nuxt'u başlat.

```powershell
npm run dev
```

Nuxt varsayılan olarak `http://localhost:3000` adresinde, Express `http://127.0.0.1:3001` adresinde açılır. `.env.example` varsayılan ayarları gösterir.

## Klasörler

| Yol | Görev |
| --- | --- |
| `app/pages/` | Dosya tabanlı rotalar ve sayfa verisi |
| `app/layouts/` | Ortak mağaza, kimlik, ödeme ve yan menülü hesap yerleşimleri |
| `app/components/atoms/`, `molecules/`, `organisms/` | Birleşebilir arayüz parçaları |
| `app/stores/` | `magaza.ts` katalog durumunu, `kimlik.ts` oturumu, `sepet.ts` ürün ve adetleri, `favoriler.ts` favorileri, `arayuz.ts` açık pencereyi ve bildirimleri tutar. |
| `app/types/` | Arayüz, sepet, katalog, adres, sipariş ve hesap verisi tipleri |
| `app/data/` | Örnek katalog dosyaları |
| `app/plugins/firebase.client.ts` | Firebase istemci bağlantısı |
| `app/middleware/` | Oturum, misafir ve dolu sepet rota korumaları |
| `tests/` | Vitest birim testleri |
| `server-api/` | Express REST API ve sorgu doğrulama |
| `server/api/` | Tarayıcının Nuxt üzerinden Express kataloğuna eriştiği uçlar |

## Mevcut sayfalar ve render seçimi

| Rota | Mod | Gerekçe |
| --- | --- | --- |
| `/` | SSG | Bannerlar ve ana sayfada gösterilen kampanyalar üretim sırasında Express'ten alınır. |
| `/AdventCalendar` | SSG | Mevcut sabit ürün detayı, sayfa açıldığında HTML olarak verilir. |
| `/HediyeOnerileri` | SSR | İstek geldiğinde katalog Express'ten alınıp HTML üretilir. |
| `/yilbasi-ozel-koleksiyonu` | SSR | Katalog ilk HTML içinde gelir. Filtre ve sayfa geçişi tarayıcıda çalışır. |
| `/yeni-urunler` | SSR | Yeni ürünler Express'ten alınır ve ilk HTML içinde görünür. |
| `/arama?q=armut` | SSR | Aranan metne göre Express sorgusu yapılır. |
| `/urunler` | SSR | Tüm katalog sayfalı olarak Express'ten alınır. |
| `/urun/:id` | SSR | Ürün koduna göre galeri, fiyat ve varsa boyut seçenekleri ilk HTML içinde görünür. |
| `/kategori`, `/marka` | SSR | Kategori ve marka dizinleri ürün sayılarıyla birlikte döner. |
| `/kategori/:slug`, `/marka/:slug` | SSR | İlgili katalog kapsamı ve URL'deki filtreler sunucuda uygulanır. |
| `/kampanyalar` | SSR | Kampanya dizinini ve kampanyalara ait ürün sayılarını Express sunar. |
| `/kampanyalar/:slug` | SSR | Kampanya koşulları ve filtrelenmiş ürün listesi istek anında alınır. |
| `/hakkimizda`, `/sss`, `/iletisim` | SSG | Proje açıklaması, yardım ve iletişim içerikleri build sırasında HTML olarak üretilir. |
| `/gizlilik-politikasi`, `/iade-ve-degisim`, `/kullanim-kosullari` | SSG | Mağaza demosu için hazırlanan bilgilendirme metinleri önceden üretilir. |
| `/firma-bilgileri`, `/islem-rehberi`, `/yesil-etki` | SSG | Proje bilgileri ve rehber metinleri önceden üretilir. |
| `/yr-club` | SSG | Üyelik seviyeleri ve soru-cevap metinleri nadiren değişir. |
| `/bildirimler`, `/cilt-analizi` | SSG | Örnek duyurular ve rehberin başlangıcı ilk HTML'de gelir. Okunma durumu ve seçenekler tarayıcıda yönetilir. |
| `/markamiz/dermo-botanik`, `/markamiz/dogayi-koruma`, `/markamiz/topragin-kadinlari`, `/markamiz/kariyer` | SSG | Marka hakkındaki örnek içerikler önceden üretilir. |
| `/magazalar`, `/magazalar/:slug` | SSR | Mağazalar şehir, ilçe veya posta koduyla aranır. Harita Google Haritalar'dan gelir, detay rotası mağaza kaydını sunucuda doğrular. |
| `/sepet` | CSR | Sepet, misafir için Pinia'dan ve giriş yapmış kullanıcı için Firestore'dan yüklenir. |
| `/giris`, `/kayit`, `/sifre-sifirla` | CSR | Formlar Firebase istemci SDK'sına bağlanır. |
| `/hesabim`, `/kisisel-bilgilerim`, `/puanlarim` | CSR | Hesap bilgileri oturum açmış kullanıcıya aittir. |
| `/favorilerim` | CSR | Favoriler, misafir için Pinia'dan ve giriş yapmış kullanıcı için Firestore'dan yüklenir. |
| `/yorumlarim` | CSR | Kişisel ürün değerlendirmeleri girişten sonra Firestore'dan yüklenir. |
| `/adreslerim` | CSR | Teslimat adresleri açık oturuma göre Firestore'dan yüklenir. |
| `/sepet-onay` | CSR | Sepetin ikinci adımı kupon ve puan bölümlerini gösterir, oturum ve dolu sepet ister. |
| `/odeme` | CSR | Adres, kargo ve deneme ödemesi adımları oturum ile sepete bağlıdır. |
| `/siparis-onayi/:id` | CSR | Kullanıcı kendi siparişinin onayını görür. |
| `/siparislerim`, `/siparislerim/:id` | CSR | Sipariş listesi ve detayları açık oturuma göre Firestore'dan yüklenir. |

`npm run build` sunucu çıktısını üretir. `npm run generate` statik çıktı üretir. Ana sayfa derleme sırasında önceden üretildiği için bu iki komutu çalıştırırken Express'i açık tut. Hesaba özel içerik tarayıcıda oturum doğrulandıktan sonra yüklenir. Yeni aramaları, katalog ve kampanya filtrelerini ve statik çıktıda bulunmayan ürünleri sorgulamak için Nuxt sunucusuyla Express birlikte çalışır.

## Bilgilendirme ve hata sayfaları

Alt menü yardım, marka ve mağaza bulucu sayfalarını açar. SSS soruları HTML ile açılır. İletişim formu örnek mesajı tarayıcıda önizler. Bülten formu adresi doğrulayıp deneme onayını gösterir.

Ana menüdeki alt kategoriler `/kategori/:slug` ürün listesini kullanır. Express, bir alt kategorideki ürünü üst kategoriye de dahil eder.

`app/error.vue` bulunamayan adresler için 404 ekranını, diğer uygulama hataları için genel hata ekranını gösterir. Nuxt sunucusunda bilinmeyen bir yolu açarak 404'ü ve ana sayfaya dönüşü deneyebilirsin. Statik barındırmada bilinmeyen adresleri, üretim çıktısındaki `404.html` dosyasına yönlendir.

## Express katalog API

| GET ucu | Veri |
| --- | --- |
| `/api/yilbasi-ozel-koleksiyonu` | Yılbaşı kataloğundaki 60 ürün |
| `/api/hediye-setleri` | 29 hediye seti |
| `/api/yeni-urunler` | 21 yeni ürün |
| `/api/arama` | Birleşik katalogda ürün adı, seri veya kodla, en yakın eşleşmeden başlayan arama |
| `/api/populer-urunler` | Arama panelinde ve ürün sayfasında önerilen ürünler |
| `/api/urunler` | Tüm katalogda filtrelenebilir ve sayfalı ürün listesi |
| `/api/urunler/:id` | Ürün, varsa renk ve boyut seçenekleri, benzer ürünler |
| `/api/kategoriler` | Kategoriler ve her kategorinin ürün sayısı |
| `/api/kategoriler/:slug` | Kategori bilgileri |
| `/api/kategoriler/:slug/urunler` | Kategoriye ait filtrelenebilir ve sayfalı ürün listesi |
| `/api/markalar` | Markalar ve her markanın ürün sayısı |
| `/api/markalar/:slug` | Marka bilgileri |
| `/api/markalar/:slug/urunler` | Markaya ait filtrelenebilir ve sayfalı ürün listesi |
| `/api/kampanyalar` | Beş kampanya ve seçki, koşulları ve ürün sayıları |
| `/api/kampanyalar/:slug` | Kampanya açıklaması, görseli ve koşulları |
| `/api/kampanyalar/:slug/urunler` | Kampanyaya ait filtrelenebilir ve sayfalı ürün listesi |
| `/api/bannerlar` | Ana sayfadaki üç üst ve yedi alt banner |

Menüdeki bölümlerin sayfa ayarları `app/data/bakim-bolumleri.ts` içinde birleşir. Bir bölümün ürünleri `*-urunleri.json`, sayfa sıraları `*-siralari.json`, filtreleri `*-filtreleri.json` dosyalarındadır.

Ürün listeleme ve arama uçları `ara`, `kategori`, `minFiyat`, `maxFiyat`, `siralama` (`begeni`, `ad-artan`, `ad-azalan`, `artan` veya `azalan`), `sayfa` ve `limit` parametrelerini alır. Aynı filtre grubundaki `kategori` değerleri `|` ile ayrılır, farklı gruplar için parametre yinelenir. Yanıtta `urunler`, `toplam`, `sayfa`, `limit`, `secenekSayilari` ve `fiyatAraligi` alanları bulunur. Arama ucu `ara` parametresini gerektirir ve ayrıca `ilgiliKategoriler` döndürür. Geçersiz sorgu 400, bulunamayan ürün, kategori, marka veya kampanya 404 döndürür. Örnek kategori isteği aşağıdadır.

```text
http://127.0.0.1:3001/api/kategoriler/vucut-banyo/urunler?minFiyat=100&maxFiyat=900&siralama=artan&sayfa=2&limit=5
```

Birleşik katalogda 504 benzersiz kayıt bulunur. `app/data/kategoriler.json` 183 kategori, `app/data/markalar.json` 8 marka tanımlar. Yedi kurgusal markaya ait 41 örnek ürün `app/data/ornek-katalog-urunleri.json` içindedir. Önceki katalog ürünleri kaynak kategori etiketleri ve ürün koduyla eşleştirilir. Örnek ürünler kategori ve markalarını doğrudan JSON'da belirtir.

`npm run typecheck` Nuxt kodunda, `npm run api:check` Express kodunda TypeScript kontrolü yapar. `npm test`, `tests/` klasöründeki sepet, kargo, kart ve mağaza arama testlerini Vitest ile çalıştırır.

## Kampanyalar ve bannerlar

`app/data/bannerlar.json` ana sayfadaki kayan görsellerin sırasını, açıklamasını ve varsa bağlantısını tanımlar. Üstteki üç görsel ilgili kampanya sayfasını açar. Alttaki yedi görsel tanıtım içerikleri olarak görünür.

`app/data/kampanyalar.json` hangi ürün grubunun ve koşulların sayfada gösterileceğini belirler. Banyo ve vücut, parfüm ve makyaj, yılbaşı kampanyaları stoktaki indirimli ürünleri listeler. Kartlarda indirimli fiyat ile önceki fiyat birlikte görünür.

## Giriş, kayıt ve profil

`npm run api` ile katalog açıkken ayrı bir PowerShell terminalinde Authentication Emulator çalıştırılabilir.

```powershell
npx --yes firebase-tools@15.40.0 emulators:start --only auth --project demo-kozmetik
```

Nuxt'u başlatacağın terminalde emulator adresini tanımla.

```powershell
$env:NUXT_PUBLIC_FIREBASE_AUTH_EMULATOR_URL = 'http://127.0.0.1:9099'
npm run dev
```

Tarayıcıda **Hesabım → Hesap oluştur** akışıyla `sunum-ornek@example.test` gibi bir deneme hesabı aç. Çıkış yaptıktan sonra tekrar giriş yap. Şifre sıfırlama bağlantısı, emulator terminalinde görünür.

Profil, adres, sipariş, favori, sepet ve kişisel değerlendirme işlemleri için Firestore Emulator da çalışmalı. Proje `firebase-tools@15.40.0` ve JDK 21 ile test edildi.

Sadece Auth emülatörü açıksa mevcut deneme hesabını, onu durdurmadan önce ayrı bir terminalde dışa aktarabilirsin. Bu örnek veriyi proje klasörünün dışında saklar.

```powershell
npx --yes firebase-tools@15.40.0 emulators:export "$env:LOCALAPPDATA\demo-kozmetik" --project demo-kozmetik
```

Auth terminalini durdurup iki emülatörü birlikte aç. Önceki komutla bir yedek aldıysan bu başlatma komutuna `--import="$env:LOCALAPPDATA\demo-kozmetik"` ekle.

```powershell
npx --yes firebase-tools@15.40.0 emulators:start --only "auth,firestore" --project demo-kozmetik --export-on-exit="$env:LOCALAPPDATA\demo-kozmetik"
```

`firestore.rules` güncellendiğinde emülatörü çalıştığı terminalde `Ctrl+C` ile durdur. Dışa aktarma tamamlanınca emülatörü yeni kurallarla ve önceki kayıtları içe aktararak başlat.

```powershell
npx --yes firebase-tools@15.40.0 emulators:start --only "auth,firestore" --project demo-kozmetik "--import=$env:LOCALAPPDATA\demo-kozmetik" "--export-on-exit=$env:LOCALAPPDATA\demo-kozmetik"
```

Nuxt terminalinde iki adresi birlikte ayarla ve sunucuyu yeniden başlat.

```powershell
$env:NUXT_PUBLIC_FIREBASE_AUTH_EMULATOR_URL = 'http://127.0.0.1:9099'
$env:NUXT_PUBLIC_FIREBASE_FIRESTORE_EMULATOR_URL = 'http://127.0.0.1:8080'
npm run dev
```

**Kişisel Bilgilerim** sayfasından adını kaydedebilir, şifre değiştirme bağlantısı isteyebilirsin. Profil `users/{uid}` belgesinde tutulur. `firestore.rules` kullanıcının yalnızca kendi profilini okumasına ve geçerli alanları düzenlemesine izin verir. `auth` middleware ziyaretçiyi giriş sayfasına, `guest` middleware giriş yapmış kullanıcıyı hesap sayfasına yönlendirir.

Gerçek Firebase projesinde Web App oluştur, Authentication içinde **Email/Password** sağlayıcısını etkinleştir ve Cloud Firestore veritabanını oluştur. Web App ayarlarını `.env.example` dosyasından oluşturduğun yerel `.env` dosyasına gir. `firestore.rules` dosyasını kendi Firebase projenin kurallarına uygula. Gerçek proje kullanırken emulator adreslerini boş bırak.

## Teslimat adresleri ve deneme siparişi

1. Bir ürünü sepete ekle. **Sepet → 2. Adıma Geçin → Sepeti Onayla** adımlarını izle. Oturum gerekiyorsa giriş yaptıktan veya hesap oluşturduktan sonra ödeme sayfası açılır. Sepet boşken `sepet-dolu` kuralı sepet sayfasına yönlendirir.
2. Kayıtlı adresin yoksa adres formu kendiliğinden açılır, varsa **Yeni adres ekle** düğmesini kullan. Ödeme sayfasından ayrılmadan bir örnek teslimat adresi kaydet. Adresler, Hesabım içinden de yönetilebilir.
3. Teslimat adresini seç ve **Sepeti Onayla** düğmesine bas. Ödeme adımında **Deneme kartını doldur** düğmesini kullan ve **Sepeti Onayla** ile siparişi tamamla. Kart formu, Mesafeli Satış Sözleşmesi onaylanınca açılır. Kargo 69,90 TL, 1.500 TL ve üzerindeki sepetlerde ücretsizdir. Tutarlar eğitim amaçlı örnek değerlerdir.
4. Sipariş onayını aç ve **Siparişlerim** sayfasından siparişi tekrar görüntüle. Kart formu yalnızca `4242 4242 4242 4242` deneme kartını kabul eder. Kart alanları `KartFormu.vue` içinde kalır, kaydedilmez ve hiçbir yere gönderilmez. Ödeme sağlayıcısı kullanılmaz.

Adresler `users/{uid}/addresses`, siparişler `users/{uid}/orders` altında tutulur. Sipariş oluşturulurken Firestore işlemi teslimat adresinin o andaki bilgilerini siparişe kaydeder. Kullanıcı daha sonra adres defterini düzenlediğinde veya adresi sildiğinde siparişteki teslimat bilgisi korunur. Kurallar adres ve siparişlere yalnızca kendi hesabından erişime izin verir.

## Hesaba bağlı sepet, favoriler ve değerlendirmeler

| Belge yolu | Kullanım |
| --- | --- |
| `users/{uid}/carts/active` | Hesabın sepet satırları ve adetleri. Sipariş oluşturma ve satın alınan adetlerin düşülmesi aynı Firestore işleminde gerçekleşir. |
| `users/{uid}/favorites/active` | Ürün kartları ve ürün detayı üzerinden kaydedilen favoriler. |
| `users/{uid}/reviews/{urunId}` | Kullanıcının bir ürün için kaydettiği 1–5 puan ve değerlendirme metni. |

Misafir sepeti ve favoriler tarayıcıdaki Pinia durumunda tutulur. Oturum açılırken favoriler birleştirilir. Aynı ürün iki sepette de varsa en yüksek adet alınır. Hesap açıkken bir sekmede yapılan değişiklikler diğer açık sekmelere de yansır.

Ürün detayından değerlendirme yazılabilir. **Hesabım → Yorumlarım** üzerinden değerlendirmeler görüntülenir, düzenlenir ve silinir. Firestore kuralları bu kayıtları hesap sahibine özel tutar. Ürün detayındaki örnek yorumlar yerel katalog içeriğidir.

## Hesap yerleşimi ve alışveriş pencereleri

Hesap menüsünde Profilim, Siparişlerim, Adreslerim, Favorilerim ve Yorumlarım bağlantıları bulunur. İlgili menü bağlantısı sipariş detayında da etkin görünür. Dar ekranlarda menü, hesap içeriğinin üzerine yerleşir.

| Denenecek işlem | Giriş noktası |
| --- | --- |
| Eklenen ürünü ve benzer ürünleri gösteren mini sepet panelini aç | Ürün kartlarındaki sepete ekle düğmesi |
| Sepet adedini değiştir, ürünü kaldır veya ödeme sayfasına geç | Üst menüdeki sepet simgesi (`/sepet`) |
| Geçerli hesapla giriş yap | Hesap simgesi veya mobil menüdeki giriş bağlantısı |
| Ürünü ve görsellerini hızlıca incele | Katalog kartındaki **Hızlı incele** düğmesi |
| Fiyat, kategori veya sıralamayı uygula | Mobil katalogda **Filtrele ve sırala** |
| Teslimat adresini ekle veya düzenle | **Hesabım → Adreslerim** |

Pencereler HTML `dialog` öğesini kullanır. Escape tuşuyla kapatılabilir. Ürün bileşenleri ve formlar veriyi prop ile alır, işlemi üst katmana olayla bildirir. Pinia çağrıları sayfa, layout ve bunların kullandığı composable'larda yapılır.

## Yılbaşı Özel Koleksiyonu

Öne çıkan seçkide 10 ürün bulunur. Ok düğmeleri ve klavye okları listeyi bir kart ilerletir. Dokunmatik ekranda liste yatay kaydırılabilir. Ürün kartları katalog puanını ve proje içindeki ürün fotoğrafını gösterir. Yerel görsel yüklenemezse katalogdaki yedek adres denenir.

Tüm koleksiyon 60 üründen oluşur. İlk sayfada 48 ürün, `?sayfa=2` adresinde kalan 12 ürün yer alır. Filtre uygulandığında ürünler ilk sayfadan gösterilir. Keşif bölümünde sekiz kategori ve seçki bağlantısı bulunur.

## Bilinen eksikler

- Fatura adresi teslimat adresiyle aynıdır. 3D Secure, kart saklama ve Iyzico seçenekleri kapalıdır.
- Giriş e-posta ve şifreyle yapılır. Referans sitedeki telefon numarasıyla giriş yoktur.
- Kupon, sosyal hesap bağlama ve SMS tercihi yoktur. Puanlar gösterilir, sepette kullanılamaz.
- Ürün içerik listeleri katalogda bulunmaz, ürünlerin çoğunda tek fotoğraf vardır.
- Filtrelerdeki ürün sayıları projedeki kataloğa göre hesaplanır, referans siteden farklı olabilir.
- Mağaza bulucuda sekiz ilden 30 mağaza vardır. İzmir mağazalarının çalışma saatleri girilmemiştir. İller arası uzaklık hesaplanmaz.
- Birim testleri sepet işlemlerini, kargo hesabını, kart doğrulamasını ve mağaza aramasını kapsar, bileşen testi yoktur.
