<script setup lang="ts">
import { ref, useId, watch } from 'vue'
import { aramaMetniniAl, aramaMetniSiniri } from '~/utils/katalog-yollari'

const props = defineProps<{ arama: string }>()
const emit = defineEmits<{ ara: [metin: string] }>()

const alanId = useId()
const metin = ref(props.arama)
watch(() => props.arama, (arama) => {
  metin.value = arama
})

function gonder() {
  const arama = aramaMetniniAl(metin.value)
  if (arama) emit('ara', arama)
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
    <input :id="alanId" v-model="metin" type="search" placeholder="Ara" :maxlength="aramaMetniSiniri">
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
  outline: 2px solid #416353;
  outline-offset: 2px;
}
</style>
