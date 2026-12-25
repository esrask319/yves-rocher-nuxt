<script setup lang="ts">
import BilgiSayfasi from '~/components/organisms/BilgiSayfasi.vue'
import { useBilgiSayfasi } from '~/composables/useBilgiSayfasi'

const sayfa = useBilgiSayfasi('gizlilik')
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa">
    <h2>Hesap ve teslimat bilgileri</h2>
    <p>
      Deneme hesabının telefon, e-posta ve giriş işlemleri Firebase Authentication ile yürütülür.
      Firestore, görünen adı, kaydedilen örnek teslimat adreslerini ve onaylanan deneme siparişlerini hesap kimliğiyle ilişkilendirir.
      Yerel çalıştırmada bu işlemler Firebase emülatöründe gerçekleşir.
    </p>

    <h2>Hesap erişimi</h2>
    <p>
      Profil, adres ve siparişler oturum açmış ilgili hesaba gösterilir.
      <NuxtLink to="/hesabim">Hesabım</NuxtLink> sayfasında görünen adını,
      <NuxtLink to="/adreslerim">Adreslerim</NuxtLink> bölümünde adreslerini düzenleyebilirsin.
      Sipariş detayı, onay anında seçilen teslimat bilgisini gösterir.
    </p>

    <h2 id="tarayici-verileri">Tarayıcı verileri</h2>
    <p>Misafir sepeti ve favoriler açık oturum boyunca bellekte tutulur. Bir deneme hesabına giriş yaptığında kayıtlı listelerine hesabından ulaşabilirsin.</p>

    <h2>Örnek bilgilerle dene</h2>
    <p>
      Hesap ve adres formlarında deneme bilgileri kullan.
      <NuxtLink to="/iletisim">İletişim</NuxtLink> formu yazdığın örnek mesajı tarayıcıda önizler.
    </p>
  </BilgiSayfasi>
</template>
