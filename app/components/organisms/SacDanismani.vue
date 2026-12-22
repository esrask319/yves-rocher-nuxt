<script setup lang="ts">
import { computed, ref } from 'vue'
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'
import { danismanGorseli, danismanOnerileri, danismanSorulari, ilkSoru, type DanismanYaniti } from '~/data/sac-danismani'
import { useSepetStore } from '~/stores/sepet'
import type { KatalogKarti, KatalogYaniti } from '~/types/katalog'
import { urunDetayYolu } from '~/utils/katalog-yollari'

const sepet = useSepetStore()
const gizli = ref(false)
const kartAcik = ref(false)
const pencereAcik = ref(false)
const yanitlar = ref<DanismanYaniti[]>([])
const urunler = ref<KatalogKarti[]>([])
const durum = ref<'hazir' | 'yukleniyor' | 'hata'>('hazir')
const aktifOneri = ref(0)
const sepetMesaji = ref('')

const aktifSoru = computed(() => {
  const son = yanitlar.value.at(-1)
  const id = son ? son.secenek.sonraki ?? son.soru.sonraki : ilkSoru
  return id ? danismanSorulari[id] : undefined
})
const ilerleme = computed(() => Math.min(100, 6 + yanitlar.value.length * 13.5))
const oneriler = computed(() => aktifSoru.value ? [] : danismanOnerileri(urunler.value, yanitlar.value))
const oneri = computed(() => oneriler.value[aktifOneri.value])
const indirim = computed(() => {
  const onceki = oneri.value?.fiyatKarsilastirmasi?.oncekiFiyat
  return onceki && oneri.value?.fiyat != null ? Math.round((1 - oneri.value.fiyat / onceki) * 100) : 0
})

function fareyleAc(olay: PointerEvent) {
  if (olay.pointerType === 'mouse') kartAcik.value = true
}

function klavyeyleAc(olay: FocusEvent) {
  if ((olay.target as HTMLElement).matches(':focus-visible')) kartAcik.value = true
}

function karta() {
  // Dokunmatik ekranda ilk dokunuş kartı, ikinci dokunuş soruları açar.
  if (!kartAcik.value) kartAcik.value = true
  else basla()
}

function basla() {
  yanitlar.value = []
  aktifOneri.value = 0
  sepetMesaji.value = ''
  pencereAcik.value = true
  if (!urunler.value.length) urunleriGetir()
}

function kapat() {
  pencereAcik.value = false
  kartAcik.value = false
}

async function urunleriGetir() {
  durum.value = 'yukleniyor'
  try {
    urunler.value = (await $fetch<KatalogYaniti<KatalogKarti>>('/api/kategoriler/sac/urunler', { query: { limit: 100 } })).urunler
    durum.value = 'hazir'
  } catch {
    durum.value = 'hata'
  }
}

function yanitla(secenek: DanismanYaniti['secenek']) {
  if (aktifSoru.value) yanitlar.value = [...yanitlar.value, { soru: aktifSoru.value, secenek }]
}

function oneriSec(sira: number) {
  aktifOneri.value = sira
  sepetMesaji.value = ''
}

async function sepeteEkle() {
  if (!oneri.value) return
  sepetMesaji.value = await sepet.sepeteEkle(oneri.value) ? 'Ürün sepete eklendi.' : 'Ürün sepete eklenemedi.'
}
</script>

<template>
  <aside v-if="!gizli" class="sac-danismani" aria-label="Saç Danışmanı"
    @pointerenter="fareyleAc" @pointerleave="kartAcik = false" @focusin="klavyeyleAc" @focusout="kartAcik = false">
    <div class="danisman-karti" :class="{ 'danisman-karti--acik': kartAcik }">
      <button type="button" class="danisman-baslat" aria-haspopup="dialog" @click="karta">
        <span class="danisman-adi">Saç Danışmanı</span>
        <img :src="danismanGorseli" alt="Saç rutininizi keşfedin" width="240" height="120" />
        <span class="danisman-cagri">HEMEN BAŞLA &gt;</span>
      </button>
      <button type="button" class="danisman-gizle" aria-label="Saç Danışmanı'nı gizle" @click="gizli = true">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
      </button>
    </div>
  </aside>

  <PanelPenceresi v-if="pencereAcik" class="danisman-penceresi" baslik="Saç Danışmanı" @kapat="kapat">
    <div v-if="aktifSoru" class="danisman-duzeni">
      <img :key="aktifSoru.gorsel" class="danisman-gorseli" :src="aktifSoru.gorsel" alt="" />
      <div class="danisman-icerigi">
        <div class="danisman-orta" aria-live="polite">
          <h3>{{ aktifSoru.metin }}</h3>
          <ul>
            <li v-for="secenek in aktifSoru.secenekler" :key="aktifSoru.id + secenek.ad">
              <button type="button" class="danisman-secenegi" @click="yanitla(secenek)">{{ secenek.ad }}</button>
            </li>
          </ul>
        </div>
        <div class="danisman-alt">
          <button v-if="yanitlar.length" type="button" class="danisman-kucuk-dugme" @click="yanitlar = yanitlar.slice(0, -1)">Geri Al</button>
          <div class="danisman-ilerleme" role="progressbar" aria-label="Test ilerlemesi" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="Math.round(ilerleme)">
            <span :style="{ width: ilerleme + '%' }" />
          </div>
        </div>
      </div>
    </div>

    <div v-else class="danisman-duzeni">
      <img v-if="oneri" :key="oneri.id" class="danisman-gorseli danisman-gorseli--urun" :src="oneri.gorsel" :alt="oneri.ad" />
      <div class="danisman-icerigi" :class="{ 'danisman-icerigi--tek': !oneri }">
        <template v-if="oneri">
          <div class="danisman-oneri-ust">
            <button type="button" aria-label="Önceki öneri" :disabled="aktifOneri === 0" @click="oneriSec(aktifOneri - 1)">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 4-6 6 6 6" /></svg>
            </button>
            <div>
              <strong>ÖNERİLERİMİZ</strong>
              <span class="danisman-noktalari" aria-hidden="true"><i v-for="(urun, sira) in oneriler" :key="urun.id" :class="{ aktif: sira === aktifOneri }" /></span>
              <span class="sr-only" role="status">{{ aktifOneri + 1 }} / {{ oneriler.length }}</span>
            </div>
            <button type="button" aria-label="Sonraki öneri" :disabled="aktifOneri === oneriler.length - 1" @click="oneriSec(aktifOneri + 1)">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m8 4 6 6-6 6" /></svg>
            </button>
          </div>
          <h3>{{ oneri.ad }}</h3>
          <p class="danisman-fiyati">
            <strong>{{ oneri.fiyat?.toFixed(2) }} TL</strong>
            <template v-if="indirim"><s>{{ oneri.fiyatKarsilastirmasi?.oncekiFiyat.toFixed(2) }} TL</s><span>-%{{ indirim }}</span></template>
          </p>
          <div class="danisman-eylemleri">
            <NuxtLink :to="urunDetayYolu(oneri.id)" @click="kapat">Ürünü İncele</NuxtLink>
            <button type="button" :disabled="!sepet.eklenebilir(oneri)" @click="sepeteEkle">Sepete Ekle</button>
          </div>
          <p role="status" class="danisman-sepet-mesaji">{{ sepetMesaji }}</p>
          <ul class="danisman-ozellikleri">
            <li v-if="oneri.ciltTipi">Uygun Saç Tipi: {{ oneri.ciltTipi }}</li>
            <li v-if="oneri.seri">Seri: {{ oneri.seri }}</li>
            <li v-if="oneri.miktar">{{ oneri.miktar }}</li>
          </ul>
        </template>
        <div v-else class="danisman-orta" role="status">
          <h3>{{ durum === 'yukleniyor' ? 'Önerileriniz hazırlanıyor…' : durum === 'hata' ? 'Öneriler şu anda yüklenemiyor.' : 'Yanıtlarınıza uygun ürün bulunamadı.' }}</h3>
          <button v-if="durum === 'hata'" type="button" class="danisman-kucuk-dugme" @click="urunleriGetir">Tekrar dene</button>
        </div>
        <div class="danisman-alt">
          <button type="button" class="danisman-kucuk-dugme" @click="basla">Başa Dön</button>
        </div>
      </div>
    </div>
  </PanelPenceresi>
</template>

<style scoped>
.sac-danismani { position: fixed; z-index: 10; inset-block-start: calc(50% - 120px); inset-inline-start: 0; width: 64px; height: 240px; font-family: Montserrat, Arial, sans-serif; }
.danisman-karti {
  position: absolute; inset: 0 auto auto 0; width: 240px; height: 240px; overflow: hidden;
  border-radius: 12px; background: #073725; box-shadow: 0 8px 20px rgb(0 0 0 / 10%);
  transform: translateX(-192px) rotate(90deg); transition: transform .5s ease-in-out;
}
.danisman-karti--acik { transform: translateX(16px); }
.danisman-baslat { display: flex; flex-direction: column; width: 100%; height: 100%; padding: 0; border: 0; background: transparent; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.danisman-adi { display: grid; flex: 0 0 48px; place-items: center; font-size: 16px; }
.danisman-baslat img { display: block; width: 240px; height: 120px; object-fit: cover; }
.danisman-cagri { display: grid; flex: 1; place-items: center; font-size: 20px; line-height: 1; }
.danisman-gizle { position: absolute; inset: 0 auto auto 0; width: 26px; height: 48px; padding: 0 2px; border: 0; background: transparent; cursor: pointer; }
.danisman-gizle svg { display: block; width: 18px; height: 18px; margin: auto; fill: none; stroke: #fff; stroke-width: 2; stroke-linecap: round; }
.danisman-baslat:focus-visible, .danisman-gizle:focus-visible { outline: 2px solid #fff; outline-offset: -4px; }

.danisman-penceresi { --pencere-genisligi: 960px; max-width: 960px; overflow: hidden; border: 0; border-radius: 28px; box-shadow: 0 4px 15px rgb(0 0 0 / 20%); font-family: Montserrat, Arial, sans-serif; }
.danisman-penceresi::backdrop { background: rgb(0 0 0 / 50%); }
.danisman-penceresi :deep(.pencere-govdesi) { padding: 0; }
.danisman-penceresi :deep(.pencere-basligi) { position: absolute; z-index: 1; inset: 16px 12px auto auto; margin: 0; }
.danisman-penceresi :deep(.pencere-basligi h2) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.danisman-penceresi :deep(.pencere-basligi button) { border: 0; background: transparent; color: #8a8f8c; }
.danisman-duzeni { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); height: min(640px, calc(100dvh - 40px)); }
.danisman-gorseli { width: 100%; height: 100%; min-height: 0; object-fit: cover; }
.danisman-gorseli--urun { object-fit: contain; }
.danisman-icerigi { display: flex; min-height: 0; flex-direction: column; overflow-y: auto; padding: 24px 32px; }
.danisman-icerigi--tek { grid-column: 1 / -1; }
.danisman-orta { margin-block: auto; padding-block-start: 32px; }
.danisman-icerigi h3 { margin: 0 0 18px; color: #1f3f55; font-size: 23px; font-weight: 700; line-height: 1.25; }
.danisman-icerigi ul { margin: 0; padding: 0; list-style: none; }
.danisman-orta li + li { margin-block-start: 16px; }
.danisman-secenegi { width: 100%; min-height: 48px; padding: 10px 24px; border: 0; border-radius: 6px; background: #f2f4f2; color: #12321f; font: inherit; font-size: 15px; font-weight: 600; text-align: start; cursor: pointer; }
.danisman-secenegi:is(:hover, :focus-visible) { box-shadow: 0 1px 8px rgb(0 0 0 / 22%); outline: none; }
.danisman-secenegi:focus-visible { outline: 2px solid #014e2e; }
.danisman-alt { display: flex; align-items: center; gap: 28px; min-height: 36px; margin-block-start: auto; padding-block-start: 16px; }
.danisman-kucuk-dugme { min-height: 34px; padding: 6px 12px; border: 0; border-radius: 6px; background: #e4eae5; color: #12321f; font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }
.danisman-ilerleme { width: 216px; max-width: 50%; height: 12px; margin-inline: auto; background: #f1f2f1; }
.danisman-alt > .danisman-kucuk-dugme + .danisman-ilerleme { margin-inline-start: 0; }
.danisman-ilerleme span { display: block; height: 100%; background: #0f3015; transition: width .3s; }
.danisman-oneri-ust { display: flex; align-items: center; justify-content: space-between; margin: -8px 40px 24px 0; text-align: center; font-size: 13px; color: #12321f; }
.danisman-oneri-ust button { display: grid; width: 40px; height: 40px; place-items: center; border: 0; border-radius: 50%; background: #e6eff3; cursor: pointer; }
.danisman-oneri-ust button:disabled { opacity: .35; cursor: default; }
.danisman-oneri-ust svg { width: 16px; fill: none; stroke: #1f3f55; stroke-width: 2; }
.danisman-noktalari { display: flex; justify-content: center; gap: 8px; margin-block-start: 8px; }
.danisman-noktalari i { width: 8px; height: 8px; border-radius: 50%; background: #9bb0bd; }
.danisman-noktalari .aktif { background: #1f3f55; }
.danisman-icerigi .danisman-fiyati { display: flex; flex-wrap: wrap; align-items: baseline; gap: 12px; margin: 0 0 12px; }
.danisman-fiyati strong { font-size: 18px; }
.danisman-fiyati s { color: #6c7a84; font-size: 14px; }
.danisman-fiyati span { padding: 2px 6px; border-radius: 4px; background: #e4eae5; font-size: 13px; font-weight: 700; }
.danisman-eylemleri { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.danisman-eylemleri > * { display: grid; min-height: 40px; padding: 6px 8px; place-items: center; border: 0; border-radius: 6px; background: #0f3015; color: #fff; font: inherit; font-weight: 700; text-align: center; text-decoration: none; cursor: pointer; }
.danisman-eylemleri > button { background: #cbcbcb; color: #111; }
.danisman-eylemleri > button:disabled { opacity: .6; cursor: default; }
.danisman-sepet-mesaji { min-height: 18px; margin: 10px 0; color: #014e2e; font-size: 13px; }
.danisman-ozellikleri { display: grid; gap: 8px; color: #12321f; font-size: 13px; font-weight: 600; }
.danisman-ozellikleri li::before { margin-inline-end: 6px; color: #014e2e; content: '✓'; }

@media (max-width: 760px) {
  .danisman-duzeni { grid-template: minmax(120px, 30%) minmax(0, 1fr) / minmax(0, 1fr); }
  .danisman-icerigi { padding: 20px; }
  .danisman-orta { padding-block-start: 0; }
  .danisman-orta li + li { margin-block-start: 10px; }
  .danisman-icerigi h3 { font-size: 19px; }
  .danisman-oneri-ust { margin: 0 0 16px; }
  .danisman-penceresi :deep(.pencere-basligi button) { background: rgb(255 255 255 / 80%); }
}
@media (prefers-reduced-motion: reduce) { .danisman-karti { transition: none; } }
</style>
