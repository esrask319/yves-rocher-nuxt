<script setup lang="ts">
import { computed } from 'vue'
import { bakimSayfasiBul } from '~/data/bakim-bolumleri'
import oneCikanCesitler from '~/data/one-cikan-cesitler.json'
import { oneCikanSirasi } from '~/data/one-cikan-siralari'
import TanitimMetni from '~/components/molecules/TanitimMetni.vue'
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'
import KoleksiyonOneCikanlar from '~/components/organisms/KoleksiyonOneCikanlar.vue'
import KatalogUrunListesi from '~/components/organisms/KatalogUrunListesi.vue'
import { useKatalogSayfasi } from '~/composables/useKatalogSayfasi'
import type { KatalogKarti, KatalogYaniti } from '~/types/katalog'
import { useSepetStore } from '~/stores/sepet'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import { altKategoriBaglantilari, ustKategoriBaglantisi } from '~/utils/katalog-yollari'

definePageMeta({ key: route => route.path })

const sepet = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const route = useRoute()
const rotaSlug = route.params.slug
const slug = typeof rotaSlug === 'string' ? rotaSlug : ''
const bakim = bakimSayfasiBul(slug)
const { istek, baslik: kategoriAdi, filtreler, filtrele, filtreleriTemizle, listeYolu } = useKatalogSayfasi('Kategori', 'kategori', bakim ? 200 : undefined)
const { data, status, error, refresh } = await istek
if (import.meta.server && error.value) setResponseStatus(error.value.statusCode ?? 503)

const baslik = computed(() => bakim?.anaSayfa ? kategoriAdi.value.toLocaleUpperCase('tr-TR') : kategoriAdi.value)
const altKategoriler = bakim ? [] : altKategoriBaglantilari(slug)
const dizin = bakim
  ? bakim.anaSayfa || slug === 'size-ozel-hediye-onerileri' ? undefined : { ad: bakim.bolum.ad, yol: bakim.bolum.yol }
  : ustKategoriBaglantisi(slug) ?? { ad: 'Kategoriler', yol: '/kategori' }
const ekDizinler = bakim?.grup?.tumu && bakim.grup.tumu !== listeYolu
  ? [{ ad: bakim.grup.ad, yol: bakim.grup.tumu }]
  : []
const ilgiliKategoriler = bakim?.kesifBaglantilari ?? []
const tanitim = computed(() => bakim?.tanitim(baslik.value))

// Öne çıkanlar şeridi, listeye uygulanan filtrelerden etkilenmez.
const sira = oneCikanSirasi(slug)
const { data: oneCikanVerisi } = await useAsyncData('one-cikanlar-' + slug, () => sira.length
  ? $fetch<KatalogYaniti<KatalogKarti>>('/api/urunler', { query: { kodlar: sira.join(','), limit: 200 } })
  : Promise.resolve(null), { lazy: true })
const oneCikanlar = computed(() => {
  const kodlaraGore = new Map([...(oneCikanVerisi.value?.urunler ?? []), ...oneCikanCesitler].map(urun => [urun.urunKodu ?? urun.id, urun]))
  const kartlar = sira.flatMap(kod => kodlaraGore.get(kod) ?? []).map(urun => ({ ...urun, renkEtiketi: undefined }))
  return kartlar.length === sira.length ? kartlar : []
})
</script>

<template>
  <KatalogUrunListesi :baslik="baslik" :ilk-adet="bakim ? 48 : undefined" :yol="listeYolu" :filtreler="filtreler"
    :favori-idleri="favoriler.favoriIdleri" @favori-degistir="favoriler.favoriyiDegistir" @hizli-incele="arayuz.urunuIncele"
    :veri="data" :durum="status" :hata-kodu="error?.statusCode" :dizin="dizin" :ek-dizinler="ekDizinler" :bakim-katalogu="Boolean(bakim)" :filtre-gruplari="bakim?.filtreGruplari" :banner="bakim?.anaSayfa ? bakim.bolum.banner : undefined" bulunamadi-basligi="Kategori bulunamadı"
    @filtrele="filtrele" @temizle="filtreleriTemizle" @yenile="refresh()" @sepete-ekle="sepet.sepeteEkle">
    <template v-if="bakim" #one-cikanlar>
      <KoleksiyonOneCikanlar v-if="oneCikanlar.length" class="kategori-one-cikanlar"
        :kartlar="oneCikanlar" miktar-goster yesil-tema :favori-idleri="favoriler.favoriIdleri"
        @sepete-ekle="sepet.sepeteEkle" @favori-degistir="favoriler.favoriyiDegistir"
        @hizli-incele="arayuz.urunuIncele" />
    </template>
    <template v-if="ilgiliKategoriler.length" #ilgili-kategoriler>
      <KesifVeAvantajlar class="kategori-ilgili" :baglantilar="ilgiliKategoriler" :avantaj-goster="false" iki-satir />
      <TanitimMetni v-if="tanitim" class="kategori-tanitim" :baslik="tanitim.baslik" :metin="tanitim.metin" :bolumler="tanitim.bolumler" />
    </template>
    <template v-if="bakim" #sayfa-sonu>
      <KesifVeAvantajlar class="kategori-avantajlar" :baglantilar="[]" :kesif-goster="false" tek-satir />
    </template>
    <template #grup-bilgisi>
      <nav v-if="altKategoriler.length" class="kategori-alt-baglantilar" aria-label="Alt kategoriler">
        <NuxtLink v-for="kategori in altKategoriler" :key="kategori.yol" :to="kategori.yol">
          {{ kategori.ad }}
        </NuxtLink>
      </nav>
    </template>
  </KatalogUrunListesi>
</template>

<style scoped>
.kategori-one-cikanlar { margin-block: 40px 24px; }
.kategori-ilgili { --kesif-genisligi: 100%; --kesif-ayirici: #ccc; --kesif-ilk-renk: #000; margin-block: 46px 0; }
.kategori-tanitim { padding: 46px 0 30px; }
.kategori-avantajlar { margin-block-start: 16px; }
.kategori-alt-baglantilar { display: flex; flex-wrap: wrap; gap: 8px; margin-block: 16px; }
.kategori-alt-baglantilar a { padding: 8px 12px; border: 1px solid #bbcfbf; color: #014e2e; }
.kategori-alt-baglantilar a:hover { background: #e8f1e7; }
</style>
