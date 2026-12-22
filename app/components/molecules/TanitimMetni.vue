<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'
import type { TanitimBolumu } from '~/data/bakim-bolumleri'

const props = defineProps<{
  baslik: string
  metin?: string
  bolumler: TanitimBolumu[]
}>()

const icerikId = useId()
const icerik = ref<HTMLElement | null>(null)
const acik = ref(false)
// Yalnızca başlıklardan oluşan yazılar referans sitedeki gibi kısaltılmadan gösterilir.
const paragrafVar = Boolean(props.metin) || props.bolumler.some(bolum => bolum.paragraflar.length || bolum.maddeler?.length)
// Uzun metin sunucuda da kısaltılmış gelir. Ekrana göre taşma, sayfa açıldıktan sonra ölçülür.
const tasiyor = ref(paragrafVar && props.bolumler.some(bolum => bolum.baslik))
let gozlemci: ResizeObserver | undefined

/** Maddenin iki nokta veya soru işaretine kadar olan kısmı kalın yazılır. */
function maddeBasligi(madde: string) {
  return madde.match(/^[^:?]+[:?]/)?.[0] ?? ''
}

function olc() {
  if (paragrafVar && icerik.value && !acik.value) tasiyor.value = icerik.value.scrollHeight > 113
}

onMounted(() => {
  olc()
  if (typeof ResizeObserver !== 'function' || !icerik.value) return
  gozlemci = new ResizeObserver(olc)
  gozlemci.observe(icerik.value)
})
onBeforeUnmount(() => gozlemci?.disconnect())
</script>

<template>
  <section class="tanitim-metni">
    <h2>{{ baslik }}</h2>
    <template v-if="metin || bolumler.length">
      <div :id="icerikId" ref="icerik" class="tanitim-icerigi" :class="{ 'tanitim-icerigi--kisa': paragrafVar && !acik }">
        <p v-if="metin">{{ metin }}</p>
        <template v-for="(bolum, sira) in bolumler" :key="`${sira}-${bolum.baslik ?? ''}`">
          <h3 v-if="bolum.baslik">{{ bolum.baslik }}</h3>
          <p v-for="paragraf in bolum.paragraflar" :key="paragraf.slice(0, 40)">{{ paragraf }}</p>
          <component :is="bolum.sirali ? 'ol' : 'ul'" v-if="bolum.maddeler">
            <li v-for="madde in bolum.maddeler" :key="madde"><strong>{{ maddeBasligi(madde) }}</strong>{{ madde.slice(maddeBasligi(madde).length) }}</li>
          </component>
        </template>
      </div>
      <button v-if="tasiyor" type="button" :aria-expanded="acik" :aria-controls="icerikId" @click="acik = !acik">
        <span>{{ acik ? 'Daha azı için' : 'Daha fazlası için' }}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" /></svg>
      </button>
    </template>
  </section>
</template>

<style scoped>
.tanitim-metni { color: #000; font: 400 13px/16px Montserrat, Arial, sans-serif; }
h2 { margin: 0 0 20px; color: #014e2e; font: 400 24px/30px Montserrat, Arial, sans-serif; text-align: center; }
h3 { margin: 0 0 16px; font: inherit; font-weight: 700; }
p { margin: 0 0 16px; }
ul, ol { margin: 0 0 16px; padding-left: 20px; }
.tanitim-icerigi > :last-child { margin-block-end: 0; }
.tanitim-icerigi--kisa { max-height: 112px; overflow: hidden; }
button { display: flex; align-items: center; gap: 6px; margin: 16px auto 0; padding: 6px; border: 0; background: transparent; color: #000; font: inherit; text-transform: uppercase; cursor: pointer; }
button span { text-decoration: underline; text-underline-offset: 2px; }
button:hover span { text-decoration: none; }
button svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.3; }
button[aria-expanded="true"] svg { transform: rotate(180deg); }
button:focus-visible { outline: 2px solid #014e2e; outline-offset: 2px; }
</style>
