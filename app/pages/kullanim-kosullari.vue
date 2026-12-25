<script setup lang="ts">
import BilgiSayfasi from '~/components/organisms/BilgiSayfasi.vue'
import { useBilgiSayfasi } from '~/composables/useBilgiSayfasi'

const sayfa = useBilgiSayfasi('kosullar')
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa">
    <h2>Katalog ve kampanyalar</h2>
    <p>
      Ürün fiyatları, stok durumları ve kampanya koşulları eğitim amaçlı örnek katalog verileridir.
      Ürünün seçili fiyatını ve varsa adet indirimini ürün kartında görebilirsin.
    </p>

    <h2>Hesap ve sipariş denemesi</h2>
    <p>
      Hesap oluştururken örnek bir telefon numarası veya e-posta adresi kullan.
      Sepet, teslimat ve ödeme ekranları alışveriş akışını simüle eder.
      Onaylanan deneme siparişleri <NuxtLink to="/siparislerim">Siparişlerim</NuxtLink> bölümünde görünür.
    </p>

    <h2>İlgili bilgiler</h2>
    <p>
      Hesap bilgilerinin kullanımını <NuxtLink to="/gizlilik-politikasi">Gizlilik Politikası</NuxtLink> sayfasında,
      örnek talep adımlarını <NuxtLink to="/iade-ve-degisim">İade ve Değişim Koşulları</NuxtLink> sayfasında inceleyebilirsin.
    </p>
  </BilgiSayfasi>
</template>
