<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import UrunAramaFormu from '~/components/molecules/UrunAramaFormu.vue'
import AramaPaneli from '~/components/organisms/AramaPaneli.vue'
import { aramaMetniniAl } from '~/utils/katalog-yollari'

const route = useRoute()
const panelId = useId()
const acik = ref(false)
const sayfaAramasi = computed(() => route.path === '/arama' ? aramaMetniniAl(route.query.q) : '')
const metin = ref(sayfaAramasi.value)
/** Panelde aranan metin, yazma durunca güncellenir. */
const arama = ref(metin.value)
let zamanlayici: number | undefined

watch(metin, (yeni) => {
  if (!import.meta.client) return
  window.clearTimeout(zamanlayici)
  zamanlayici = window.setTimeout(() => { arama.value = aramaMetniniAl(yeni) }, 250)
})
watch(() => route.fullPath, () => {
  acik.value = false
  metin.value = sayfaAramasi.value
})

function ara(aranan: string) {
  acik.value = false
  return navigateTo({ path: '/arama', query: { q: aranan } })
}

function tusaBasildi(olay: KeyboardEvent) {
  if (olay.key === 'Escape') acik.value = false
}
onMounted(() => window.addEventListener('keydown', tusaBasildi))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', tusaBasildi)
  window.clearTimeout(zamanlayici)
})
</script>

<template>
  <UrunAramaFormu v-model="metin" :panel-acik="acik" :panel-id="panelId" @ac="acik = true" @ara="ara" />
  <AramaPaneli v-if="acik" :id="panelId" :arama="arama" @kapat="acik = false" />
</template>
