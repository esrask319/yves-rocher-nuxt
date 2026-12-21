<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import Dugme from '~/components/atoms/Dugme.vue'
import Simge from '~/components/atoms/Simge.vue'
import KatalogListeFiltresi from '~/components/molecules/KatalogListeFiltresi.vue'
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'
import { useEkranEslesmesi } from '~/composables/useEkranEslesmesi'
import UrunFiltreDugmeleri from '~/components/molecules/UrunFiltreDugmeleri.vue'
import type { KatalogFiltreleri } from '~/types/katalog'

const props = defineProps<{ filtreler: KatalogFiltreleri, panelde?: boolean, gruplar?: { id: string, ad: string, secenekler: { ad: string, kategori: string }[] }[] }>()
const emit = defineEmits<{ uygula: [filtreler: KatalogFiltreleri], temizle: [] }>()
const mobil = useEkranEslesmesi('(max-width: 760px)')
const acik = ref(false)
const panelId = useId()
const seciliPanel = ref('')
const seciliGrup = computed(() => props.gruplar?.find(grup => grup.id === seciliPanel.value))
const ekDugmeler = computed(() => props.gruplar?.map(grup => ({
  id: grup.id, ad: grup.ad, secili: grup.secenekler.some(secenek => secenek.kategori === props.filtreler.kategori),
})))
function panelAc(panel: string) {
  seciliPanel.value = panel
  acik.value = true
}
const cekmece = computed(() => mobil.value || props.panelde)

watch(mobil, () => { acik.value = false })

function uygula(filtreler: KatalogFiltreleri) {
  acik.value = false
  emit('uygula', filtreler)
}

function temizle() {
  acik.value = false
  emit('temizle')
}
</script>

<template>
  <UrunFiltreDugmeleri v-if="gruplar && !mobil" :panel-id="panelId" :ek-dugmeler="ekDugmeler"
    :acik-filtre="acik ? seciliPanel : ''" :fiyat-secili="Boolean(filtreler.minFiyat || filtreler.maxFiyat)"
    @sec="panelAc" @grup-sec="panelAc" />
  <Dugme v-else-if="cekmece" class="mobil-filtre-dugmesi" aria-haspopup="dialog" @click="panelAc('tumu')">
    <Simge ad="filtre" /> Filtrele ve sırala
  </Dugme>
  <component v-if="!cekmece || acik" :is="cekmece ? PanelPenceresi : 'div'"
    v-bind="cekmece ? { baslik: seciliGrup?.ad ?? (seciliPanel === 'fiyat' ? 'Fiyat' : 'Filtrele ve Sirala'), cekmece: true, kapatmaEtiketi: 'Filtreleri kapat' } : {}"
    @kapat="acik = false">
    <div :id="panelId" :class="{ 'katalog-filtre--mobil': cekmece }">
      <div v-if="seciliGrup" class="katalog-filtre-secenekleri">
        <Dugme v-for="secenek in seciliGrup.secenekler" :key="secenek.kategori"
          :aria-pressed="filtreler.kategori === secenek.kategori"
          @click="uygula({ ...filtreler, kategori: filtreler.kategori === secenek.kategori ? undefined : secenek.kategori })">{{ secenek.ad }}</Dugme>
      </div>
      <template v-else>
        <div v-if="mobil && gruplar" class="katalog-filtre-secenekleri">
          <Dugme v-for="grup in gruplar" :key="grup.id" @click="panelAc(grup.id)">{{ grup.ad }}</Dugme>
        </div>
        <KatalogListeFiltresi :filtreler="filtreler" @uygula="uygula" @temizle="temizle" />
      </template>
    </div>
  </component>
</template>

<style scoped>
.katalog-filtre-secenekleri { display: grid; gap: 8px; margin-block: 16px; }
.katalog-filtre-secenekleri [aria-pressed="true"] { background: #dfede0; }
.mobil-filtre-dugmesi { display: inline-flex; align-items: center; gap: 7px; margin-block: 12px; border-radius: 999px; }
.katalog-filtre--mobil :deep(.katalog-filtresi) { display: grid; align-items: stretch; }
</style>
