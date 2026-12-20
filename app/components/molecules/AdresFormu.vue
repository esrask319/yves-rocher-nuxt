<script setup lang="ts">
import { reactive, ref, useId } from 'vue'
import type { AdresBilgileri } from '~/types/siparis'
import { adresAlanlari, adresBilgileriniAl, adresHatalari, adresiDuzelt, bosAdres } from '~/utils/adres'

const props = defineProps<{ adres?: AdresBilgileri, kaydediliyor: boolean }>()
const emit = defineEmits<{ kaydet: [adres: AdresBilgileri] }>()

const form = reactive(props.adres ? adresBilgileriniAl(props.adres) : bosAdres())
const hatalar = ref<Partial<Record<keyof AdresBilgileri, string>>>({})
const formId = useId()

function gonder() {
  if (props.kaydediliyor) return
  const adres = adresiDuzelt(form)
  hatalar.value = adresHatalari(adres)
  if (!Object.keys(hatalar.value).length) emit('kaydet', adres)
}
</script>

<template>
  <form class="adres-formu" novalidate @submit.prevent="gonder">
    <div v-for="alan in adresAlanlari" :key="alan.ad" class="adres-formu-alani">
      <label :for="formId + '-' + alan.ad">{{ alan.etiket }}</label>
      <textarea v-if="alan.ad === 'acikAdres'" :id="formId + '-' + alan.ad"
        v-model="form.acikAdres" :name="alan.ad" :autocomplete="alan.otomatik" :maxlength="alan.max" rows="3" required
        :aria-invalid="Boolean(hatalar[alan.ad])"
        :aria-describedby="hatalar[alan.ad] ? formId + '-' + alan.ad + '-hata' : undefined" />
      <input v-else :id="formId + '-' + alan.ad" v-model="form[alan.ad]" :name="alan.ad"
        :type="alan.ad === 'telefon' ? 'tel' : 'text'" :autocomplete="alan.otomatik" :maxlength="alan.max" required
        :aria-invalid="Boolean(hatalar[alan.ad])"
        :aria-describedby="hatalar[alan.ad] ? formId + '-' + alan.ad + '-hata' : undefined">
      <p v-if="hatalar[alan.ad]" :id="formId + '-' + alan.ad + '-hata'" role="alert">{{ hatalar[alan.ad] }}</p>
    </div>
    <button type="submit" :disabled="kaydediliyor">{{ kaydediliyor ? 'Kaydediliyor…' : 'Adresi kaydet' }}</button>
  </form>
</template>

<style scoped>
.adres-formu, .adres-formu-alani { display: grid; gap: 6px; }
.adres-formu { gap: 12px; }
input, textarea, button { padding: 7px; font: inherit; }
button { justify-self: start; cursor: pointer; }
[aria-invalid='true'] { border-color: #a52a2a; }
p { margin: 0; color: #a52a2a; }
</style>
