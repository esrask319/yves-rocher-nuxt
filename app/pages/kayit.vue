<script setup lang="ts">
import KimlikFormu from '~/components/molecules/KimlikFormu.vue'
import { useKimlikFormu } from '~/composables/useKimlikFormu'

definePageMeta({ layout: 'kimlik', middleware: 'guest' })
useSeoMeta({ title: 'Hesap oluştur', description: 'E-posta adresinle yeni bir deneme hesabı oluştur.', ogTitle: 'Hesap oluştur', ogDescription: 'E-posta adresinle yeni bir deneme hesabı oluştur.' })

const { kimlikStore, devamSorgusu, gonderiliyor, hata, bilgi, gonder } = useKimlikFormu('kayit')
</script>

<template>
  <section>
    <h1>Hesap Oluştur</h1>
    <p v-if="kimlikStore.durum === 'baglanti-yok'" role="status">
      Firebase Authentication bağlantısı henüz ayarlanmamış.
    </p>
    <KimlikFormu islem="kayit" :devre-disi="kimlikStore.durum !== 'hazir'" :gonderiliyor="gonderiliyor" @gonder="gonder" />
    <p v-if="hata" role="alert">{{ hata }}</p>
    <p v-if="bilgi" role="status">{{ bilgi }}</p>
    <nav class="kimlik-baglantilari" aria-label="Hesap işlemleri">
      <NuxtLink :to="{ path: '/giris', query: devamSorgusu }">Giriş yap</NuxtLink>
    </nav>
  </section>
</template>
