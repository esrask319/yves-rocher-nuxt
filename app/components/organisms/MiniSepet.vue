<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AdetRozeti from '~/components/atoms/AdetRozeti.vue'
import UrunGorseli from '~/components/atoms/UrunGorseli.vue'
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import type { UrunDetayYaniti } from '~/types/katalog'
import type { SepeteEklenenUrun, UrunKartiVerisi } from '~/types/urun'
import { urunDetayYolu } from '~/utils/katalog-yollari'

const props = defineProps<{
  urun: SepeteEklenenUrun
  sepetAdedi: number
  /** Ürün sepete eklenmeden önce rengini sordurur. */
  renkSecimi?: boolean
}>()
const emit = defineEmits<{ kapat: [], 'sepete-ekle': [urun: UrunKartiVerisi], 'rengi-ekle': [urun: UrunKartiVerisi] }>()

const secilenId = ref(String(props.urun.id))
watch(() => props.urun, urun => { secilenId.value = String(urun.id) })
const { data, status } = useFetch<UrunDetayYaniti>(() => '/api/urunler/' + encodeURIComponent(secilenId.value), { lazy: true, server: false })
const secilenRenk = computed(() => data.value?.renkler.find(({ id }) => id === secilenId.value))
const oneriler = computed(() => data.value?.benzerUrunler.slice(0, 4) ?? [])

const route = useRoute()
watch(() => route.fullPath, () => emit('kapat'))

const liste = ref<HTMLElement | null>(null)
const oncekiVar = ref(false)
const sonrakiVar = ref(false)

function konumuGuncelle() {
  const alan = liste.value
  if (!alan) return
  oncekiVar.value = alan.scrollLeft > 1
  sonrakiVar.value = alan.scrollLeft < alan.scrollWidth - alan.clientWidth - 1
}

function kaydir(yon: -1 | 1) {
  const kart = liste.value?.firstElementChild
  if (kart) liste.value?.scrollBy({ left: yon * kart.getBoundingClientRect().width, behavior: 'smooth' })
}

watch([oneriler, liste], () => {
  liste.value?.scrollTo({ left: 0 })
  konumuGuncelle()
}, { flush: 'post' })
</script>

<template>
  <PanelPenceresi class="mini-sepet" baslik="Ürün Sepete Eklendi" cekmece kapatma-etiketi="Sepet panelini kapat" @kapat="emit('kapat')">
    <template #baslik>
      <template v-if="renkSecimi">Renk Seçin</template>
      <template v-else>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" /><path d="m7 12.5 3.5 3.5L17 8.5" /></svg>
        Ürün Sepete Eklendi
        <AdetRozeti :adet="sepetAdedi" class="mini-sepet-adedi" />
      </template>
    </template>

    <template v-if="renkSecimi">
      <p v-if="!data" class="renk-durumu" role="status">{{ status === 'error' ? 'Renkler yüklenemedi.' : 'Renkler yükleniyor…' }}</p>
      <section v-else class="renk-secimi" :aria-busy="status === 'pending'">
        <div class="eklenen-urun">
          <UrunGorseli :src="data.urun.gorsel" alt="" />
          <div>
            <strong>{{ data.urun.kartAdi ?? data.urun.ad }}</strong>
            <p>{{ data.urun.miktar }}</p>
            <p>{{ secilenRenk?.ad }}</p>
            <p class="renk-fiyati"><b>{{ data.urun.fiyat?.toFixed(2) }} TL</b> <s v-if="data.urun.fiyatKarsilastirmasi">{{ data.urun.fiyatKarsilastirmasi.oncekiFiyat.toFixed(2) }} TL</s></p>
          </div>
        </div>
        <p>Renk : <strong>{{ secilenRenk?.ad }}</strong></p>
        <ul>
          <li v-for="renk in data.renkler" :key="renk.id">
            <button type="button" :style="{ background: renk.renk }" :title="renk.ad" :aria-label="renk.ad" :aria-pressed="renk.id === secilenId" @click="secilenId = renk.id" />
          </li>
        </ul>
        <button type="button" class="renk-sepet" :disabled="status === 'pending' || !data.urun.stokta" @click="emit('rengi-ekle', data.urun)">
          <span>{{ data.urun.stokta ? 'Sepete Ekle' : 'Tükendi' }}</span><span class="renk-fiyati"><b>{{ data.urun.fiyat?.toFixed(2) }} TL</b> <s v-if="data.urun.fiyatKarsilastirmasi">{{ data.urun.fiyatKarsilastirmasi.oncekiFiyat.toFixed(2) }} TL</s></span>
        </button>
        <NuxtLink class="renk-urun-baglantisi" :to="urunDetayYolu(secilenId)" @click="emit('kapat')">Ürün Sayfasına Git</NuxtLink>
      </section>
    </template>

    <div v-else class="eklenen-urun">
      <UrunGorseli :src="urun.gorsel" :yedek-src="urun.yedekGorsel" alt="" />
      <div>
        <strong>{{ urun.ad }}</strong>
        <p v-if="urun.miktar || urun.hacim">{{ urun.miktar || urun.hacim }}</p>
      </div>
    </div>

    <section v-if="oneriler.length" class="mini-sepet-onerileri" aria-labelledby="mini-sepet-oneri-basligi">
      <h3 id="mini-sepet-oneri-basligi">Bu ürünleri de <strong>sevebilirsiniz</strong></h3>
      <div ref="liste" class="oneri-listesi" @scroll.passive="konumuGuncelle">
        <UrunKarti v-for="oneri in oneriler" :key="oneri.id" :urun="oneri" :detay-adresi="urunDetayYolu(oneri.id)"
          kompakt baslik-etiketi="h4" :puan-goster="false" :yeni-etiketi-goster="false"
          @sepete-ekle="emit('sepete-ekle', $event)" />
      </div>
      <button v-if="oncekiVar" type="button" class="oneri-oku" aria-label="Önceki öneri" @click="kaydir(-1)">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 3-7 7 7 7" /></svg>
      </button>
      <button v-if="sonrakiVar" type="button" class="oneri-oku oneri-oku--sonraki" aria-label="Sonraki öneri" @click="kaydir(1)">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m8 3 7 7-7 7" /></svg>
      </button>
    </section>

    <div v-if="!renkSecimi" class="mini-sepet-alt"><NuxtLink to="/sepet" @click="emit('kapat')">Sepete Git</NuxtLink></div>
  </PanelPenceresi>
</template>

<style scoped>
.mini-sepet { --pencere-genisligi: 414px; border: 0; color: #000; font-family: Montserrat, Arial, sans-serif; }
.mini-sepet :deep(.pencere-govdesi) { display: flex; flex-direction: column; min-height: 100%; padding: 0; }
.mini-sepet :deep(.pencere-basligi) { flex: none; min-height: 75px; margin: 0; padding: 0 12px 0 32px; background: #dcebdd; color: #014e2e; }
.mini-sepet :deep(.pencere-basligi h2) { display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 400; }
.mini-sepet :deep(.pencere-basligi h2 svg) { width: 26px; height: 26px; }
.mini-sepet :deep(.pencere-basligi button) { border: 0; background: none; color: #014e2e; }
.mini-sepet :deep(.pencere-basligi button svg) { width: 30px; height: 30px; }
.mini-sepet :deep(.pencere-basligi button path) { stroke-width: 1.1; }
.mini-sepet svg { fill: none; stroke: currentcolor; stroke-width: 1.6; }
.mini-sepet-adedi { position: static; display: grid; place-items: center; min-width: 24px; height: 24px; padding: 0 6px; border-radius: 12px; background: #014e2e; color: #fff; font-size: 13px; }
.eklenen-urun { display: grid; grid-template-columns: 140px minmax(0, 1fr); align-items: center; gap: 20px; padding: 24px; }
.eklenen-urun :deep(img), .eklenen-urun :deep(.urun-gorsel-yedegi) { width: 140px; height: 140px; object-fit: contain; }
.eklenen-urun strong { font-size: 14px; font-weight: 600; line-height: 1.15; overflow-wrap: anywhere; }
.eklenen-urun p { margin: 8px 0 0; font-size: 11px; }
.mini-sepet-onerileri { position: relative; flex: 1; padding: 28px 16px 16px; background: #f5f5f5; }
.mini-sepet-onerileri h3 { margin: 0 0 16px; color: #014e2e; font-size: 18px; font-weight: 400; text-align: center; }
.oneri-listesi { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; background: #fff; }
.oneri-listesi :deep(.urun-karti) {
  --urun-gorsel-orani: 1;
  --urun-fiyat-boyutu: 16px;
  --urun-sepet-boyutu: 48px;
  flex: 0 0 51.5%;
  scroll-snap-align: start;
  padding: 16px 8px 0;
  border-right: 1px solid #f0f0f0;
}
.oneri-listesi :deep(.urun-basligi) { min-height: 48px; margin-bottom: 8px; font-size: 14px; line-height: 16px; }
.oneri-listesi :deep(.urun-alt) { padding-top: 0; }
.oneri-listesi :deep(.urun-fiyat-notu) { font-size: 10px; text-transform: uppercase; }
.oneri-oku { position: absolute; top: 235px; left: 16px; display: grid; place-items: center; width: 36px; height: 36px; padding: 0; border: 0; background: none; color: #014e2e; cursor: pointer; }
.oneri-oku--sonraki { right: 16px; left: auto; }
.oneri-oku svg { width: 24px; height: 24px; }
.mini-sepet-alt { position: sticky; bottom: 0; flex: none; margin-top: auto; padding: 16px 16px 10px; background: #fff; }
.mini-sepet-alt a { display: grid; place-items: center; min-height: 55px; background: #014e2e; color: #fff; font-size: 16px; text-decoration: none; }
.mini-sepet-alt a:hover { background: #013a22; }
.renk-durumu { padding: 24px 32px; }
.renk-secimi { padding-bottom: 16px; font-size: 13px; }
.renk-secimi > :is(p, ul, .renk-sepet, .renk-urun-baglantisi) { margin-inline: 16px; }
.renk-secimi .eklenen-urun p { margin-top: 5px; font-size: 12px; }
.renk-fiyati b { font-size: 16px; }
.renk-fiyati s { font-size: 12px; }
.renk-secimi ul { display: flex; flex-wrap: wrap; gap: 10px; margin-block: 20px 28px; padding: 0; list-style: none; }
.renk-secimi li button { display: block; width: 60px; height: 60px; border: 1px solid #ddd; border-radius: 50%; cursor: pointer; }
.renk-secimi li button[aria-pressed='true'] { border: 3px solid #fff; outline: 2px solid #014e2e; outline-offset: -1px; }
.renk-sepet { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: calc(100% - 32px); min-height: 55px; padding: 0 16px; border: 0; background: #014e2e; color: #fff; font: inherit; font-size: 16px; cursor: pointer; }
.renk-sepet:hover { background: #013a22; }
.renk-sepet:disabled { opacity: .6; cursor: default; }
.renk-urun-baglantisi { display: grid; place-items: center; min-height: 53px; margin-top: 10px; border: 1px solid #014e2e; color: #014e2e; font-size: 16px; text-decoration: none; }
</style>
