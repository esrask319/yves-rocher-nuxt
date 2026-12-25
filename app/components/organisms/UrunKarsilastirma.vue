<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import type { KatalogKarti } from '~/types/katalog'
import { urunDetayYolu } from '~/utils/katalog-yollari'
import { urunBilgisiSatirlari, yuvarlakFiyat } from '~/utils/urun-bilgisi'

const props = defineProps<{ urunler: KatalogKarti[] }>()
const emit = defineEmits<{ incele: [], 'basa-don': [], kapat: [] }>()

const secilenler = ref<string[]>([])
const durum = ref<'secim' | 'yukleniyor' | 'tablo'>('secim')
let zamanlayici: ReturnType<typeof setTimeout> | undefined

const karsilastirilanlar = computed(() => props.urunler.filter(({ id }) => secilenler.value.includes(id)))
const satirlar = computed(() => [
  { ad: 'Fiyat', degerler: karsilastirilanlar.value.map(({ fiyat }) => yuvarlakFiyat(fiyat)) },
  ...urunBilgisiSatirlari(karsilastirilanlar.value),
])
/** Yalnızca iki üründe farklı olan bilgilerden kısa bir yönlendirme oluşturur. */
const rehber = computed(() => karsilastirilanlar.value.map((urun, sira) => ({
  urun,
  farklar: satirlar.value
    .filter(({ degerler }) => degerler[0] !== degerler[1] && degerler[sira] !== '-')
    .map(({ ad, degerler }) => `${ad}: ${degerler[sira]}`)
    .slice(0, 3).join(', '),
})))
const kisaAd = (urun: KatalogKarti) => (urun.kartAdi ?? urun.ad).split(/ ?- /)[0]

function sec(id: string) {
  secilenler.value = secilenler.value.includes(id)
    ? secilenler.value.filter(diger => diger !== id)
    : [...secilenler.value, id].slice(-2)
}

function karsilastir() {
  durum.value = 'yukleniyor'
  zamanlayici = setTimeout(() => { durum.value = 'tablo' }, 1500)
}

onBeforeUnmount(() => clearTimeout(zamanlayici))
</script>

<template>
  <div class="karsilastirma-duzeni">
    <div v-if="durum === 'yukleniyor'" class="karsilastirma-bekleme" role="status">
      <span aria-hidden="true"><i /><i /><i /></span>
      <p>Lütfen bekleyin</p>
    </div>
    <div v-else :key="durum" class="karsilastirma">
      <template v-if="durum === 'secim'">
        <p class="secim-basligi">Karşılaştırmak için iki öğe seçin</p>
        <ul class="secim-listesi">
          <li v-for="urun in urunler" :key="urun.id">
            <button type="button" :aria-pressed="secilenler.includes(urun.id)" @click="sec(urun.id)">
              <img :src="urun.gorsel" alt="" width="60" height="80" />
              <span><strong>{{ urun.kartAdi ?? urun.ad }}</strong>{{ yuvarlakFiyat(urun.fiyat) }}<small v-if="urun.kartAciklamasi">{{ urun.kartAciklamasi }}</small></span>
            </button>
          </li>
        </ul>
      </template>
      <template v-else>
        <h3>Karşılaştırma Rehberi</h3>
        <ul class="rehber">
          <li v-for="{ urun, farklar } in rehber" :key="urun.id">
            <strong>{{ kisaAd(urun) }}:</strong>
            {{ farklar ? `${farklar}. Bu özellikleri arıyorsan bu ürünü seçebilirsin.` : 'İki ürünün kayıtlı özellikleri aynı.' }}
          </li>
        </ul>
        <h3>Karşılaştırma Tablosu</h3>
        <div class="tablo-cercevesi">
          <table>
            <thead>
              <tr>
                <th scope="col">Özellik</th>
                <th v-for="urun in karsilastirilanlar" :key="urun.id" scope="col"><img :src="urun.gorsel" alt="" width="100" height="116" />{{ kisaAd(urun) }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="{ ad, degerler } in satirlar" :key="ad">
                <th scope="row">{{ ad }}</th>
                <td v-for="(deger, sira) in degerler" :key="sira">{{ deger }}</td>
              </tr>
              <tr>
                <td />
                <td v-for="urun in karsilastirilanlar" :key="urun.id">
                  <NuxtLink class="danisman-kucuk-dugme" :to="urunDetayYolu(urun.id)" :aria-label="kisaAd(urun) + ' ürününü satın al'" @click="emit('incele')">Satın Al</NuxtLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
    </div>

    <div class="danisman-alt">
      <button type="button" class="danisman-kucuk-dugme" @click="emit('basa-don')"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10a6 6 0 1 0 2-4.500L4 7.500M4 3v4.500h4.500" /></svg>Başa Dön</button>
      <button v-if="durum === 'tablo'" type="button" class="danisman-kucuk-dugme" @click="durum = 'secim'"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 5-5 5 5 5" /></svg>Geri</button>
      <button v-else type="button" class="danisman-kucuk-dugme" :disabled="secilenler.length < 2 || durum === 'yukleniyor'" @click="karsilastir"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 16 16 4M11 4h5v5M3 4l4.500 4M12 12l4 4M11 16h5v-5" /></svg>Karşılaştır</button>
      <button type="button" class="danisman-kucuk-dugme" @click="emit('kapat')"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16" /></svg>Kapat</button>
    </div>
  </div>
</template>

<style scoped>
.karsilastirma-duzeni { display: grid; grid-template-rows: minmax(0, 1fr) auto; height: min(640px, calc(100dvh - 40px)); color: #26323b; font-size: 14px; }
.karsilastirma { min-height: 0; overflow-y: auto; padding: 44px 48px 20px; }
.secim-basligi { margin: 0 0 22px; color: #000; font-size: 16px; }
ul { margin: 0; padding: 0; list-style: none; }
.secim-listesi { display: grid; gap: 22px; margin-inline: -16px; }
.secim-listesi button { display: flex; align-items: center; gap: 18px; width: 100%; padding: 16px; border: 2px solid transparent; border-radius: 18px; background: #fff; box-shadow: 0 2px 14px rgb(0 0 0 / 7%); color: #5b6b79; font: inherit; font-size: 15px; font-weight: 600; text-align: start; cursor: pointer; }
.secim-listesi button[aria-pressed='true'] { border-color: var(--danisman-ana); }
.secim-listesi img { flex: none; object-fit: contain; }
.secim-listesi span { display: grid; gap: 5px; }
.secim-listesi strong { color: #1f3f55; font-size: 15px; font-weight: 600; }
.secim-listesi small { font-size: 12px; font-weight: 500; }
.karsilastirma-bekleme { display: grid; place-content: center; justify-items: center; gap: 14px; font-size: 16px; }
.karsilastirma-bekleme p { margin: 0; }
.karsilastirma-bekleme span { display: flex; gap: 8px; }
.karsilastirma-bekleme i { width: 12px; height: 12px; border-radius: 50%; background: var(--danisman-ana); animation: bekle .5s infinite alternate; }
.karsilastirma-bekleme i:nth-child(2) { animation-delay: .15s; }
.karsilastirma-bekleme i:nth-child(3) { animation-delay: .3s; }
@keyframes bekle { from { opacity: .3; transform: translateY(3px); } to { transform: translateY(-3px); } }
h3 { margin: 0 0 10px; color: #1f3f55; font-size: 16px; }
.rehber { display: grid; gap: 10px; margin-bottom: 26px; padding-inline-start: 18px; list-style: disc; line-height: 1.45; }
.tablo-cercevesi { overflow: hidden; border: 1px solid #ccc; border-radius: 14px; }
table { width: 100%; border-collapse: collapse; table-layout: fixed; }
tr + tr, tbody { border-top: 1px solid #ccc; }
th, td { padding: 12px 16px; text-align: start; vertical-align: middle; }
th { color: #1f3f55; font-size: 13.5px; }
thead th { vertical-align: bottom; }
thead img { display: block; margin-bottom: 6px; object-fit: contain; }
tr > :first-child { width: 30%; }
.karsilastirma-duzeni > .danisman-alt { margin: 0; padding: 12px 32px 16px; }
@media (max-width: 760px) {
  .karsilastirma { padding: 44px 24px 16px; }
  th, td { padding: 10px 8px; font-size: 13px; }
}
@media (prefers-reduced-motion: reduce) { .karsilastirma-bekleme i { animation: none; } }
</style>
