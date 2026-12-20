<script setup lang="ts">
import { ref } from 'vue'
import AdresPenceresi from '~/components/organisms/AdresPenceresi.vue'
import { useTeslimatAdresleri } from '~/composables/useTeslimatAdresleri'
import type { AdresBilgileri, TeslimatAdresi } from '~/types/siparis'

definePageMeta({ layout: 'hesap', middleware: 'auth' })
useHead({ title: 'Adreslerim', meta: [{ name: 'robots', content: 'noindex' }] })

const route = useRoute()
const { kullanilabilir, adresler, yukleniyor, listeHatasi, kaydet, sil } = useTeslimatAdresleri()

const pencereAcik = ref(false)
const duzenlenen = ref<TeslimatAdresi>()
const kaydediliyor = ref(false)
const formHatasi = ref('')
const islemHatasi = ref('')
const silinenAdresId = ref('')

function pencereyiAc(adres?: TeslimatAdresi) {
  duzenlenen.value = adres
  formHatasi.value = ''
  pencereAcik.value = true
}

async function adresKaydet(adres: AdresBilgileri) {
  if (kaydediliyor.value) return
  kaydediliyor.value = true
  formHatasi.value = ''
  try {
    await kaydet(adres, duzenlenen.value?.id)
    pencereAcik.value = false
  } catch {
    formHatasi.value = 'Adres kaydedilemedi. Bilgileri ve bağlantıyı kontrol edin.'
  } finally {
    kaydediliyor.value = false
  }
}

async function adresSil(adres: TeslimatAdresi) {
  if (silinenAdresId.value || !window.confirm('“' + adres.baslik + '” adresi silinsin mi?')) return
  islemHatasi.value = ''
  silinenAdresId.value = adres.id
  try {
    await sil(adres.id)
  } catch {
    islemHatasi.value = 'Adres silinemedi.'
  } finally {
    silinenAdresId.value = ''
  }
}
</script>

<template>
  <main class="icerik">
    <NuxtLink to="/hesabim">Hesabım</NuxtLink>
    <h1>Adreslerim</h1>
    <p v-if="!kullanilabilir" role="status">Adresleri yönetmek için Firestore bağlantısı gerekli.</p>
    <template v-else>
      <button type="button" @click="pencereyiAc()">Adres ekle</button>
      <p v-if="yukleniyor" role="status">Adresler yükleniyor…</p>
      <p v-else-if="listeHatasi" role="alert">{{ listeHatasi }}</p>
      <p v-else-if="!adresler.length">Kayıtlı adresiniz yok.</p>

      <ul v-else class="adres-listesi">
        <li v-for="adres in adresler" :key="adres.id">
          <h2>{{ adres.baslik }}</h2>
          <p>{{ adres.alici }}</p>
          <p>{{ adres.acikAdres }} · {{ adres.ilce }} / {{ adres.il }}</p>
          <p>{{ adres.telefon }}</p>
          <button type="button" :aria-label="adres.baslik + ' adresini düzenle'" @click="pencereyiAc(adres)">Düzenle</button>
          <button type="button" :aria-label="adres.baslik + ' adresini sil'" :disabled="Boolean(silinenAdresId)"
            @click="adresSil(adres)">Sil</button>
        </li>
      </ul>
      <p v-if="islemHatasi" role="alert">{{ islemHatasi }}</p>
      <AdresPenceresi v-if="pencereAcik" :adres="duzenlenen" :kaydediliyor="kaydediliyor" :hata="formHatasi"
        @kapat="pencereAcik = false" @kaydet="adresKaydet" />
    </template>
    <p v-if="route.query.devam === 'odeme'"><NuxtLink to="/odeme">Ödemeye dön</NuxtLink></p>
  </main>
</template>

<style scoped>
.adres-listesi { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 12px; padding: 0; list-style: none; }
li { padding: 14px; border: 1px solid #d1ddd3; }
h2 { margin: 0 0 10px; font-size: 19px; }
p { overflow-wrap: anywhere; }
button { padding: 7px; font: inherit; cursor: pointer; }
li button + button { margin-left: 8px; }
</style>
