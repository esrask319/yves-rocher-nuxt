<script setup lang="ts">
import { computed } from 'vue'
import AcilirBolum from '~/components/molecules/AcilirBolum.vue'
import FiltreSecenekleri from '~/components/molecules/FiltreSecenekleri.vue'
import FiyatAraligi from '~/components/molecules/FiyatAraligi.vue'
import type { FiltreGrubu, KatalogFiltreleri, KatalogKarti, KatalogYaniti } from '~/types/katalog'
import { kategoriSec, katalogSiralamalari, seciliKategoriler } from '~/utils/katalog-yollari'

const props = defineProps<{
  filtreler: KatalogFiltreleri
  gruplar: FiltreGrubu[]
  liste?: KatalogYaniti<KatalogKarti>
  /** `tumu` bütün filtreleri, `fiyat` veya grup kimliği tek bölümü gösterir. */
  bolum: string
}>()
const emit = defineEmits<{ uygula: [filtreler: KatalogFiltreleri], temizle: [], kapat: [] }>()

const etiketler: FiltreGrubu = {
  id: 'etiket',
  ad: 'Etiket',
  secenekler: ['En Çok Satan', 'Yeni ürün', 'En Yüksek Puan'].map(ad => ({ ad, kategori: 'Etiket: ' + ad })),
}
const sayilar = computed(() => props.liste?.secenekSayilari ?? {})
const gorunenEtiketler = computed(() => etiketler.secenekler.filter(({ kategori }) => sayilar.value[kategori]))
const secililer = computed(() => seciliKategoriler(props.filtreler))
const filtreVar = computed(() => Boolean(secililer.value.size || props.filtreler.minFiyat || props.filtreler.maxFiyat || props.filtreler.siralama))
const tekGrup = computed(() => props.gruplar.find(grup => grup.id === props.bolum))

function grupSec(grup: FiltreGrubu, secilenler: string[]) {
  emit('uygula', kategoriSec(props.filtreler, grup.secenekler.map(({ kategori }) => kategori), secilenler))
}

function fiyatSec(minFiyat: string, maxFiyat: string) {
  emit('uygula', { ...props.filtreler, minFiyat, maxFiyat })
}
</script>

<template>
  <div class="liste-filtresi">
    <div v-if="bolum !== 'tumu'" class="tek-bolum">
      <h2>{{ tekGrup?.ad ?? 'Fiyat' }}</h2>
      <FiltreSecenekleri v-if="tekGrup" :secenekler="tekGrup.secenekler" :secililer="secililer" :sayilar="sayilar" @sec="grupSec(tekGrup, $event)" />
      <FiyatAraligi v-else-if="liste" v-bind="liste.fiyatAraligi" :secili-en-az="filtreler.minFiyat" :secili-en-cok="filtreler.maxFiyat" @sec="fiyatSec" />
    </div>
    <template v-else>
      <fieldset>
        <legend class="sr-only">Sıralama</legend>
        <label v-for="secenek in katalogSiralamalari" :key="secenek.deger">
          <input type="radio" name="siralama" :value="secenek.deger" :checked="Boolean(filtreler.siralama) && filtreler.siralama === secenek.deger"
            @change="emit('uygula', { ...filtreler, siralama: secenek.deger })">{{ secenek.ad }}
        </label>
      </fieldset>
      <h2 class="filtre-basligi">Filtreler</h2>
      <div class="filtre-bolumleri">
        <FiltreSecenekleri v-if="gorunenEtiketler.length" :secenekler="gorunenEtiketler" :secililer="secililer" :sayilar="sayilar" @sec="grupSec(etiketler, $event)" />
        <AcilirBolum v-if="liste" baslik="Fiyat">
          <FiyatAraligi v-bind="liste.fiyatAraligi" :secili-en-az="filtreler.minFiyat" :secili-en-cok="filtreler.maxFiyat" @sec="fiyatSec" />
        </AcilirBolum>
        <AcilirBolum v-for="grup in gruplar" :key="grup.id" :baslik="grup.ad">
          <FiltreSecenekleri :secenekler="grup.secenekler" :secililer="secililer" :sayilar="sayilar" @sec="grupSec(grup, $event)" />
        </AcilirBolum>
      </div>
    </template>
    <div class="filtre-islemleri">
      <button type="button" class="urunleri-goster" :class="{ soluk: !filtreVar }" aria-live="polite" @click="emit('kapat')">{{ liste?.toplam ?? 0 }} ÜRÜNÜ GÖSTER</button>
      <button v-if="bolum === 'tumu'" type="button" @click="emit('temizle')">FİLTRELERİ TEMİZLE</button>
    </div>
  </div>
</template>

<style scoped>
.liste-filtresi { color: #000; font-family: Montserrat, Arial, sans-serif; }
.tek-bolum { max-height: 380px; padding: 22px 16px 0; overflow-y: auto; }
.tek-bolum h2 { margin: 0 0 22px; font-size: 14px; }
fieldset { display: grid; gap: 10px; margin: 0; padding: 22px 16px 26px; border: 0; }
label { display: flex; align-items: center; gap: 10px; font-size: 14px; cursor: pointer; }
fieldset input { width: 24px; height: 24px; margin: 0; accent-color: #014e2e; cursor: pointer; }
.filtre-basligi { margin: 0; padding: 14px 16px; border-block: 1px solid #ddd; font-size: 20px; font-weight: 400; }
.filtre-bolumleri { --bolum-baslik-boyutu: 14px; display: grid; gap: 22px; padding: 24px 16px; }
.filtre-islemleri { position: sticky; bottom: 0; display: grid; gap: 24px; padding: 16px; background: #fff; }
.tek-bolum + .filtre-islemleri { padding-top: 34px; }
.filtre-islemleri button { min-height: 55px; border: 1px solid #014e2e; background: #fff; color: #014e2e; font: inherit; font-size: 16px; cursor: pointer; }
.filtre-islemleri .urunleri-goster { background: #014e2e; color: #fff; }
.filtre-islemleri .soluk { border-color: #80a796; background: #80a796; }
</style>
