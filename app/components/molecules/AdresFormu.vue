<script setup lang="ts">
import { reactive, ref, useId } from 'vue'
import AlanEtiketi from '~/components/atoms/AlanEtiketi.vue'
import FormMesaji from '~/components/atoms/FormMesaji.vue'
import MetinGirdisi from '~/components/atoms/MetinGirdisi.vue'
import type { AdresBilgileri, AdresFormAlani, AdresFormHatalari } from '~/types/siparis'
import { adresFormAlanlari, adresFormHatasi, adresFormuOlustur, formdanAdres } from '~/utils/adres'

const props = defineProps<{ adres?: AdresBilgileri, kaydediliyor: boolean }>()
const emit = defineEmits<{ kaydet: [adres: AdresBilgileri] }>()

const form = reactive(adresFormuOlustur(props.adres))
/** Denetlenen alanlar: boş metin alanın geçerli olduğunu gösterir. */
const sonuclar = ref<AdresFormHatalari>({})
const formId = useId()

function denetle(alan: AdresFormAlani) {
  sonuclar.value = { ...sonuclar.value, [alan]: adresFormHatasi(form, alan) }
}

function gonder(olay: Event) {
  if (props.kaydediliyor) return
  adresFormAlanlari.forEach(({ ad }) => denetle(ad))
  const hatali = adresFormAlanlari.find(({ ad }) => sonuclar.value[ad])
  if (!hatali) return emit('kaydet', formdanAdres(form))
  const girdi = (olay.currentTarget as HTMLFormElement).elements.namedItem(hatali.ad)
  if (girdi instanceof HTMLElement) girdi.focus()
}
</script>

<template>
  <form class="adres-formu" novalidate @submit.prevent="gonder">
    <div v-for="alan in adresFormAlanlari" :key="alan.ad" class="adres-alani"
      :class="{ gecerli: sonuclar[alan.ad] === '', hatali: sonuclar[alan.ad], ayir: 'ayir' in alan }">
      <div class="adres-girdisi">
        <MetinGirdisi :id="formId + '-' + alan.ad" v-model="form[alan.ad]" :name="alan.ad"
          :type="alan.ad === 'telefon' ? 'tel' : 'text'" :inputmode="'sayisal' in alan ? 'numeric' : undefined"
          :placeholder="'ornek' in alan ? alan.ornek : alan.etiket" :autocomplete="alan.otomatik" :maxlength="alan.max" required
          :aria-invalid="Boolean(sonuclar[alan.ad])"
          :aria-describedby="sonuclar[alan.ad] ? formId + '-' + alan.ad + '-hata' : undefined"
          @blur="form[alan.ad] && denetle(alan.ad)" />
        <AlanEtiketi :alan="formId + '-' + alan.ad">{{ alan.etiket }}*</AlanEtiketi>
        <svg v-if="sonuclar[alan.ad] !== undefined" viewBox="0 0 24 24" aria-hidden="true">
          <path :d="sonuclar[alan.ad] ? 'm6 6 12 12M18 6 6 18' : 'm3 13 6 6L21 6'" />
        </svg>
      </div>
      <FormMesaji :id="formId + '-' + alan.ad + '-hata'" class="adres-hatasi" :metin="sonuclar[alan.ad] ?? ''" hata />
      <p v-if="'aciklama' in alan" class="adres-aciklamasi">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" /><path d="M12 11v6M12 7v.5" /></svg>{{ alan.aciklama }}
      </p>
    </div>
    <p class="zorunlu-notu">* işaretli alanların doldurulması zorunludur</p>
    <button type="submit" :disabled="kaydediliyor">{{ kaydediliyor ? 'KAYDEDİLİYOR…' : adres ? 'KAYDET' : 'OLUŞTUR' }}</button>
  </form>
</template>

<style scoped>
.adres-formu { display: grid; gap: 20px; }
.adres-girdisi { position: relative; display: flex; align-items: center; gap: 4px; }
input { flex: 1; min-width: 0; height: 45px; padding: 0 12px; border: 1px solid #a9a9a9; border-radius: 4px; background: #fff; color: #000; font: inherit; font-size: 14px; }
input:focus-visible { border-color: #014e2e; outline: 1px solid #014e2e; }
label { position: absolute; top: -8px; left: 12px; padding: 0 12px; background: #fff; color: #014e2e; font-size: 13px; line-height: 16px; }
input:placeholder-shown:not(:focus) + label { opacity: 0; }
.adres-girdisi > svg { flex: none; width: 20px; height: 20px; fill: none; stroke: #014e2e; stroke-width: 2; }
.gecerli input { border-color: #014e2e; }
.hatali input { border-color: #b5124b; }
.hatali label, .hatali input::placeholder { color: #b5124b; }
.hatali input:placeholder-shown:not(:focus) + label { opacity: 1; }
.hatali .adres-girdisi > svg { stroke: #b5124b; }
.ayir::after { display: block; width: 75%; height: 1px; margin: 26px auto 6px; background: #777; content: ''; }
p { margin: 0; }
p.adres-hatasi { margin-top: 8px; color: #b5124b; font-size: 13px; }
.adres-aciklamasi { display: flex; align-items: center; gap: 8px; margin-top: 5px; font-size: 11px; }
.adres-aciklamasi svg { flex: none; width: 18px; height: 18px; fill: none; stroke: currentcolor; stroke-width: 1.8; }
.zorunlu-notu { margin-left: 5px; font-size: 13px; }
button { justify-self: center; width: min(100%, 340px); min-height: 50px; margin-top: 14px; border: 0; border-radius: 4px; background: #014e2e; color: #fff; font: inherit; font-size: 16px; font-weight: 700; cursor: pointer; }
button:disabled { opacity: .5; cursor: default; }
</style>
