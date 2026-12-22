<script setup lang="ts">
import AlanEtiketi from '~/components/atoms/AlanEtiketi.vue'
import Dugme from '~/components/atoms/Dugme.vue'
import FormMesaji from '~/components/atoms/FormMesaji.vue'
import OnayKutusu from '~/components/atoms/OnayKutusu.vue'
import MetinGirdisi from '~/components/atoms/MetinGirdisi.vue'
import { computed, reactive, ref, useId } from 'vue'
import type { KimlikBilgileri, KimlikIslemi } from '~/types/kimlik'

const props = defineProps<{
  islem: KimlikIslemi
  devreDisi: boolean
  gonderiliyor: boolean
}>()
const emit = defineEmits<{ gonder: [bilgiler: KimlikBilgileri] }>()

const ad = ref('')
const soyad = ref('')
const eposta = ref('')
const sozlesme = ref(false)
const sifre = ref('')
const sifreTekrar = ref('')
const alanHatasi = reactive({ ad: '', soyad: '', eposta: '', sifre: '', sifreTekrar: '', sozlesme: '' })
const alanId = useId()
const sifreGerekli = computed(() => props.islem !== 'sifre-sifirla')
const kayit = computed(() => props.islem === 'kayit')
const dugme = computed(() => {
  if (props.gonderiliyor) return 'Bekleyin…'
  if (props.islem === 'giris') return 'GİRİŞ YAP'
  if (props.islem === 'kayit') return 'HESAP OLUŞTUR'
  return 'Sıfırlama bağlantısı gönder'
})

function gonder() {
  if (props.devreDisi || props.gonderiliyor) return
  const temizEposta = eposta.value.trim()
  alanHatasi.eposta = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(temizEposta) ? '' : 'Geçerli bir e-posta adresi yaz.'
  alanHatasi.sifre = ''
  alanHatasi.sifreTekrar = ''

  if (sifreGerekli.value && !sifre.value) {
    alanHatasi.sifre = 'Şifreni yaz.'
  } else if (kayit.value && sifre.value.length < 6) {
    alanHatasi.sifre = 'Şifre en az 6 karakter olmalı.'
  }
  if (kayit.value && (!sifreTekrar.value || sifre.value !== sifreTekrar.value)) {
    alanHatasi.sifreTekrar = 'Şifreyi aynı şekilde tekrar yaz.'
  }
  alanHatasi.ad = kayit.value && ad.value.trim().length < 2 ? 'Adınızı yazın.' : ''
  alanHatasi.soyad = kayit.value && soyad.value.trim().length < 2 ? 'Soyadınızı yazın.' : ''
  alanHatasi.sozlesme = kayit.value && !sozlesme.value ? 'Devam etmek için kullanım koşullarını onaylayın.' : ''
  if (Object.values(alanHatasi).some(Boolean)) return

  emit('gonder', {
    eposta: temizEposta,
    sifre: sifre.value,
    ...(kayit.value ? { adSoyad: ad.value.trim() + ' ' + soyad.value.trim() } : {}),
  })
}
</script>

<template>
  <form class="kimlik-formu" novalidate @submit.prevent="gonder">
    <template v-if="kayit">
      <div>
        <AlanEtiketi :alan="alanId + '-ad'">Ad*</AlanEtiketi>
        <MetinGirdisi :id="alanId + '-ad'" v-model="ad" name="given-name" type="text" autocomplete="given-name" maxlength="39" required
          :aria-invalid="Boolean(alanHatasi.ad)" :aria-describedby="alanHatasi.ad ? alanId + '-ad-hata' : undefined" />
        <FormMesaji :id="alanId + '-ad-hata'" :metin="alanHatasi.ad" hata />
      </div>
      <div>
        <AlanEtiketi :alan="alanId + '-soyad'">Soyad*</AlanEtiketi>
        <MetinGirdisi :id="alanId + '-soyad'" v-model="soyad" name="family-name" type="text" autocomplete="family-name" maxlength="39" required
          :aria-invalid="Boolean(alanHatasi.soyad)" :aria-describedby="alanHatasi.soyad ? alanId + '-soyad-hata' : undefined" />
        <FormMesaji :id="alanId + '-soyad-hata'" :metin="alanHatasi.soyad" hata />
      </div>
    </template>
    <div>
      <AlanEtiketi :alan="alanId + '-eposta'">E-Posta*</AlanEtiketi>
      <MetinGirdisi :id="alanId + '-eposta'" v-model="eposta" name="email" type="email" autocomplete="email" required
        :aria-invalid="Boolean(alanHatasi.eposta)" :aria-describedby="alanHatasi.eposta ? alanId + '-eposta-hata' : undefined" />
      <FormMesaji :id="alanId + '-eposta-hata'" :metin="alanHatasi.eposta" hata />
    </div>
    <div v-if="sifreGerekli">
      <AlanEtiketi :alan="alanId + '-sifre'">Şifre*</AlanEtiketi>
      <MetinGirdisi :id="alanId + '-sifre'" v-model="sifre" name="password" type="password" required
        :autocomplete="kayit ? 'new-password' : 'current-password'"
        :aria-invalid="Boolean(alanHatasi.sifre)" :aria-describedby="alanHatasi.sifre ? alanId + '-sifre-hata' : undefined" />
      <FormMesaji :id="alanId + '-sifre-hata'" :metin="alanHatasi.sifre" hata />
    </div>
    <div v-if="kayit">
      <AlanEtiketi :alan="alanId + '-sifre-tekrar'">Şifre tekrar*</AlanEtiketi>
      <MetinGirdisi :id="alanId + '-sifre-tekrar'" v-model="sifreTekrar" name="password-confirmation" type="password" autocomplete="new-password" required
        :aria-invalid="Boolean(alanHatasi.sifreTekrar)" :aria-describedby="alanHatasi.sifreTekrar ? alanId + '-sifre-tekrar-hata' : undefined" />
      <FormMesaji :id="alanId + '-sifre-tekrar-hata'" :metin="alanHatasi.sifreTekrar" hata />
    </div>
    <div v-if="kayit" class="sozlesme-onayi">
      <OnayKutusu :id="alanId + '-sozlesme'" v-model="sozlesme" name="sozlesme" :aria-invalid="Boolean(alanHatasi.sozlesme)" />
      <label :for="alanId + '-sozlesme'"><NuxtLink to="/kullanim-kosullari" target="_blank">Kullanım koşullarını</NuxtLink> okudum, onaylıyorum</label>
      <FormMesaji :metin="alanHatasi.sozlesme" hata />
    </div>
    <Dugme tip="submit" gorunum="birincil" :disabled="devreDisi || gonderiliyor">{{ dugme }}</Dugme>
  </form>
</template>

<style scoped>
.kimlik-formu { display: grid; gap: 22px; margin-block: 26px; }
.kimlik-formu > div:not(.sozlesme-onayi) { position: relative; }
.kimlik-formu > div:not(.sozlesme-onayi) label { position: absolute; top: -9px; left: 12px; padding-inline: 12px; background: #fff; color: #014e2e; font-size: 13px; font-weight: 500; }
input:not([type='checkbox']) { box-sizing: border-box; width: 100%; height: 46px; padding: 0 12px; border: 1px solid #a9a9a9; border-radius: 4px; background: #fff; font: inherit; }
input:not([type='checkbox']):focus-visible { border-color: #014e2e; outline: 1px solid #014e2e; }
[aria-invalid='true'] { border-color: #a52a2a !important; }
p { margin: 6px 0 0; color: #a52a2a; font-size: 13px; }
.sozlesme-onayi { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.sozlesme-onayi input { width: 22px; height: 22px; margin: 0; accent-color: #014e2e; }
.sozlesme-onayi a { color: inherit; }
.sozlesme-onayi p { width: 100%; margin: 0; }
.kimlik-formu button { justify-self: center; width: min(100%, 321px); min-height: 50px; border: 0; border-radius: 4px; color: #fff; background: #014e2e; font: inherit; font-size: 16px; font-weight: 700; cursor: pointer; }
.kimlik-formu button:disabled { opacity: .5; cursor: default; }
</style>
