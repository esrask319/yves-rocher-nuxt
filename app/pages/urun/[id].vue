<script setup lang="ts">
import { computed, ref } from 'vue'
import FavoriDugmesi from '~/components/atoms/FavoriDugmesi.vue'
import DegerlendirmeFormu from '~/components/molecules/DegerlendirmeFormu.vue'
import AdetSecici from '~/components/molecules/AdetSecici.vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import UrunGorselGalerisi from '~/components/molecules/UrunGorselGalerisi.vue'
import { useDegerlendirmeler } from '~/composables/useDegerlendirmeler'
import ornekUrunYorumlari from '~/data/ornek-urun-yorumlari.json'
import type { DegerlendirmeFormu as FormBilgileri } from '~/types/hesap-verileri'
import type { UrunDetayYaniti } from '~/types/katalog'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import { useKimlikStore } from '~/stores/kimlik'
import { useSepetStore } from '~/stores/sepet'
import { urunDetayYolu } from '~/utils/katalog-yollari'

definePageMeta({ key: route => route.path })

const route = useRoute()
const kod = typeof route.params.id === 'string' ? route.params.id : ''
const { data, error, status, refresh } = await useFetch<UrunDetayYaniti>('/api/urunler/' + encodeURIComponent(kod), { lazy: true })
if (import.meta.server && error.value) {
  setResponseStatus(error.value.statusCode === 404 ? 404 : 503)
}

const urun = computed(() => data.value?.urun)
const galeri = computed(() => {
  if (urun.value?.galeri?.length) return urun.value.galeri
  return urun.value?.gorsel ? [{ src: urun.value.gorsel, alt: urun.value.ad }] : []
})

useSeoMeta({
  title: () => urun.value?.ad ?? 'Ürün detayı',
  description: () => urun.value
    ? urun.value.ad + ' ürününün fiyatını, stok durumunu ve seçeneklerini inceleyin.'
    : 'Katalogdaki ürünün fiyatını, stok durumunu ve seçeneklerini inceleyin.',
  ogTitle: () => urun.value?.ad ?? 'Ürün detayı',
  ogDescription: 'Ürün fiyatı, stok durumu ve benzer ürünler.',
})

const sepetStore = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const kimlik = useKimlikStore()
const { yorumlar, yukleniyor, gonderiliyor, listeHatasi, islemHatasi, kullanilabilir, kaydet } = useDegerlendirmeler()
const ornekler: Partial<Record<string, FormBilgileri[]>> = ornekUrunYorumlari
const mevcutYorum = computed(() => yorumlar.value.find(yorum => yorum.urunId === kod))
const yorumKaydedildi = ref(false)
const adet = ref(1)
const sepeteEklendi = ref(false)
const fiyatBicimi = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' })
const puanBicimi = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 1 })

const sonrakiAdetUygun = computed(() => Boolean(urun.value && sepetStore.eklenebilir(urun.value, adet.value + 1)))
const sepeteEklenir = computed(() => Boolean(urun.value && sepetStore.eklenebilir(urun.value, adet.value)))

async function sepeteEkle() {
  if (!urun.value || !sepeteEklenir.value) return
  sepeteEklendi.value = false
  if (!await sepetStore.sepeteEkle(urun.value, adet.value)) return
  adet.value = 1
  sepeteEklendi.value = true
}

async function yorumKaydet(bilgiler: FormBilgileri) {
  if (!urun.value) return
  yorumKaydedildi.value = await kaydet(kod, urun.value.ad, bilgiler)
}
</script>

<template>
  <main class="icerik urun-detay-sayfasi">
    <nav class="urun-detay-yolu" aria-label="Sayfa yolu">
      <NuxtLink to="/">Ana sayfa</NuxtLink><span aria-hidden="true">/</span>
      <NuxtLink to="/arama">Ürün ara</NuxtLink>
    </nav>

    <p v-if="status === 'pending' || status === 'idle'" role="status">Ürün yükleniyor…</p>
    <section v-else-if="error?.statusCode === 404" role="alert">
      <h1>Ürün bulunamadı</h1>
      <NuxtLink to="/arama">Katalogda başka bir ürün ara</NuxtLink>
    </section>
    <section v-else-if="status === 'error'" role="alert">
      <h1>Ürün bilgileri yüklenemedi</h1>
      <button type="button" class="urun-detay-dugmesi" @click="refresh()">Tekrar dene</button>
    </section>

    <template v-else-if="urun">
      <div class="urun-detay-ust">
        <UrunGorselGalerisi :gorseller="galeri" />

        <section class="urun-detay-bilgi" aria-labelledby="urun-detay-baslik">
          <p v-if="urun.seri" class="urun-detay-seri">{{ urun.seri }}</p>
          <h1 id="urun-detay-baslik">{{ urun.ad }}</h1>
          <FavoriDugmesi :urun-adi="urun.ad" :secili="favoriler.favoriIdleri.has(kod)"
            @degistir="favoriler.favoriyiDegistir(urun)" />
          <p v-if="urun.marka"><NuxtLink :to="'/marka/' + urun.marka.slug">{{ urun.marka.ad }}</NuxtLink></p>
          <ul v-if="urun.katalogKategorileri?.length" class="urun-detay-kategoriler" aria-label="Ürün kategorileri">
            <li v-for="kategori in urun.katalogKategorileri" :key="kategori.slug">
              <NuxtLink :to="'/kategori/' + kategori.slug">{{ kategori.ad }}</NuxtLink>
            </li>
          </ul>
          <p v-if="urun.miktar">{{ urun.miktar }}</p>
          <p v-if="urun.ciltTipi">{{ urun.ciltTipi }}</p>
          <p v-if="urun.puan != null && urun.yorumAdedi">
            {{ puanBicimi.format(urun.puan) }} / 5 · {{ urun.yorumAdedi }} değerlendirme
          </p>

          <div v-if="data?.secenekler.length" class="urun-detay-secenekler">
            <span>Boyut</span>
            <NuxtLink v-for="secenek in data.secenekler" :key="secenek.id" class="urun-detay-dugmesi"
              :to="urunDetayYolu(secenek.id)" :aria-current="urun.id === secenek.id ? 'page' : undefined">
              {{ secenek.miktar }}
            </NuxtLink>
          </div>

          <p v-if="urun.fiyat !== null" class="urun-detay-fiyat">{{ fiyatBicimi.format(urun.fiyat) }}</p>
          <p v-else>Fiyat bilgisi yok.</p>
          <p v-if="urun.koleksiyonKampanyasi" class="urun-detay-kampanya">
            {{ urun.koleksiyonKampanyasi.metin }}
            <template v-if="urun.koleksiyonKampanyasi.birimFiyat != null">
              Ürün başına {{ fiyatBicimi.format(urun.koleksiyonKampanyasi.birimFiyat) }}.
            </template>
          </p>
          <p v-else-if="urun.fiyatEtiketi" class="urun-detay-kampanya">{{ urun.fiyatEtiketi }}</p>

          <template v-if="urun.stokta && urun.fiyat !== null">
            <p>Stokta var</p>
            <div class="urun-detay-islemler">
              <AdetSecici :adet="adet" :artirabilir="sonrakiAdetUygun" @degistir="adet += $event" />
              <button type="button" class="urun-detay-dugmesi urun-detay-dugmesi--birincil"
                :disabled="!sepeteEklenir || sepetStore.kaydediliyor" @click="sepeteEkle">Sepete ekle</button>
            </div>
            <p v-if="sepeteEklendi" role="status">Ürün sepete eklendi. <NuxtLink to="/sepet">Sepeti aç</NuxtLink></p>
          </template>
          <p v-else>Bu ürün şu anda sepete eklenemiyor.</p>

          <NuxtLink v-if="urun.id === '18722'" to="/AdventCalendar">Takvimin içeriğini ve yorumları incele</NuxtLink>
        </section>
      </div>

      <section id="degerlendirmeler" class="urun-detay-degerlendirmeler" aria-labelledby="degerlendirme-basligi">
        <h2 id="degerlendirme-basligi">Değerlendirmeler</h2>
        <template v-if="ornekler[kod]?.length">
          <h3>Örnek ürün yorumları</h3>
          <ul>
            <li v-for="yorum in ornekler[kod]" :key="yorum.metin">
              <strong>{{ yorum.puan }} / 5</strong> · {{ yorum.metin }}
            </li>
          </ul>
        </template>
        <h3>Değerlendirmem</h3>
        <p v-if="!kimlik.oturumAcik">
          Değerlendirme yazmak için <NuxtLink :to="{ path: '/giris', query: { devam: route.path } }">giriş yap</NuxtLink>.
        </p>
        <p v-else-if="!kullanilabilir" role="status">Değerlendirme kaydetmek için Firestore bağlantısı gerekli.</p>
        <p v-else-if="yukleniyor" role="status">Değerlendirmen yükleniyor…</p>
        <p v-else-if="listeHatasi" role="alert">{{ listeHatasi }}</p>
        <template v-else>
          <p>Bu değerlendirmeyi hesabından görüntüleyebilir ve düzenleyebilirsin.</p>
          <DegerlendirmeFormu :mevcut="mevcutYorum" :kaydediliyor="gonderiliyor" @kaydet="yorumKaydet" />
          <p v-if="islemHatasi" role="alert">{{ islemHatasi }}</p>
          <p v-else-if="yorumKaydedildi" role="status">Değerlendirmen kaydedildi.</p>
          <NuxtLink to="/yorumlarim">Yorumlarım</NuxtLink>
        </template>
      </section>

      <section v-if="data?.benzerUrunler.length" class="urun-detay-benzer" aria-labelledby="benzer-urunler-baslik">
        <h2 id="benzer-urunler-baslik">Benzer ürünler</h2>
        <div class="benzer-urunler">
          <UrunKarti v-for="oneri in data.benzerUrunler" :key="oneri.id" :urun="oneri" baslik-etiketi="h3"
            :detay-adresi="urunDetayYolu(oneri.id)" koleksiyon-ozel
            hizli-inceleme @hizli-incele="arayuz.urunuIncele"
          favori-goster :favoride="favoriler.favoriIdleri.has(oneri.id)"
            @favori-degistir="favoriler.favoriyiDegistir" @sepete-ekle="sepetStore.sepeteEkle" />
        </div>
      </section>
    </template>
  </main>
</template>

<style scoped>
.urun-detay-sayfasi { max-width: 1240px; }
.urun-detay-yolu, .urun-detay-islemler, .urun-detay-secenekler {
  display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
}
.urun-detay-yolu { font-size: 13px; margin-bottom: 24px; }
.urun-detay-ust { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; gap: clamp(20px, 5vw, 56px); }
.urun-detay-bilgi h1 { margin: 4px 0 12px; font-size: clamp(22px, 3vw, 35px); }
.urun-detay-seri { color: #285a41; font-size: 14px; margin: 0; }
.urun-detay-kategoriler { display: flex; flex-wrap: wrap; column-gap: 24px; padding-left: 17px; }
.urun-detay-fiyat { font-size: 25px; font-weight: 700; }
.urun-detay-kampanya { padding: 10px 12px; border-radius: 4px; background: #e6f0e9; }
.urun-detay-dugmesi { border: 1px solid #618571; border-radius: 5px; padding: 8px 14px; color: #123c27; background-color: #fff; font: inherit; text-decoration: none; cursor: pointer; }
.urun-detay-dugmesi[aria-current='page'] { border-color: #014e2e; box-shadow: 0 0 0 1px #014e2e; }
.urun-detay-dugmesi--birincil { background: #174835; color: #fff; }
.urun-detay-dugmesi:disabled { opacity: .55; cursor: default; }
.urun-detay-islemler .sepet-adet-secici { margin: 0; }
.urun-detay-benzer, .urun-detay-degerlendirmeler { margin-top: 42px; }
.urun-detay-degerlendirmeler { scroll-margin-top: 120px; }
.benzer-urunler { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
@media (max-width: 700px) {
  .urun-detay-ust { grid-template-columns: 1fr; }
  .benzer-urunler { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
}
</style>
