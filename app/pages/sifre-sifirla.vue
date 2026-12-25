<script setup lang="ts">
import KimlikFormu from '~/components/molecules/KimlikFormu.vue'
import { useKimlikFormu } from '~/composables/useKimlikFormu'

definePageMeta({ layout: 'kimlik', middleware: 'guest' })
useSeoMeta({ title: 'Şifre sıfırla', description: 'Hesabının şifresini yenilemek için bağlantı iste.', ogTitle: 'Şifre sıfırla', ogDescription: 'Hesabının şifresini yenilemek için bağlantı iste.' })

const { kimlikStore, devamSorgusu, gonderiliyor, hata, bilgi, gonder } = useKimlikFormu('sifre-sifirla')
</script>

<template>
  <section>
    <h1>Şifre Sıfırla</h1>
    <p v-if="kimlikStore.durum === 'baglanti-yok'" role="status">
      Firebase Authentication bağlantısı henüz ayarlanmamış.
    </p>
    <KimlikFormu islem="sifre-sifirla" :devre-disi="kimlikStore.durum !== 'hazir'" :gonderiliyor="gonderiliyor" @gonder="gonder" />
    <p v-if="hata" role="alert">{{ hata }}</p>
    <p v-if="bilgi" role="status">{{ bilgi }}</p>
    <nav class="kimlik-baglantilari" aria-label="Hesap işlemleri">
      <NuxtLink :to="{ path: '/giris', query: devamSorgusu }">Girişe dön</NuxtLink>
    </nav>
  </section>
</template>
