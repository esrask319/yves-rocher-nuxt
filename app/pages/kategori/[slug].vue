<script setup lang="ts">
import { onerilenBBKrem } from '~/data/onerilen-bb-krem'
import { ciltBakimiGruplari, ciltBakimiYolu } from '~/data/cilt-bakimi-menu'
import KoleksiyonOneCikanlar from '~/components/organisms/KoleksiyonOneCikanlar.vue'
import { bakimMenuleri } from '~/data/bakim-menu'
import KatalogUrunListesi from '~/components/organisms/KatalogUrunListesi.vue'
import { useKatalogSayfasi } from '~/composables/useKatalogSayfasi'
import { useSepetStore } from '~/stores/sepet'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import { altKategoriBaglantilari, ustKategoriBaglantisi } from '~/utils/katalog-yollari'

definePageMeta({ key: route => route.path })

const sepet = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const route = useRoute()
const tumTipler = route.params.slug === 'cilt-bakimi-urun-tipine-gore'
const yuzTemizlemeSayfasi = route.params.slug === 'yuz-temizleyiciler'
const { istek, baslik, filtreler, filtrele, filtreleriTemizle, listeYolu } = useKatalogSayfasi('Kategori', 'kategori', tumTipler ? 100 : yuzTemizlemeSayfasi ? 24 : undefined)
const { data, status, error, refresh } = await istek
if (import.meta.server && error.value) setResponseStatus(error.value.statusCode ?? 503)

const rotaSlug = route.params.slug
const slug = typeof rotaSlug === 'string' ? rotaSlug : ''
const altKategoriler = Array.from(bakimMenuleri.values()).flatMap(menu => menu.gruplar).find(grup => grup.tumu === '/kategori/' + slug)?.baglantilar
  ?? altKategoriBaglantilari(slug)
const ciltGrubu = ciltBakimiGruplari.find(grup =>
  grup.tumu === listeYolu || grup.baglantilar.some(baglanti => baglanti.yol === listeYolu),
)
const bakimKatalogu = Boolean(ciltGrubu || listeYolu === ciltBakimiYolu)
const dizin = ciltGrubu || listeYolu === ciltBakimiYolu ? { ad: 'Cilt Bakımı', yol: ciltBakimiYolu }
  : ustKategoriBaglantisi(slug) ?? { ad: 'Kategoriler', yol: '/kategori' }
const ekDizinler = ciltGrubu?.tumu && ciltGrubu.tumu !== listeYolu
  ? [{ ad: ciltGrubu.ad, yol: ciltGrubu.tumu }]
  : []
const ilgiliKategoriler = ciltGrubu?.baglantilar.filter(baglanti => baglanti.yol !== listeYolu) ?? []
const filtreEtiketleri = ["\u00dcr\u00fcn Tipi", "\u0130htiya\u00e7", "Cilt Tipi", "Seri"]
const filtreGruplari = [0, 1, 2, 3].map(index => {
  const grup = ciltBakimiGruplari[index]!
  return {
    id: grup.tumu ?? grup.ad,
    ad: filtreEtiketleri[index]!,
    secenekler: grup.baglantilar.map(baglanti => ({
      ad: baglanti.ad, kategori: baglanti.yol?.replace('/kategori/', '') ?? baglanti.ad,
    })),
  }
})

const yuzTemizlemeOneCikanSirasi = ['19468', '19140', '19045', '19178', '08023', '19062', '19591', '07996', '19077', '19800']

function oneCikanlar(urunler: NonNullable<typeof data.value>['liste']['urunler']) {
  if (!tumTipler && !yuzTemizlemeSayfasi) return urunler.filter(urun => urun.gorsel).slice(0, 6)
  const kodlaraGore = new Map(urunler.map(urun => [urun.urunKodu, urun]))
  const sira = tumTipler
    ? ['19468', '26522', '19140', '43510', '19178', '19045', '28579', '53502', '38184', '22963']
    : yuzTemizlemeOneCikanSirasi
  if (tumTipler && urunler.length === 72) kodlaraGore.set('22963', onerilenBBKrem)
  return sira.flatMap(kod => {
    const urun = kodlaraGore.get(kod)
    return urun ? [urun] : []
  })
}
</script>

<template>
  <KatalogUrunListesi :baslik="baslik" :ilk-adet="tumTipler ? 48 : undefined" :yol="listeYolu" :filtreler="filtreler"
    :favori-idleri="favoriler.favoriIdleri" @favori-degistir="favoriler.favoriyiDegistir" @hizli-incele="arayuz.urunuIncele"
    :veri="data" :durum="status" :hata-kodu="error?.statusCode" :dizin="dizin" :ek-dizinler="ekDizinler" :bakim-katalogu="bakimKatalogu" :filtre-gruplari="bakimKatalogu ? filtreGruplari : undefined" bulunamadi-basligi="Kategori bulunamadı"
    @filtrele="filtrele" @temizle="filtreleriTemizle" @yenile="refresh()" @sepete-ekle="sepet.sepeteEkle">
    <template v-if="bakimKatalogu" #one-cikanlar="{ urunler }">
      <KoleksiyonOneCikanlar v-if="oneCikanlar(urunler).length >= 2" class="kategori-one-cikanlar"
        :kartlar="oneCikanlar(urunler)" :miktar-goster="yuzTemizlemeSayfasi" yesil-tema :favori-idleri="favoriler.favoriIdleri"
        @sepete-ekle="sepet.sepeteEkle" @favori-degistir="favoriler.favoriyiDegistir"
        @hizli-incele="arayuz.urunuIncele" />
    </template>
    <template v-if="ilgiliKategoriler.length" #ilgili-kategoriler>
      <section class="kategori-ilgili">
        <h2>Diğer bakım kategorileri</h2>
        <nav class="kategori-alt-baglantilar" aria-label="Diğer bakım kategorileri">
          <NuxtLink v-for="kategori in ilgiliKategoriler" :key="kategori.yol" :to="kategori.yol">{{ kategori.ad }}</NuxtLink>
        </nav>
      </section>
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
.kategori-ilgili { margin-block: 30px; }
.kategori-alt-baglantilar { display: flex; flex-wrap: wrap; gap: 8px; margin-block: 16px; }
.kategori-alt-baglantilar a { padding: 8px 12px; border: 1px solid #bbcfbf; color: #014e2e; }
.kategori-alt-baglantilar a:hover { background: #e8f1e7; }
</style>
