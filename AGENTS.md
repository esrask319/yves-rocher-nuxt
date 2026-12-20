# Proje kuralları

- Nuxt 3, Vue 3 Composition API, TypeScript strict ve Pinia kullan. Yeni Vue dosyalarında `<script setup lang="ts">` yaz. Açık `any` kullanma. Paylaşılan veri tiplerini `app/types` altında tanımla.
- Atom tek sorumlu arayüz parçasıdır. Molecule veriyi props ile alır ve olayları emit ile bildirir. Organism bölümleri birleştirir. Layout ortak yerleşimi ve slotu, page ise rota, veri çekme ve sayfa akışını yönetir. Küçük bileşenleri doğrudan API veya store'a bağlama.
- Nuxt rota dosyalarında ve bileşenlerde mevcut adlandırmayı izle. Route Rules ve README'de sayfanın render modunu belirt.
- Herkese açık katalog yerel JSON üzerinden Express ile sunulur. Hesaba özel veriler Firebase Auth ve Firestore ile yönetilir. Gizli bilgiler yerel ortam değişkenlerinden okunur. Örnek ortam dosyasına yalnızca yer tutucu değerler yaz.
- Hedef sitenin gerçek API'sine otomatik istek atma. Yeni içerikte örnek ürün verileri ve kullanımına izin verilen görseller kullan. Ödeme, kargo ve stok gösterimleri eğitim amaçlı simülasyondur.
- Değişikliği çalıştırıp ilgili akışı doğrula. Önemli ajan kullanımını, doğrulama sonucunu ve yapılan düzeltmeleri `AI-LOG.md` dosyasına kaydet. Her commit, tek başına açıklanabilen bir değişikliği göstermeli.
