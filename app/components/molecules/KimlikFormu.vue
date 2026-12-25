<script setup lang="ts">
import AlanEtiketi from '~/components/atoms/AlanEtiketi.vue'
import Dugme from '~/components/atoms/Dugme.vue'
import FormMesaji from '~/components/atoms/FormMesaji.vue'
import OnayKutusu from '~/components/atoms/OnayKutusu.vue'
import MetinGirdisi from '~/components/atoms/MetinGirdisi.vue'
import { computed, reactive, ref, useId } from 'vue'
import type { KimlikBilgileri, KimlikIslemi } from '~/types/kimlik'
import { telefonuDuzelt } from '~/utils/oturum'

const props = defineProps<{
  islem: KimlikIslemi
  devreDisi: boolean
  gonderiliyor: boolean
  /** Verilirse gönder düğmesinde varsayılan yazının yerine çıkar. */
  dugmeMetni?: string
  /** Telefon alanının altındaki kısa açıklama */
  aciklama?: string
  /** Üst etiketi gizler, numara yazılana kadar düğmeyi kapalı tutar. */
  sade?: boolean
}>()
const emit = defineEmits<{ gonder: [bilgiler: KimlikBilgileri] }>()

const ad = ref('')
const soyad = ref('')
const eposta = ref('')
const telefon = ref('')
const kod = ref('')
const sozlesme = ref(false)
const sifre = ref('')
const sifreTekrar = ref('')
const alanHatasi = reactive({ ad: '', soyad: '', telefon: '', kod: '', eposta: '', sifre: '', sifreTekrar: '', sozlesme: '' })
const alanId = useId()
const epostaGerekli = computed(() => ['giris', 'kayit', 'sifre-sifirla'].includes(props.islem))
const kayit = computed(() => props.islem === 'kayit')
const sifreGerekli = computed(() => kayit.value || props.islem === 'giris')
const adGerekli = computed(() => kayit.value || props.islem === 'ad')
const dugme = computed(() => {
  if (props.gonderiliyor) return 'Bekleyin…'
  if (props.dugmeMetni) return props.dugmeMetni
  if (props.islem === 'giris' || props.islem === 'telefon') return 'GİRİŞ YAP'
  if (props.islem === 'kod') return 'TELEFON NUMARAMI DOĞRULA'
  if (adGerekli.value) return 'HESAP OLUŞTUR'
  return 'Sıfırlama bağlantısı gönder'
})

function gonder() {
  if (props.devreDisi || props.gonderiliyor) return
  const temizEposta = eposta.value.trim()
  const temizTelefon = telefonuDuzelt(telefon.value)
  alanHatasi.telefon = props.islem === 'telefon' && !temizTelefon ? 'Cep telefonunu 05XX XXX XX XX biçiminde yaz.' : ''
  alanHatasi.kod = props.islem === 'kod' && !/^\d{6}$/.test(kod.value.trim()) ? '6 haneli kodu yaz.' : ''
  alanHatasi.eposta = !epostaGerekli.value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(temizEposta) ? '' : 'Geçerli bir e-posta adresi yaz.'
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
  alanHatasi.ad = adGerekli.value && ad.value.trim().length < 2 ? 'Adınızı yazın.' : ''
  alanHatasi.soyad = adGerekli.value && soyad.value.trim().length < 2 ? 'Soyadınızı yazın.' : ''
  alanHatasi.sozlesme = kayit.value && !sozlesme.value ? 'Devam etmek için kullanım koşullarını onaylayın.' : ''
  if (Object.values(alanHatasi).some(Boolean)) return

  emit('gonder', {
    eposta: temizEposta,
    sifre: sifre.value,
    telefon: temizTelefon,
    kod: kod.value.trim(),
    ...(adGerekli.value ? { adSoyad: ad.value.trim() + ' ' + soyad.value.trim() } : {}),
  })
}

/** Boş kod, yeni kod istendiğini bildirir. */
function yeniKodIste() {
  if (!props.gonderiliyor) emit('gonder', { eposta: '', sifre: '' })
}
</script>

<template>
  <form class="kimlik-formu" novalidate @submit.prevent="gonder">
    <div v-if="islem === 'telefon'">
      <AlanEtiketi v-if="!sade" :alan="alanId + '-telefon'">Telefon Numarası ile Giriş*</AlanEtiketi>
      <MetinGirdisi :id="alanId + '-telefon'" v-model="telefon" name="tel" type="tel" autocomplete="tel" maxlength="17" placeholder="Telefon Numarası ile Giriş" required
        :aria-label="sade ? 'Hesap oluşturmak için telefon numarası' : undefined"
        :aria-invalid="Boolean(alanHatasi.telefon)" :aria-describedby="alanHatasi.telefon ? alanId + '-telefon-hata' : undefined" />
      <FormMesaji :id="alanId + '-telefon-hata'" :metin="alanHatasi.telefon" hata />
      <p v-if="aciklama" class="alan-aciklamasi">{{ aciklama }}</p>
    </div>
    <div v-if="islem === 'kod'">
      <AlanEtiketi :alan="alanId + '-kod'">Doğrulama Kodu*</AlanEtiketi>
      <MetinGirdisi :id="alanId + '-kod'" v-model="kod" name="kod" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required
        :aria-invalid="Boolean(alanHatasi.kod)" :aria-describedby="alanHatasi.kod ? alanId + '-kod-hata' : undefined" />
      <FormMesaji :id="alanId + '-kod-hata'" :metin="alanHatasi.kod" hata />
      <p class="yeni-kod">Doğrulama Kodu Gelmedi <button type="button" @click="yeniKodIste">Tekrar Gönder</button></p>
    </div>
    <template v-if="adGerekli">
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
    <div v-if="epostaGerekli">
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
    <Dugme tip="submit" gorunum="birincil" :disabled="devreDisi || gonderiliyor || (sade && !telefon.trim())">{{ dugme }}</Dugme>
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
.kimlik-formu > button { justify-self: center; width: min(100%, 321px); min-height: 50px; border: 0; border-radius: 4px; color: #fff; background: #014e2e; font: inherit; font-size: 16px; font-weight: 700; cursor: pointer; }
.kimlik-formu > button:disabled { opacity: .5; cursor: default; }
.kimlik-formu .alan-aciklamasi { margin-top: 4px; color: #333; font-size: 11px; font-weight: 300; }
.kimlik-formu .yeni-kod { margin-top: 10px; color: #000; text-align: end; }
.yeni-kod button { padding: 0; border: 0; background: none; color: inherit; font: inherit; text-decoration: underline; cursor: pointer; }
</style>
