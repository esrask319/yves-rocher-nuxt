<script setup lang="ts">
import MetinKutusu from '~/components/atoms/MetinKutusu.vue'
import SecimKutusu from '~/components/atoms/SecimKutusu.vue'
import { ref, watch } from 'vue'
import type { DegerlendirmeFormu } from '~/types/hesap-verileri'

const props = defineProps<{ mevcut?: DegerlendirmeFormu, kaydediliyor: boolean }>()
const emit = defineEmits<{ kaydet: [bilgiler: DegerlendirmeFormu] }>()
const puan = ref<number | ''>(props.mevcut?.puan ?? '')
const metin = ref(props.mevcut?.metin ?? '')

watch([() => props.mevcut?.puan, () => props.mevcut?.metin], ([yeniPuan, yeniMetin]) => {
  puan.value = yeniPuan ?? ''
  metin.value = yeniMetin ?? ''
})

function gonder() {
  if (typeof puan.value === 'number') emit('kaydet', { puan: puan.value, metin: metin.value })
}
</script>

<template>
  <form class="degerlendirme-formu" aria-label="Ürün değerlendirmem" @submit.prevent="gonder">
    <label>
      Puan
      <SecimKutusu v-model="puan" name="puan" required :disabled="kaydediliyor">
        <option value="" disabled>Puan seç</option>
        <option v-for="yildiz in 5" :key="yildiz" :value="yildiz">{{ yildiz }} / 5</option>
      </SecimKutusu>
    </label>
    <label>
      Yorum
      <MetinKutusu v-model="metin" name="metin" rows="3" maxlength="500" required :disabled="kaydediliyor" />
    </label>
    <button type="submit" :disabled="kaydediliyor">{{ mevcut ? 'Yorumu güncelle' : 'Yorumu kaydet' }}</button>
  </form>
</template>

<style scoped>
.degerlendirme-formu, label { display: grid; gap: 6px; }
.degerlendirme-formu { max-width: 520px; gap: 12px; }
select, textarea, button { padding: 7px 9px; font: inherit; }
button { justify-self: start; cursor: pointer; }
</style>
