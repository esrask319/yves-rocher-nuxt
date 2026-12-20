<script setup lang="ts">
import BilgiSayfasi from '~/components/organisms/BilgiSayfasi.vue'
import { useBilgiSayfasi } from '~/composables/useBilgiSayfasi'

const sayfa = useBilgiSayfasi('sss')
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa">
    <div class="sss-sorulari">
      <details>
        <summary>Aradığım ürünü nasıl bulurum?</summary>
        <p>Üstteki arama alanına ürün adını veya kodunu yaz. <NuxtLink to="/kategori">Kategoriler</NuxtLink> üzerinden fiyat filtresini de kullanabilirsin.</p>
      </details>
      <details>
        <summary>Teslimat adresimi nasıl eklerim?</summary>
        <p>Deneme hesabına giriş yap ve <NuxtLink to="/adreslerim">Adreslerim</NuxtLink> sayfasında <strong>Adres ekle</strong> düğmesini seç.</p>
      </details>
      <details>
        <summary>Kargo ücretini nerede görürüm?</summary>
        <p><NuxtLink to="/sepet">Sepet</NuxtLink> üzerinden ödemeye ilerle. Adres seçtikten sonra kargo adımı kullanılabilir yöntemleri ve ücretleri gösterir.</p>
      </details>
      <details>
        <summary>Kampanyalı fiyat sepetimde ne zaman görünür?</summary>
        <p><NuxtLink to="/kampanyalar">Kampanya</NuxtLink> detayındaki koşulları incele. Adet indirimi olan üründen gerekli sayıda sepete eklediğinde toplam otomatik güncellenir.</p>
      </details>
      <details>
        <summary>Sipariş detayını nasıl açarım?</summary>
        <p>Oturum açıp <NuxtLink to="/siparislerim">Siparişlerim</NuxtLink> sayfasından ilgili kaydı seç. Ürünleri, teslimat adresini ve toplamı burada görebilirsin.</p>
      </details>
      <details>
        <summary>Deneme hesabımın şifresini nasıl sıfırlarım?</summary>
        <p><NuxtLink to="/sifre-sifirla">Şifremi unuttum</NuxtLink> sayfasında hesap e-postanı gir. Yerel denemede sıfırlama bağlantısı Firebase emülatörü çıktısında görünür.</p>
      </details>
    </div>
  </BilgiSayfasi>
</template>

<style scoped>
.sss-sorulari { display: grid; gap: 8px; }
details { padding: 10px 12px; border: 1px solid #d1ddd3; }
summary { cursor: pointer; font-weight: 600; }
p { margin: 8px 0 0; }
</style>
