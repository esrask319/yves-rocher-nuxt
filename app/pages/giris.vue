<script setup lang="ts">
import KimlikFormu from '~/components/molecules/KimlikFormu.vue'
import { useKimlikFormu } from '~/composables/useKimlikFormu'

definePageMeta({ layout: 'kimlik', middleware: 'guest' })
useHead({ title: 'Giriş yap' })

const { kimlikStore, devamSorgusu, gonderiliyor, hata, bilgi, gonder } = useKimlikFormu('giris')
</script>

<template>
  <div>
    <section>
      <h1>Giriş Yap</h1>
      <p v-if="kimlikStore.durum === 'baglanti-yok'" role="status">
        Firebase Authentication bağlantısı henüz ayarlanmamış.
      </p>
      <KimlikFormu islem="giris" :devre-disi="kimlikStore.durum !== 'hazir'" :gonderiliyor="gonderiliyor" @gonder="gonder" />
      <p v-if="hata" role="alert">{{ hata }}</p>
      <p v-if="bilgi" role="status">{{ bilgi }}</p>
      <nav class="kimlik-baglantilari" aria-label="Hesap işlemleri">
        <NuxtLink :to="{ path: '/sifre-sifirla', query: devamSorgusu }">Şifremi unuttum</NuxtLink>
      </nav>
    </section>
    <section>
      <h2>Hesap Oluştur</h2>
      <p>Hesabınız yoksa birkaç adımda oluşturup alışverişinize kaldığınız yerden devam edebilirsiniz.</p>
      <NuxtLink class="kimlik-dugmesi" :to="{ path: '/kayit', query: devamSorgusu }">HESAP OLUŞTUR</NuxtLink>
    </section>
  </div>
</template>
