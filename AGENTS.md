# Proje kuralları

## Teknoloji ve mimari

- Nuxt 3, Vue 3 Composition API, TypeScript strict ve Pinia kullan. Yeni Vue dosyalarında `<script setup lang="ts">` yaz. Açık `any` kullanma. Paylaşılan veri tiplerini `app/types` altında tanımla.
- Atom tek sorumlu arayüz parçasıdır. Molecule veriyi props ile alır ve olayları emit ile bildirir. Organism bölümleri birleştirir. Layout ortak yerleşimi ve slotu, page ise rota, veri çekme ve sayfa akışını yönetir. Küçük bileşenleri doğrudan API veya store'a bağlama.
- Adlandırma: bileşenler Türkçe PascalCase (`UrunKarti.vue`), composable'lar `use` ile başlar (`useKimlik.ts`), store ve tip dosyaları küçük harfle yazılır (`sepet.ts`), rota ve veri dosyaları tireli küçük harftir (`cilt-analizi.vue`). Route Rules ve README'de sayfanın render modunu belirt.
- Herkese açık katalog yerel JSON üzerinden Express ile sunulur. Hesaba özel veriler Firebase Auth ve Firestore ile yönetilir. Gizli bilgiler yerel ortam değişkenlerinden okunur. Örnek ortam dosyasına yalnızca yer tutucu değerler yaz.

## Çalışma kuralları

- Hedef sitenin gerçek API'sine otomatik istek atma. Yeni içerikte örnek ürün verileri ve kullanımına izin verilen görseller kullan. Ödeme, kargo ve stok gösterimleri eğitim amaçlı simülasyondur.
- Değişikliği çalıştırıp ilgili akışı doğrula. Önemli ajan kullanımını, doğrulama sonucunu ve yapılan düzeltmeleri `AI-LOG.md` dosyasına kaydet. Her commit, tek başına açıklanabilen bir değişikliği göstermeli.

## Yapılmaması gerekenler

- `any` ile tip hatasını gizleme.
- Atom ve molecule içinden API, store veya composable'a bağlanma. Aynı işi yapan ikinci bir bileşen yazma.
- `.env`, Firebase gizli anahtarı, erişim tokenı veya gerçek kişisel veri yazma, ajana verme, commit'e ekleme.
- Ürün, fiyat veya mağaza bilgisi uydurma. Ürün kodlarının başındaki sıfırları silme.
- Çalıştırıp denemediğin kodu commit'e alma. Denenmeyen bir şeyi denenmiş gibi yazma.
- Kullanıcı istemeden commit veya push yapma. Birçok işi tek büyük commit'te toplama.
- Belgede olmayan paket, dosya veya özellik ekleme. Çalışan sayfayı baştan yazma.
