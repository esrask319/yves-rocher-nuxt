<script setup lang="ts">
import { computed } from 'vue'
import UrunGorseli from '~/components/atoms/UrunGorseli.vue'
import UrunKartiAltBilgisi from '~/components/molecules/UrunKartiAltBilgisi.vue'
import type { UrunDetayYaniti } from '~/types/katalog'
import type { UrunKartiVerisi } from '~/types/urun'
import { urunDetayYolu } from '~/utils/katalog-yollari'

const props = defineProps<{ urunIdleri: string[] }>()
const emit = defineEmits<{ 'sepete-ekle': [urun: UrunKartiVerisi] }>()

/** Öneriler sepetteki ilk üç ürünün benzerlerinden oluşur. */
const kaynaklar = computed(() => props.urunIdleri.slice(0, 3))
const { data } = await useAsyncData('sepet-onerileri', async () => {
  const yanitlar = await Promise.allSettled(kaynaklar.value.map(id =>
    $fetch<UrunDetayYaniti>('/api/urunler/' + encodeURIComponent(id))))
  return yanitlar.flatMap(yanit => yanit.status === 'fulfilled' ? yanit.value.benzerUrunler : [])
}, { watch: [() => kaynaklar.value.join()], lazy: true, server: false })

const oneriler = computed(() => {
  const tekil = new Map((data.value ?? []).map(urun => [String(urun.id), urun]))
  props.urunIdleri.forEach(id => tekil.delete(id))
  return [...tekil.values()].slice(0, 10)
})
</script>

<template>
  <section v-if="oneriler.length" class="sepet-onerileri" aria-labelledby="sepet-oneri-basligi">
    <h2 id="sepet-oneri-basligi">Bunları da Beğenebilirsin</h2>
    <ul tabindex="0" aria-label="Önerilen ürünler">
      <li v-for="urun in oneriler" :key="urun.id">
        <UrunGorseli :src="urun.gorsel" :yedek-src="urun.yedekGorsel" alt="" />
        <div>
          <h3><NuxtLink :to="urunDetayYolu(urun.id)">{{ urun.kartAdi || urun.ad }}</NuxtLink></h3>
          <UrunKartiAltBilgisi :urun="urun" miktari-gizle :puan-goster="false" @sepete-ekle="emit('sepete-ekle', urun)" />
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.sepet-onerileri { padding: 44px 54px 56px; border-bottom: 4px solid #014e2e; }
h2 { margin: 0 0 16px; color: #014e2e; font-size: 24px; }
ul { display: grid; gap: 18px; max-height: 760px; margin: 0; padding: 0 14px 0 0; overflow-y: auto; list-style: none; }
li { --urun-sepet-boyutu: 48px; --urun-fiyat-boyutu: 20px; display: grid; grid-template-columns: 86px minmax(0, 1fr); align-items: center; gap: 18px; }
li > :deep(img), li > :deep(.urun-gorsel-yedegi) { width: 86px; height: 86px; object-fit: contain; font-size: 11px; }
h3 { margin: 0; font-size: 16px; font-weight: 600; line-height: 1.25; }
h3 a { color: inherit; text-decoration: none; }
li :deep(.urun-alt) { padding-top: 14px; }
li :deep(.urun-sepet-dugmesi) { align-self: center; }
li :deep(.urun-fiyat-notu) { text-transform: uppercase; }
li :deep(.urun-indirim-satiri del) { color: #777; }
@media (max-width: 600px) { .sepet-onerileri { padding-inline: 0; } }
</style>
