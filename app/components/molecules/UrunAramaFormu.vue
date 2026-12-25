<script setup lang="ts">
import { useId, useTemplateRef } from 'vue'
import Simge from '~/components/atoms/Simge.vue'
import { aramaMetniniAl, aramaMetniSiniri } from '~/utils/katalog-yollari'

defineProps<{ panelAcik: boolean, panelId: string }>()
const emit = defineEmits<{ ac: [], ara: [metin: string] }>()
const metin = defineModel<string>({ required: true })

const alanId = useId()
const alan = useTemplateRef<HTMLInputElement>('alan')

function gonder() {
  const arama = aramaMetniniAl(metin.value)
  if (!arama) return
  alan.value?.blur()
  emit('ara', arama)
}

function temizle() {
  metin.value = ''
  alan.value?.focus()
}
</script>

<template>
  <form class="urun-arama" role="search" @submit.prevent="gonder">
    <button type="submit" aria-label="Ara">
      <svg class="arama-simgesi" viewBox="0 0 28 28" aria-hidden="true"><circle cx="11.500" cy="11.500" r="10" /><path d="m18.700 18.700 8 8" /></svg>
    </button>
    <label :for="alanId" class="sr-only">Ürün ara</label>
    <input :id="alanId" ref="alan" v-model="metin" type="text" inputmode="search" enterkeyhint="search" placeholder="Ara" autocomplete="off"
      role="combobox" aria-haspopup="dialog" :maxlength="aramaMetniSiniri" :aria-expanded="panelAcik" :aria-controls="panelId" @focus="emit('ac')" @click="emit('ac')" @input="emit('ac')">
    <button v-if="metin" type="button" aria-label="Arama metnini temizle" @click="temizle"><Simge ad="kapat" /></button>
  </form>
</template>

<style scoped>
button {
  display: grid;
  flex: none;
  place-items: center;
  padding: 4px;
  border: 0;
  background: transparent;
  cursor: pointer;
}
.urun-arama .arama-simgesi { width: 25px; height: 25px; stroke: #014e2e; stroke-width: 1.1; }
.urun-arama:focus-within {
  outline: 1px solid #000;
}
</style>
