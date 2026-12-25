<script setup lang="ts">
import { useHesapProfili } from '~/composables/useHesapProfili'
import { useKimlikFormu } from '~/composables/useKimlikFormu'

definePageMeta({ layout: 'hesap', middleware: 'auth' })
useHead({ title: 'Kişisel Bilgilerim', meta: [{ name: 'robots', content: 'noindex' }] })

const { kimlikStore, gonderiliyor, hata: sifreHatasi, bilgi: sifreBilgisi, gonder } = useKimlikFormu('sifre-sifirla')
const { gorunenAd, kullanilabilir, yukleniyor, kaydediliyor, hata, bilgi, kaydet } = useHesapProfili()
</script>

<template>
  <main>
    <h1><NuxtLink to="/hesabim" aria-label="Hesabıma dön" />Kişisel Bilgilerim</h1>
    <section class="hesap-karti">
      <form v-if="kullanilabilir" @submit.prevent="kaydet">
        <label>
          Ad Soyad
          <input v-model="gorunenAd" name="ad" autocomplete="name" required minlength="2" maxlength="80" :disabled="yukleniyor || kaydediliyor">
        </label>
        <button type="submit" class="hesap-dugmesi" :disabled="yukleniyor || kaydediliyor">{{ kaydediliyor ? 'KAYDEDİLİYOR…' : 'KAYDET' }}</button>
      </form>
      <p v-else role="status">Bilgileri düzenlemek için Firestore bağlantısı gerekli.</p>
      <p v-if="hata" role="alert">{{ hata }}</p>
      <p v-if="bilgi" role="status">{{ bilgi }}</p>
    </section>
    <section class="hesap-karti">
      <h2>{{ kimlikStore.kullanici?.eposta ? 'E-posta ve şifre' : 'Telefon numarası' }}</h2>
      <p>{{ kimlikStore.kullanici?.eposta ?? kimlikStore.kullanici?.telefon }}</p>
      <button v-if="kimlikStore.kullanici?.eposta" type="button" class="hesap-islemi" :disabled="gonderiliyor"
        @click="gonder({ eposta: kimlikStore.kullanici?.eposta ?? '', sifre: '' })">Şifre değiştirme bağlantısı gönder</button>
      <p v-if="sifreHatasi" role="alert">{{ sifreHatasi }}</p>
      <p v-if="sifreBilgisi" role="status">{{ sifreBilgisi }}</p>
    </section>
  </main>
</template>

<style scoped>
form { display: grid; justify-items: start; gap: 16px; max-width: 420px; margin-bottom: 8px; }
label { display: grid; gap: 6px; width: 100%; font-weight: 600; }
input { box-sizing: border-box; width: 100%; height: 45px; padding: 0 12px; border: 1px solid #a9a9a9; border-radius: 4px; font: inherit; }
input:focus-visible { border-color: #014e2e; outline: 1px solid #014e2e; }
.hesap-karti + .hesap-karti { margin-top: 14px; }
</style>
