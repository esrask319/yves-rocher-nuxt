<script setup lang="ts">
import { ref, watch } from 'vue'
import { useHesapProfili } from '~/composables/useHesapProfili'
import { kimlikHataMesaji, useKimlik } from '~/composables/useKimlik'

definePageMeta({ layout: 'hesap', middleware: 'auth' })
useHead({ title: 'Hesabım', meta: [{ name: 'robots', content: 'noindex' }] })

const { kimlikStore, cikisYap } = useKimlik()
const { gorunenAd, kullanilabilir, yukleniyor, kaydediliyor, hata, bilgi, kaydet } = useHesapProfili()
const cikisHatasi = ref('')
const cikisYapiliyor = ref(false)

watch(() => kimlikStore.oturumAcik, (acik) => {
  if (!acik && kimlikStore.durum === 'hazir') void navigateTo('/giris', { replace: true })
})

async function oturumuKapat() {
  if (cikisYapiliyor.value) return
  cikisHatasi.value = ''
  cikisYapiliyor.value = true
  try {
    await cikisYap()
  } catch (error) {
    cikisHatasi.value = kimlikHataMesaji(error)
  } finally {
    cikisYapiliyor.value = false
  }
}
</script>

<template>
  <main class="icerik hesap-sayfasi">
    <h1>Hesabım</h1>
    <p v-if="!kimlikStore.kullanici" role="status">Oturum kontrol ediliyor…</p>

    <template v-else>
      <p class="hesap-eposta">{{ kimlikStore.kullanici.eposta }}</p>
      <form v-if="kullanilabilir" class="profil-formu" @submit.prevent="kaydet">
        <label for="gorunen-ad">Görünen ad</label>
        <input id="gorunen-ad" v-model="gorunenAd" autocomplete="name" required
          minlength="2" maxlength="80" :disabled="yukleniyor || kaydediliyor">
        <p v-if="yukleniyor" role="status">Profil yükleniyor…</p>
        <button type="submit" :disabled="yukleniyor || kaydediliyor">
          {{ kaydediliyor ? 'Kaydediliyor…' : 'Profili kaydet' }}
        </button>
      </form>
      <p v-else>Profil düzenleme için Firestore bağlantısı gerekli.</p>
      <p v-if="hata" role="alert">{{ hata }}</p>
      <p v-if="bilgi" role="status">{{ bilgi }}</p>

      <button type="button" :disabled="cikisYapiliyor" @click="oturumuKapat">Çıkış yap</button>
      <p v-if="cikisHatasi" role="alert">{{ cikisHatasi }}</p>
    </template>
  </main>
</template>

<style scoped>
.hesap-sayfasi { max-width: 650px; }
.profil-formu { display: grid; max-width: 420px; gap: 8px; margin-block: 22px; }
input, button { padding: 8px; font: inherit; }
button { width: fit-content; cursor: pointer; }
button:disabled { cursor: default; }
</style>
