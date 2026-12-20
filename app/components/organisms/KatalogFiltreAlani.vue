<script setup lang="ts">
import { ref, watch } from 'vue'
import Dugme from '~/components/atoms/Dugme.vue'
import Simge from '~/components/atoms/Simge.vue'
import KatalogListeFiltresi from '~/components/molecules/KatalogListeFiltresi.vue'
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'
import { useEkranEslesmesi } from '~/composables/useEkranEslesmesi'
import type { KatalogFiltreleri } from '~/types/katalog'

defineProps<{ filtreler: KatalogFiltreleri }>()
const emit = defineEmits<{ uygula: [filtreler: KatalogFiltreleri], temizle: [] }>()
const mobil = useEkranEslesmesi('(max-width: 760px)')
const acik = ref(false)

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
  <Dugme v-if="mobil" class="mobil-filtre-dugmesi" aria-haspopup="dialog" @click="acik = true">
    <Simge ad="filtre" /> Filtrele ve sırala
  </Dugme>
  <component v-if="!mobil || acik" :is="mobil ? PanelPenceresi : 'div'"
    v-bind="mobil ? { baslik: 'Filtreler', cekmece: true, kapatmaEtiketi: 'Filtreleri kapat' } : {}"
    @kapat="acik = false">
    <div :class="{ 'katalog-filtre--mobil': mobil }">
      <KatalogListeFiltresi :filtreler="filtreler" @uygula="uygula" @temizle="temizle" />
    </div>
  </component>
</template>

<style scoped>
.mobil-filtre-dugmesi { display: inline-flex; align-items: center; gap: 7px; margin-block: 12px; }
.katalog-filtre--mobil :deep(.katalog-filtresi) { display: grid; align-items: stretch; }
</style>
