<script setup lang="ts">
import { computed } from 'vue'
import Dugme from '~/components/atoms/Dugme.vue'
import Fiyat from '~/components/atoms/Fiyat.vue'
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'
import UrunGorselGalerisi from '~/components/molecules/UrunGorselGalerisi.vue'
import type { HizliUrun } from '~/types/urun'

const props = defineProps<{
  urun: HizliUrun
  detayYolu?: string
  eklenebilir: boolean
  ekleniyor: boolean
}>()
const emit = defineEmits<{ kapat: [], 'sepete-ekle': [] }>()
const gorseller = computed(() => {
  if (props.urun.galeri?.length) return props.urun.galeri
  const yollar = props.urun.gorseller?.length ? props.urun.gorseller : props.urun.gorsel ? [props.urun.gorsel] : []
  return yollar.map((src, index) => ({ src, alt: props.urun.ad + ' · ' + (index + 1) }))
})
</script>

<template>
  <PanelPenceresi baslik="Ürün önizlemesi" class="hizli-urun-penceresi"
    kapatma-etiketi="Ürün önizlemesini kapat" @kapat="emit('kapat')">
    <div class="hizli-urun-icerigi">
      <UrunGorselGalerisi :gorseller="gorseller" />
      <section>
        <h3>{{ urun.ad }}</h3>
        <p v-if="urun.seri">{{ urun.seri }}</p>
        <p v-if="urun.miktar || urun.hacim">{{ urun.miktar || urun.hacim }}</p>
        <p v-if="urun.ciltTipi || urun.cilt">{{ urun.ciltTipi || urun.cilt }}</p>
        <p v-if="urun.fiyat !== null"><strong><Fiyat :tutar="urun.fiyat" /></strong></p>
        <p v-if="urun.aciklama">{{ urun.aciklama }}</p>
        <details v-if="urun.icerik || urun.kullanim">
          <summary>İçerik ve kullanım</summary>
          <p v-if="urun.icerik">{{ urun.icerik }}</p>
          <p v-if="urun.kullanim">{{ urun.kullanim }}</p>
        </details>
        <div class="hizli-urun-islemleri">
          <Dugme gorunum="birincil" :disabled="!eklenebilir || ekleniyor" @click="emit('sepete-ekle')">
            {{ ekleniyor ? 'Ekleniyor…' : 'Sepete ekle' }}
          </Dugme>
          <NuxtLink v-if="detayYolu" :to="detayYolu" @click="emit('kapat')">Ürün detayına git</NuxtLink>
        </div>
      </section>
    </div>
  </PanelPenceresi>
</template>

<style scoped>
.hizli-urun-penceresi { --pencere-genisligi: 740px; }
.hizli-urun-icerigi { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; }
.hizli-urun-icerigi h3 { overflow-wrap: anywhere; margin: 0; }
.hizli-urun-islemleri { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; margin-top: 18px; }
.hizli-urun-islemleri a { color: #244d37; }
@media (max-width: 600px) { .hizli-urun-icerigi { grid-template-columns: 1fr; } }
</style>
