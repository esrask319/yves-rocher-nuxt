<script setup lang="ts">
import { ref, watch } from 'vue'
import type { KatalogFiltreleri } from '~/types/katalog'
import { aramaMetniSiniri, katalogFiltreleriniAl } from '~/utils/katalog-yollari'

const props = defineProps<{ filtreler: KatalogFiltreleri }>()
const emit = defineEmits<{ uygula: [filtreler: KatalogFiltreleri], temizle: [] }>()
const hata = ref('')

watch(() => props.filtreler, () => { hata.value = '' })

function uygula(event: SubmitEvent) {
  const form = new FormData(event.currentTarget as HTMLFormElement)
  const filtreler = katalogFiltreleriniAl(Object.fromEntries(form))
  if (filtreler.minFiyat && filtreler.maxFiyat && Number(filtreler.minFiyat) > Number(filtreler.maxFiyat)) {
    hata.value = 'En düşük fiyat, en yüksek fiyatı aşamaz.'
    return
  }
  hata.value = ''
  emit('uygula', filtreler)
}

function temizle() {
  hata.value = ''
  emit('temizle')
}
</script>

<template>
  <form :key="JSON.stringify(filtreler)" class="katalog-filtresi" aria-label="Ürün filtreleri"
    @submit.prevent="uygula" @reset="temizle">
    <input v-if="filtreler.kategori" type="hidden" name="kategori" :value="filtreler.kategori">
    <label>
      Ürün ara
      <input name="ara" type="search" :maxlength="aramaMetniSiniri" :value="filtreler.ara">
    </label>
    <label>
      En düşük fiyat (TL)
      <input name="minFiyat" type="number" min="0" step="0.01" :value="filtreler.minFiyat">
    </label>
    <label>
      En yüksek fiyat (TL)
      <input name="maxFiyat" type="number" min="0" step="0.01" :value="filtreler.maxFiyat">
    </label>
    <label>
      Sırala
      <select name="siralama">
        <option value="" :selected="!filtreler.siralama">Varsayılan</option>
        <option value="artan" :selected="filtreler.siralama === 'artan'">Fiyat artan</option>
        <option value="azalan" :selected="filtreler.siralama === 'azalan'">Fiyat azalan</option>
      </select>
    </label>
    <div class="katalog-filtre-dugmeleri">
      <button type="submit">Uygula</button>
      <button type="reset">Temizle</button>
    </div>
    <p v-if="hata" class="katalog-filtre-hatasi" role="alert">{{ hata }}</p>
  </form>
</template>

<style scoped>
.katalog-filtresi { display: flex; flex-wrap: wrap; align-items: end; gap: 12px; margin-block: 22px; }
label { display: grid; gap: 4px; flex: 1 1 155px; min-width: 0; }
input, select, button { box-sizing: border-box; min-width: 0; padding: 7px 9px; font: inherit; color: inherit; }
input, select { width: 100%; }
.katalog-filtre-dugmeleri { display: flex; flex-wrap: wrap; gap: 6px; }
button { cursor: pointer; }
.katalog-filtre-hatasi { width: 100%; margin: 0; color: #8a2626; }
</style>
