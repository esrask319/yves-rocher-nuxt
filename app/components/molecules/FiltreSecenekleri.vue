<script setup lang="ts">
import { computed, ref } from 'vue'
import type { FiltreSecenegi } from '~/types/katalog'

const props = defineProps<{ secenekler: FiltreSecenegi[], secililer: ReadonlySet<string>, sayilar: Record<string, number> }>()
const emit = defineEmits<{ sec: [secilenler: string[]] }>()

const ilkAdet = 5
const tumu = ref(false)
const renkli = computed(() => props.secenekler.some(secenek => secenek.renk))
const gorunenler = computed(() => tumu.value || renkli.value ? props.secenekler
  : props.secenekler.filter(({ kategori }, sira) => sira < ilkAdet || props.secililer.has(kategori)))

function degistir(kategori: string) {
  emit('sec', props.secenekler.map(secenek => secenek.kategori)
    .filter(deger => deger === kategori ? !props.secililer.has(deger) : props.secililer.has(deger)))
}
</script>

<template>
  <div>
    <ul :class="{ renkler: renkli }">
      <li v-for="{ ad, kategori, renk } in gorunenler" :key="kategori">
        <label :title="renkli ? ad : undefined">
          <input type="checkbox" :checked="secililer.has(kategori)" :aria-label="renkli ? ad : undefined"
            :style="renkli ? { background: renk } : undefined" @change="degistir(kategori)">
          <span>{{ (renkli ? '' : ad + ' ') + '(' + (sayilar[kategori] ?? 0) + ')' }}</span>
        </label>
      </li>
    </ul>
    <button v-if="!tumu && gorunenler.length < secenekler.length" type="button" @click="tumu = true">DAHA FAZLASI İÇİN</button>
  </div>
</template>

<style scoped>
ul { display: grid; gap: 14px; margin: 0; padding: 0; list-style: none; }
label { display: flex; align-items: center; gap: 11px; font-size: 14px; cursor: pointer; }
input { flex: none; width: 16px; height: 16px; margin: 0; accent-color: #014e2e; cursor: pointer; }
button { margin-top: 24px; padding: 0; border: 0; background: none; color: #000; font: inherit; font-size: 11px; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.renkler { grid-template-columns: repeat(auto-fill, 60px); gap: 7px; }
.renkler label { flex-direction: column; gap: 4px; color: #666; font-size: 12px; }
.renkler input { width: 60px; height: 60px; border: 1px solid #ddd; border-radius: 50%; appearance: none; }
.renkler input:checked { border: 3px solid #fff; outline: 2px solid #014e2e; outline-offset: -2px; }
input:focus-visible { outline: 2px solid #014e2e; outline-offset: 2px; }
</style>
