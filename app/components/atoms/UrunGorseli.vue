<script setup lang="ts">
import { onMounted, ref, useTemplateRef, watch } from 'vue'

const props = defineProps<{ src?: string, yedekSrc?: string, alt: string }>()
const tabanYolu = useRuntimeConfig().app.baseURL
const kaynak = ref(gorselYolu(props.src || props.yedekSrc))
const yuklenemedi = ref(false)
const gorsel = useTemplateRef<HTMLImageElement>('gorsel')

watch(() => [props.src, props.yedekSrc], () => {
  kaynak.value = gorselYolu(props.src || props.yedekSrc)
  yuklenemedi.value = false
})

function gorselYolu(yol?: string) {
  return yol?.startsWith('/images/') ? tabanYolu + yol.slice(1) : yol
}

function gorselYuklenemedi() {
  const yedek = gorselYolu(props.yedekSrc)
  if (yedek && kaynak.value !== yedek) {
    kaynak.value = yedek
    return
  }
  yuklenemedi.value = true
}

onMounted(() => {
  const eleman = gorsel.value
  if (eleman?.complete && eleman.naturalWidth === 0 && eleman.getAttribute('src') === kaynak.value) {
    gorselYuklenemedi()
  }
})
</script>

<template>
  <img v-if="kaynak && !yuklenemedi" ref="gorsel" :src="kaynak" :alt="alt" loading="lazy" decoding="async"
    @error="gorselYuklenemedi">
  <span v-else class="urun-gorsel-yedegi">{{ yuklenemedi ? 'Görsel yüklenemedi' : 'Görsel eklenmedi' }}</span>
</template>
