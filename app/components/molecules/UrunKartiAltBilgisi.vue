<script setup lang="ts">
import { computed } from 'vue'
import YildizPuani from '~/components/atoms/YildizPuani.vue'
import type { UrunKartiVerisi } from '~/types/urun'
import { sepetBirimFiyati, sepetStokSiniri } from '~/utils/sepet'

const props = defineProps<{
  urun: UrunKartiVerisi
  miktariGizle?: boolean
  sepetDevreDisi?: boolean
  puanGoster?: boolean
  bakim?: boolean
}>()

const emit = defineEmits<{ 'sepete-ekle': [] }>()

const fiyatBicimi = new Intl.NumberFormat('en-US', {
  useGrouping: false,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
const puanBicimi = computed(() => new Intl.NumberFormat(props.bakim ? 'en-US' : 'tr-TR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
}))

const puan = computed(() => {
  const deger = props.urun.puan
  return deger != null && deger > 0 && deger <= 5 ? deger : null
})

const fiyatlar = computed(() => {
  const { urun } = props
  if (urun.fiyat == null) return { tekli: null, adetli: null }

  const sepetUrunu = { ...urun, fiyat: urun.fiyat }
  const tekli = sepetBirimFiyati({ urun: sepetUrunu, adet: 1 })
  const esik = urun.kampanya?.enAzAdet ??
    (urun.kampanyaliFiyat != null ? urun.kampanyaAdedi : undefined) ??
    (urun.koleksiyonKampanyasi?.birimFiyat != null ? 2 : 1)
  if (esik <= 1) return { tekli, adetli: null }

  const birimFiyat = sepetBirimFiyati({ urun: sepetUrunu, adet: esik })
  return { tekli, adetli: birimFiyat < tekli ? { adet: esik, birimFiyat } : null }
})

const dogrudanIndirim = computed(() => {
  const karsilastirma = props.urun.fiyatKarsilastirmasi
  const fiyat = fiyatlar.value.tekli
  if (!karsilastirma || fiyat === null || !Number.isFinite(karsilastirma.oncekiFiyat) || karsilastirma.oncekiFiyat <= fiyat) return null

  return {
    ...karsilastirma,
    oran: Math.round((1 - fiyat / karsilastirma.oncekiFiyat) * 100),
  }
})

const adetIndirimOrani = computed(() => {
  const { tekli, adetli } = fiyatlar.value
  return tekli && adetli ? Math.round((1 - adetli.birimFiyat / tekli) * 100) : 0
})

const setFiyati = computed(() => props.urun.fiyatEtiketi === 'Sete \u00d6zel Fiyat' || props.urun.koleksiyonKampanyasi?.metin === 'Sete \u00d6zel Fiyat')

const sepetEngeli = computed(() => {
  if (fiyatlar.value.tekli == null) return 'Satışta değil'
  if (sepetStokSiniri(props.urun) === 0) return 'Tükendi'
  return props.sepetDevreDisi ? 'Stok sınırı' : ''
})
</script>

<template>
  <div class="urun-alt" :class="{ 'urun-alt--bakim': bakim, 'urun-alt--set': setFiyati, 'urun-alt--kampanyasiz': !dogrudanIndirim && !setFiyati && !urun.kampanya && !urun.kampanyaliFiyat && !urun.fiyatEtiketi }">
    <p v-if="!miktariGizle && urun.miktar" class="urun-ek-bilgi urun-miktari">{{ urun.miktar }}<template v-if="urun.renkEtiketi"> - {{ urun.renkEtiketi }}</template></p>
    <p v-if="puanGoster !== false && puan != null" class="urun-puani" role="img"
      :aria-label="`5 üzerinden ${puanBicimi.format(puan)} puan${urun.yorumAdedi ? ', ' + urun.yorumAdedi + ' yorum' : ''}`">
      <YildizPuani :puan="puan" />
      <span>
        {{ puanBicimi.format(puan) }}<template v-if="urun.yorumAdedi"> ({{ urun.yorumAdedi }})</template>
      </span>
    </p>

    <div class="urun-fiyat-bilgisi">
      <div class="urun-fiyat-satiri">
        <strong v-if="fiyatlar.tekli != null" class="urun-fiyati">{{ fiyatBicimi.format(fiyatlar.tekli) }} TL</strong>
        <p v-else class="urun-ek-bilgi urun-fiyat-yok">Fiyat bilgisi yok</p>
      </div>
      <div v-if="dogrudanIndirim" class="urun-indirim-satiri">
        <span class="urun-indirim-orani">-{{ dogrudanIndirim.oran }}%</span>
        <del>{{ fiyatBicimi.format(dogrudanIndirim.oncekiFiyat) }} TL</del>
      </div>
      <p v-if="dogrudanIndirim?.not" class="urun-fiyat-notu">{{ dogrudanIndirim.not }}</p>
      <p v-if="setFiyati" class="urun-kampanya-bandi urun-set-fiyati">Sete &#214;zel Fiyat</p>
      <p v-else-if="urun.fiyatEtiketi && !dogrudanIndirim" class="urun-kampanya-bandi">{{ urun.fiyatEtiketi }}</p>
    </div>

    <button type="button" class="urun-sepet-dugmesi" :aria-label="sepetEngeli || 'Sepete ekle'"
      :disabled="Boolean(sepetEngeli)" @click="emit('sepete-ekle')">
      <svg v-if="!sepetEngeli" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M8 10h16a1.5 1.5 0 0 1 1.5 1.3l2 15A1.5 1.5 0 0 1 26 28H6a1.5 1.5 0 0 1-1.5-1.7l2-15A1.5 1.5 0 0 1 8 10Z M12 14V8a4 4 0 0 1 8 0v6"
          stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <span v-else>{{ sepetEngeli }}</span>
    </button>
  </div>
</template>

<style scoped>
.urun-alt {
  --sepet-kenari: var(--urun-sepet-boyutu, clamp(48px, 5vw, 60px));
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--sepet-kenari);
  grid-template-areas:
    'miktar miktar'
    'puan puan'
    'fiyat sepet';
  column-gap: 8px;
  width: 100%;
  margin-block-start: auto;
  padding-block-start: 40px;
  text-align: start;
}

.urun-alt--set { column-gap: 0; }

.urun-miktari { grid-area: miktar; }

.urun-fiyat-bilgisi {
  grid-area: fiyat;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 4px;
  min-width: 0;
}

.urun-fiyat-satiri {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
  min-width: 0;
}

.urun-fiyati {
  color: var(--urun-fiyat-rengi, #1f2921);
  font-size: var(--urun-fiyat-boyutu, clamp(1rem, 1.75vw, 1.25rem));
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  line-height: var(--urun-fiyat-satir-yuksekligi, 1.15);
  letter-spacing: var(--urun-fiyat-harf-araligi, normal);
  overflow-wrap: anywhere;
}

.urun-kampanya-bandi {
  margin: 0;
  padding: 4px 6px;
  border-radius: 4px;
  background: #e7f1e8;
  color: #284533;
  font-size: .74rem;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.urun-set-fiyati {
  width: 100%;
  box-sizing: border-box;
  padding: 0 4px;
  border-radius: 0;
  background: #d1ffd5;
  color: #000;
  font-weight: 700;
}

.urun-fiyat-karsilastirmasi {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 3px 7px;
  color: #52645a;
  font-size: .75rem;
  line-height: 1.25;
}

.urun-indirim-satiri {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #000;
  font-size: .75rem;
  line-height: 1.25;
}

.urun-indirim-orani {
  padding: 0 4px;
  background: #d1ffd5;
  color: #000;
  font-weight: 700;
}

.urun-ek-bilgi, .urun-puani { margin: 0; color: #495b52; font-size: .75rem; line-height: 1.3; }
.urun-fiyat-notu { margin: 0; color: #000; font-size: 12px; line-height: 1.25; }
.urun-miktari, .urun-puani { margin-block-end: 4px; }
.urun-puani {
  grid-area: puan;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 3px 6px;
}

.urun-sepet-dugmesi {
  grid-area: sepet;
  align-self: end;
  display: grid;
  place-items: center;
  min-height: var(--sepet-kenari);
  box-sizing: border-box;
  padding: 4px;
  border: 0;
  border-radius: 0;
  background: #014e2e;
  color: #fff;
  font-family: inherit;
  font-size: .65rem;
  font-weight: 600;
  line-height: 1.15;
  overflow-wrap: anywhere;
  cursor: pointer;
}

.urun-sepet-dugmesi svg { width: 32px; height: 32px; }
.urun-sepet-dugmesi svg path { stroke-width: 2.1; }
.urun-alt--set .urun-sepet-dugmesi { border-end-start-radius: 0; }
.urun-sepet-dugmesi:hover:not(:disabled) { filter: brightness(.83); }
.urun-sepet-dugmesi:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; }
.urun-sepet-dugmesi:disabled { background: #e2ebe4; color: #46564b; cursor: default; }

.urun-alt--bakim {
  column-gap: 0;
  padding-block-start: 10px;
  --yildiz-dolu: #014e2e;
}
.urun-alt--bakim .urun-ek-bilgi, .urun-alt--bakim .urun-puani { color: #000; }
.urun-alt--bakim .urun-puani { font-weight: 300; }
.urun-alt--bakim .urun-indirim-satiri del { font-weight: 300; }
.urun-alt--bakim .urun-fiyat-notu { text-transform: uppercase; }

@media (max-width: 600px) {
  .urun-alt:not(.urun-alt--set) { column-gap: 5px; }

}
</style>
