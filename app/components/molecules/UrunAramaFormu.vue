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
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10.8" cy="10.8" r="6.3" />
        <path d="m15.5 15.5 4.2 4.2" />
      </svg>
    </button>
    <label :for="alanId" class="sr-only">Ürün ara</label>
    <input :id="alanId" ref="alan" v-model="metin" type="text" inputmode="search" enterkeyhint="search" placeholder="Ara" autocomplete="off"
      :maxlength="aramaMetniSiniri" :aria-expanded="panelAcik" :aria-controls="panelId" @focus="emit('ac')" @click="emit('ac')" @input="emit('ac')">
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
.urun-arama:focus-within {
  outline: 1px solid #000;
}
</style>
