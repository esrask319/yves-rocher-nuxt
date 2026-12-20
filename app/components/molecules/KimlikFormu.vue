<script setup lang="ts">
import AlanEtiketi from '~/components/atoms/AlanEtiketi.vue'
import Dugme from '~/components/atoms/Dugme.vue'
import FormMesaji from '~/components/atoms/FormMesaji.vue'
import MetinGirdisi from '~/components/atoms/MetinGirdisi.vue'
import { computed, reactive, ref, useId } from 'vue'
import type { KimlikBilgileri, KimlikIslemi } from '~/types/kimlik'

const props = defineProps<{
  islem: KimlikIslemi
  devreDisi: boolean
  gonderiliyor: boolean
}>()
const emit = defineEmits<{ gonder: [bilgiler: KimlikBilgileri] }>()

const eposta = ref('')
const sifre = ref('')
const sifreTekrar = ref('')
const alanHatasi = reactive({ eposta: '', sifre: '', sifreTekrar: '' })
const alanId = useId()
const sifreGerekli = computed(() => props.islem !== 'sifre-sifirla')
const kayit = computed(() => props.islem === 'kayit')
const dugme = computed(() => {
  if (props.gonderiliyor) return 'Bekleyin…'
  if (props.islem === 'giris') return 'Giriş yap'
  if (props.islem === 'kayit') return 'Hesap oluştur'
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
  if (Object.values(alanHatasi).some(Boolean)) return

  emit('gonder', { eposta: temizEposta, sifre: sifre.value })
}
</script>

<template>
  <form class="kimlik-formu" novalidate @submit.prevent="gonder">
    <div>
      <AlanEtiketi :alan="alanId + '-eposta'">E-posta</AlanEtiketi>
      <MetinGirdisi :id="alanId + '-eposta'" v-model="eposta" name="email" type="email" autocomplete="email" required
        :aria-invalid="Boolean(alanHatasi.eposta)" :aria-describedby="alanHatasi.eposta ? alanId + '-eposta-hata' : undefined" />
      <FormMesaji :id="alanId + '-eposta-hata'" :metin="alanHatasi.eposta" hata />
    </div>
    <div v-if="sifreGerekli">
      <AlanEtiketi :alan="alanId + '-sifre'">Şifre</AlanEtiketi>
      <MetinGirdisi :id="alanId + '-sifre'" v-model="sifre" name="password" type="password" required
        :autocomplete="kayit ? 'new-password' : 'current-password'"
        :aria-invalid="Boolean(alanHatasi.sifre)" :aria-describedby="alanHatasi.sifre ? alanId + '-sifre-hata' : undefined" />
      <FormMesaji :id="alanId + '-sifre-hata'" :metin="alanHatasi.sifre" hata />
    </div>
    <div v-if="kayit">
      <AlanEtiketi :alan="alanId + '-sifre-tekrar'">Şifre tekrar</AlanEtiketi>
      <MetinGirdisi :id="alanId + '-sifre-tekrar'" v-model="sifreTekrar" name="password-confirmation" type="password" autocomplete="new-password" required
        :aria-invalid="Boolean(alanHatasi.sifreTekrar)" :aria-describedby="alanHatasi.sifreTekrar ? alanId + '-sifre-tekrar-hata' : undefined" />
      <FormMesaji :id="alanId + '-sifre-tekrar-hata'" :metin="alanHatasi.sifreTekrar" hata />
    </div>
    <Dugme tip="submit" gorunum="birincil" :disabled="devreDisi || gonderiliyor">{{ dugme }}</Dugme>
  </form>
</template>

<style scoped>
.kimlik-formu { display: grid; gap: 14px; margin-block: 22px; }
label { display: block; margin-bottom: 5px; }
input { box-sizing: border-box; width: 100%; min-height: 40px; padding: 7px; border: 1px solid #a5b8ae; border-radius: 4px; font: inherit; }
[aria-invalid='true'] { border-color: #a52a2a; }
p { margin: 4px 0 0; color: #a52a2a; font-size: 14px; }
button { justify-self: start; padding: 8px 16px; border: 1px solid #125136; border-radius: 4px; color: white; background: #125136; font: inherit; cursor: pointer; }
button:disabled { opacity: .6; cursor: default; }
</style>
