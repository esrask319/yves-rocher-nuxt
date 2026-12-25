<script setup lang="ts">
import { computed } from 'vue'
import AcilirBolum from '~/components/molecules/AcilirBolum.vue'
import type { SiparisKalemi } from '~/types/siparis'
import { indirimsizToplamKurus, kurusuGoster, ucretsizKargoSiniriKurus } from '~/utils/siparis'

const props = defineProps<{
  kalemler: SiparisKalemi[]
  araToplamKurus: number
  kargoKurus: number
  toplamGoster?: boolean
  /** Ücretsiz kargoya kalan tutarı ve çubuğu gösterir. */
  kargoIlerlemesi?: boolean
}>()
const adet = computed(() => props.kalemler.reduce((toplam, kalem) => toplam + kalem.adet, 0))
const indirimsiz = computed(() => indirimsizToplamKurus(props.kalemler))
</script>

<template>
  <section class="siparis-ozeti" aria-label="Sipariş özeti">
    <AcilirBolum baslik="Sipariş Özeti">
      <dl>
        <div class="ara-toplam"><dt>Ara Toplam <small>({{ adet }} Ürün)</small></dt><dd>{{ kurusuGoster(indirimsiz) }}</dd></div>
        <div v-if="indirimsiz > araToplamKurus"><dt>Genel Kampanya İndirimi</dt><dd>-{{ kurusuGoster(indirimsiz - araToplamKurus) }}</dd></div>
        <div class="kargo">
          <dt>Kargo Ücreti</dt><dd>{{ kurusuGoster(kargoKurus) }}</dd>
          <dd v-if="kargoIlerlemesi && kargoKurus" class="kargo-ilerlemesi">
            ÜCRETSİZ KARGO’ya {{ kurusuGoster(ucretsizKargoSiniriKurus - araToplamKurus) }} kaldı
            <progress :value="araToplamKurus" :max="ucretsizKargoSiniriKurus" aria-label="Ücretsiz kargoya ilerleme" />
          </dd>
        </div>
        <div v-if="toplamGoster" class="ara-toplam"><dt>Toplam</dt><dd>{{ kurusuGoster(araToplamKurus + kargoKurus) }}</dd></div>
      </dl>
    </AcilirBolum>
    <slot />
  </section>
</template>

<style scoped>
.siparis-ozeti { --bolum-baslik-agirligi: 600; padding: 16px; background: #fff; box-shadow: 0 3px 16px rgb(0 0 0 / 14%); color: #000; font-family: Montserrat, Arial, sans-serif; font-size: 14px; }
.siparis-ozeti :deep(h2) { margin-bottom: 8px; }
dl { display: grid; gap: 8px; margin: 0; }
dl div { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 0 8px; font-size: 13px; font-weight: 600; }
dl .ara-toplam { font-size: 15px; font-weight: 700; }
dl .ara-toplam small { font-size: 11px; }
dl .kargo { flex-wrap: wrap; row-gap: 6px; min-height: 38px; padding-block: 8px; border-radius: 4px; background: #f8f8f8; }
dl .kargo dd { font-size: 12px; }
dl .kargo .kargo-ilerlemesi { flex-basis: 100%; padding-bottom: 4px; font-size: 11.5px; font-weight: 400; }
progress { display: block; width: 100%; height: 4px; margin-top: 8px; border: 0; border-radius: 2px; background: #bbb; appearance: none; }
progress::-webkit-progress-bar { border-radius: 2px; background: #bbb; }
progress::-webkit-progress-value { border-radius: 2px; background: #014e2e; }
progress::-moz-progress-bar { background: #014e2e; }
dd { margin: 0; font-variant-numeric: tabular-nums; white-space: nowrap; }
</style>
