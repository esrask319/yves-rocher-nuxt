<script setup lang="ts">
import UrunGorseli from '~/components/atoms/UrunGorseli.vue'
import { computed, ref, watch } from 'vue'
import type { UrunGorseli as GaleriGorseli } from '~/types/katalog'

const props = defineProps<{ gorseller: GaleriGorseli[] }>()
const secili = ref(0)
const gorsel = computed(() => props.gorseller[secili.value])

watch(() => props.gorseller, () => { secili.value = 0 })
</script>

<template>
  <section aria-label="Ürün görselleri">
    <div class="gorsel-alani">
      <UrunGorseli :src="gorsel?.src" :alt="gorsel?.alt ?? 'Ürün'" width="480" height="480" loading="eager" fetchpriority="high" />
    </div>
    <div v-if="gorseller.length > 1" class="kucuk-gorseller">
      <button v-for="(oge, indeks) in gorseller" :key="oge.src" type="button" :aria-label="oge.alt"
        :aria-pressed="secili === indeks" @click="secili = indeks">
        <img :src="oge.src" alt="" width="64" height="64" loading="lazy">
      </button>
    </div>
  </section>
</template>

<style scoped>
.gorsel-alani {
  display: grid;
  aspect-ratio: 1;
  align-items: center;
  justify-items: center;
  border: 1px solid #dce5e0;
  border-radius: 8px;
  background: #fff;
}
.gorsel-alani img { width: 100%; height: 100%; object-fit: contain; }
.gorsel-alani .urun-gorsel-yedegi { padding: 16px; text-align: center; }
.kucuk-gorseller { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.kucuk-gorseller button { border: 1px solid #b8cbc1; border-radius: 5px; padding: 4px; background: #fff; cursor: pointer; }
.kucuk-gorseller button[aria-pressed='true'] { border-color: #014e2e; box-shadow: 0 0 0 1px #014e2e; }
.kucuk-gorseller img { display: block; object-fit: contain; }
</style>
