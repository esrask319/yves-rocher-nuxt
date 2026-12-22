<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, useTemplateRef } from 'vue'
import Dugme from '~/components/atoms/Dugme.vue'
import Simge from '~/components/atoms/Simge.vue'
import KatalogListeFiltresi from '~/components/molecules/KatalogListeFiltresi.vue'
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'
import UrunFiltreDugmeleri from '~/components/molecules/UrunFiltreDugmeleri.vue'
import { useEkranEslesmesi } from '~/composables/useEkranEslesmesi'
import type { FiltreGrubu, KatalogFiltreleri, KatalogKarti, KatalogYaniti } from '~/types/katalog'
import { seciliKategoriler } from '~/utils/katalog-yollari'

const props = withDefaults(defineProps<{
  filtreler: KatalogFiltreleri
  liste?: KatalogYaniti<KatalogKarti>
  gruplar?: FiltreGrubu[]
  banner?: boolean
}>(), { gruplar: () => [] })
const emit = defineEmits<{ uygula: [filtreler: KatalogFiltreleri], temizle: [] }>()

const kutuGenisligi = 430
const mobil = useEkranEslesmesi('(max-width: 760px)')
const panelId = useId()
const alan = useTemplateRef<HTMLElement>('alan')
/** Açık panel: boş, `tumu` (soldaki çekmece), `fiyat` veya grup kimliği */
const acikPanel = ref('')
const kutuKonumu = ref(0)
/** Sayfada ürünü olmayan seçenekler gösterilmez. Renkler dışındaki seçenekler ada veya ürün sayısına göre sıralanır. */
const gorunenGruplar = computed(() => props.gruplar.flatMap((grup) => {
  const sayilar = props.liste?.secenekSayilari
  const secenekler = sayilar ? grup.secenekler.filter(({ kategori }) => sayilar[kategori]) : [...grup.secenekler]
  if (!secenekler.some(({ renk }) => renk)) secenekler.sort((a, b) =>
    (grup.adeteGore ? (sayilar?.[b.kategori] ?? 0) - (sayilar?.[a.kategori] ?? 0) : 0) || (a.ad < b.ad ? -1 : 1))
  return secenekler.length ? [{ ...grup, secenekler }] : []
}))
const ekDugmeler = computed(() => {
  const secililer = seciliKategoriler(props.filtreler)
  return gorunenGruplar.value.map(({ id, ad, secenekler }) => ({ id, ad, secili: secenekler.some(({ kategori }) => secililer.has(kategori)) }))
})

function panelAc(panel: string, olay: MouseEvent) {
  acikPanel.value = acikPanel.value === panel ? '' : panel
  const dugme = olay.currentTarget as HTMLElement
  if (!alan.value) return
  const sol = dugme.getBoundingClientRect().left - alan.value.getBoundingClientRect().left
  const sigar = sol + kutuGenisligi <= (alan.value.parentElement?.clientWidth ?? 0)
  kutuKonumu.value = sigar ? sol : Math.max(0, sol + dugme.offsetWidth - kutuGenisligi)
}

function disaBasildi(olay: Event) {
  if (acikPanel.value && acikPanel.value !== 'tumu' && !alan.value?.contains(olay.target as Node)) acikPanel.value = ''
}
function tusaBasildi(olay: KeyboardEvent) {
  if (olay.key === 'Escape') acikPanel.value = ''
}
onMounted(() => {
  document.addEventListener('pointerdown', disaBasildi)
  document.addEventListener('keydown', tusaBasildi)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', disaBasildi)
  document.removeEventListener('keydown', tusaBasildi)
})
</script>

<template>
  <div ref="alan" class="katalog-filtre-alani">
    <Dugme v-if="mobil" class="mobil-filtre-dugmesi" aria-haspopup="dialog" @click="acikPanel = 'tumu'">
      <Simge ad="filtre" /> Filtrele ve Sırala
    </Dugme>
    <UrunFiltreDugmeleri v-else :panel-id="panelId" :ek-dugmeler="ekDugmeler" :banner="banner" :acik-filtre="acikPanel"
      :fiyat-secili="Boolean(filtreler.minFiyat || filtreler.maxFiyat)" @sec="panelAc" @grup-sec="panelAc" />
    <PanelPenceresi v-if="acikPanel === 'tumu'" class="filtre-cekmecesi" baslik="Sıralama" cekmece kapatma-etiketi="Filtreleri kapat" @kapat="acikPanel = ''">
      <KatalogListeFiltresi :id="panelId" bolum="tumu" :filtreler="filtreler" :gruplar="gorunenGruplar" :liste="liste"
        @uygula="emit('uygula', $event)" @temizle="emit('temizle')" @kapat="acikPanel = ''" />
    </PanelPenceresi>
    <KatalogListeFiltresi v-else-if="acikPanel" :id="panelId" class="filtre-kutusu" :style="{ left: kutuKonumu + 'px', width: kutuGenisligi + 'px' }"
      :bolum="acikPanel" :filtreler="filtreler" :gruplar="gorunenGruplar" :liste="liste" @uygula="emit('uygula', $event)" @kapat="acikPanel = ''" />
  </div>
</template>

<style scoped>
.katalog-filtre-alani { position: relative; }
.filtre-kutusu { position: absolute; z-index: 9; top: calc(100% + 16px); background: #fff; box-shadow: 0 3px 10px rgb(0 0 0 / 12%); }
.mobil-filtre-dugmesi { display: inline-flex; align-items: center; gap: 7px; margin-block: 12px; border-radius: 999px; }
.filtre-cekmecesi { --pencere-genisligi: 432px; inset: 0 auto 0 0; border: 0; color: #000; font-family: Montserrat, Arial, sans-serif; }
.filtre-cekmecesi :deep(.pencere-govdesi) { padding: 0; }
.filtre-cekmecesi :deep(.pencere-basligi) { margin: 0; padding: 8px 16px; border-bottom: 1px solid #ddd; }
.filtre-cekmecesi :deep(.pencere-basligi h2) { font-size: 20px; font-weight: 400; }
.filtre-cekmecesi :deep(.pencere-basligi button) { border: 0; background: none; color: #014e2e; }
</style>
