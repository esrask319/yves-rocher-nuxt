<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'
import UrunKarsilastirma from '~/components/organisms/UrunKarsilastirma.vue'
import { hediyeAsistani } from '~/data/hediye-asistani'
import { sacDanismani, sacDanismaniSayfalari } from '~/data/sac-danismani'
import { useSepetStore } from '~/stores/sepet'
import type { Danisman, DanismanYaniti } from '~/types/danisman'
import type { KatalogKarti, KatalogYaniti, UrunDetayYaniti } from '~/types/katalog'
import { urunDetayYolu } from '~/utils/katalog-yollari'
import { urunBilgisiListesi, yuvarlakFiyat } from '~/utils/urun-bilgisi'

const route = useRoute()
/** Saç sayfalarında saç danışmanı, diğer sayfalarda hediye asistanı görünür. */
const danisman = computed<Danisman>(() => sacDanismaniSayfalari.has(route.path.replace(/\/$/, '')) ? sacDanismani : hediyeAsistani)
const sepet = useSepetStore()
const gizli = ref(false)
const kartAcik = ref(false)
const pencereAcik = ref(false)
const yanitlar = ref<DanismanYaniti[]>([])
const oneriler = ref<KatalogKarti[]>([])
const durum = ref<'hazir' | 'yukleniyor' | 'hata'>('hazir')
const aktifOneri = ref(0)
const karsilastiriliyor = ref(false)
/** İşaretlenen yanıtlar, sonraki soruya geçmeden önce kısa süre renkli kalır. */
const secilenler = ref<string[]>([])
const geciliyor = ref(false)
const mesaj = ref('')
let istekSirasi = 0
let gecisZamanlayicisi: ReturnType<typeof setTimeout> | undefined

const aktifSoru = computed(() => {
  const son = yanitlar.value.at(-1)
  const id = son ? son.secenek.sonraki ?? son.soru.sonraki : danisman.value.ilkSoru
  return id ? danisman.value.sorular[id] : undefined
})
const ilerleme = computed(() => Math.min(100, 6 + yanitlar.value.length * danisman.value.adimYuzdesi))
const oneri = computed(() => oneriler.value[aktifOneri.value])
const indirim = computed(() => {
  const onceki = oneri.value?.fiyatKarsilastirmasi?.oncekiFiyat
  return onceki && oneri.value?.fiyat != null ? Math.round((1 - oneri.value.fiyat / onceki) * 100) : 0
})

const gerekce = computed(() => `Şu yanıtlarına göre önerildi: ${yanitlar.value.slice(-3).map(({ secenek }) => secenek.ad).join(' · ')}.`)

// Dokunmada parmak kalkınca da pointerleave gelir, kart yalnızca fareyle kapanmalı.
function fareyle(olay: PointerEvent, ac: boolean) {
  if (olay.pointerType === 'mouse') kartAcik.value = ac
}

function klavyeyleAc(olay: FocusEvent) {
  if ((olay.target as HTMLElement).matches(':focus-visible')) kartAcik.value = true
}

function karta() {
  // Dokunmatik ekranda ilk dokunuş kartı, ikinci dokunuş soruları açar.
  if (!kartAcik.value) kartAcik.value = true
  else basla()
}

function secimiSifirla() {
  clearTimeout(gecisZamanlayicisi)
  secilenler.value = []
  geciliyor.value = false
}

function basla() {
  istekSirasi++
  secimiSifirla()
  yanitlar.value = []
  oneriler.value = []
  durum.value = 'hazir'
  karsilastiriliyor.value = false
  oneriSec(0)
  pencereAcik.value = true
}

function kapat() {
  istekSirasi++
  secimiSifirla()
  pencereAcik.value = false
  kartAcik.value = false
}

async function onerileriGetir() {
  const sira = ++istekSirasi
  durum.value = 'yukleniyor'
  try {
    const [yanitListesi] = await Promise.all([
      Promise.all(danisman.value.adresler(yanitlar.value).map(adres => $fetch<KatalogYaniti<KatalogKarti> | UrunDetayYaniti>(adres))),
      // Hazırlanıyor ekranı bir an görünüp kaybolmasın.
      new Promise(bitti => setTimeout(bitti, 1200)),
    ])
    if (sira !== istekSirasi) return
    const urunler = yanitListesi.flatMap(yanit => 'urunler' in yanit ? yanit.urunler
      : [{ ...yanit.urun, kartAciklamasi: yanit.urun.kartAciklamasi ?? yanit.renkler.find(({ id }) => id === yanit.urun.id)?.ad }])
    const benzersiz = [...new Map(urunler.map(urun => [urun.id, urun])).values()]
    oneriler.value = danisman.value.oner(benzersiz, yanitlar.value)
    durum.value = 'hazir'
  } catch {
    if (sira === istekSirasi) durum.value = 'hata'
  }
}

function yanitla() {
  const soru = aktifSoru.value
  if (!soru || !secilenler.value.length) return
  const secimler = soru.secenekler.filter(({ ad }) => secilenler.value.includes(ad))
  const secenek = secimler.length === 1 ? secimler[0]! : {
    ad: secimler.map(({ ad }) => ad).join(', '),
    urunler: secimler.flatMap(({ urunler }) => urunler ?? []),
    kategoriler: secimler.flatMap(({ kategoriler }) => kategoriler ?? []),
  }
  yanitlar.value = [...yanitlar.value, { soru, secenek }]
  secimiSifirla()
  if (!aktifSoru.value) onerileriGetir()
}

function devamEt() {
  geciliyor.value = true
  gecisZamanlayicisi = setTimeout(yanitla, 1200)
}

function sec(ad: string) {
  const soru = aktifSoru.value
  if (!soru || geciliyor.value) return
  if (!soru.coklu) secilenler.value = [ad]
  else secilenler.value = secilenler.value.includes(ad) ? secilenler.value.filter(diger => diger !== ad) : [...secilenler.value, ad]
  if (!soru.coklu || secilenler.value.length === soru.secenekler.length) devamEt()
}

function geriAl() {
  secimiSifirla()
  yanitlar.value = yanitlar.value.slice(0, -1)
}

watch(danisman, () => {
  kapat()
  gizli.value = false
})
onBeforeUnmount(secimiSifirla)

function oneriSec(sira: number) {
  aktifOneri.value = sira
  mesaj.value = ''
}

async function sepeteEkle() {
  if (!oneri.value) return
  // Pencere kapanınca mini sepet açılır.
  if (await sepet.sepeteEkle(oneri.value)) kapat()
  else mesaj.value = 'Ürün sepete eklenemedi.'
}

async function paylas() {
  if (!oneri.value) return
  const url = location.origin + urunDetayYolu(oneri.value.id)
  try {
    if (navigator.share) await navigator.share({ title: oneri.value.ad, url })
    else {
      await navigator.clipboard.writeText(url)
      mesaj.value = 'Ürün bağlantısı kopyalandı.'
    }
  } catch (hata) {
    if ((hata as DOMException).name !== 'AbortError') mesaj.value = 'Bağlantı paylaşılamadı.'
  }
}
</script>

<template>
  <aside v-if="!gizli" class="urun-danismani" :class="'danisman--' + danisman.tema" :aria-label="danisman.ad"
    @pointerenter="fareyle($event, true)" @pointerleave="fareyle($event, false)" @focusin="klavyeyleAc" @focusout="kartAcik = false">
    <div class="danisman-karti" :class="{ 'danisman-karti--acik': kartAcik }">
      <button type="button" class="danisman-baslat" aria-haspopup="dialog" @click="karta">
        <span class="danisman-adi">{{ danisman.ad }}</span>
        <img :src="danisman.kartGorseli" :alt="danisman.kartAciklamasi" width="240" height="120" />
        <span class="danisman-cagri">{{ danisman.cagri }}</span>
      </button>
      <button type="button" class="danisman-gizle" :aria-label="danisman.ad + ' kartını gizle'" @click="gizli = true">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
      </button>
    </div>
  </aside>

  <PanelPenceresi v-if="pencereAcik" class="danisman-penceresi" :class="'danisman--' + danisman.tema" :baslik="danisman.ad" @kapat="kapat">
    <div v-if="aktifSoru" class="danisman-duzeni">
      <img :key="aktifSoru.gorsel" class="danisman-gorseli" :src="aktifSoru.gorsel" alt="" />
      <div class="danisman-icerigi">
        <div class="danisman-orta" aria-live="polite">
          <h3>{{ aktifSoru.metin }}</h3>
          <div v-if="aktifSoru.coklu" class="danisman-coklu">
            <p>Aşağıdaki seçenekler arasında birden fazla seçim yapabilirsiniz.</p>
            <button type="button" :disabled="!secilenler.length || geciliyor" @click="devamEt">Devam</button>
          </div>
          <ul>
            <li v-for="secenek in aktifSoru.secenekler" :key="aktifSoru.id + secenek.ad">
              <button type="button" class="danisman-secenegi" :class="{ secili: secilenler.includes(secenek.ad) }"
                :aria-pressed="secilenler.includes(secenek.ad)" @click="sec(secenek.ad)">{{ secenek.ad }}</button>
            </li>
          </ul>
        </div>
        <div class="danisman-alt">
          <button v-if="yanitlar.length" type="button" class="danisman-kucuk-dugme" @click="geriAl"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4 3 8l4 4M3 8h9a4 4 0 0 1 0 8h-2" /></svg>Geri Al</button>
          <div class="danisman-ilerleme" role="progressbar" aria-label="Test ilerlemesi" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="Math.round(ilerleme)">
            <span :style="{ width: ilerleme + '%' }" />
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="durum !== 'hazir' || !oneri" class="danisman-durumu" role="status">
      <template v-if="durum === 'yukleniyor'">
        <h3>Kişiselleştirilmiş sonuçlarınızı hazırlıyoruz...</h3>
        <span class="danisman-hazirlaniyor" aria-hidden="true" />
      </template>
      <template v-else>
        <h3>{{ durum === 'hata' ? 'Öneriler şu anda yüklenemiyor.' : 'Yanıtlarınıza uygun ürün bulunamadı.' }}</h3>
        <div class="danisman-alt">
          <button v-if="durum === 'hata'" type="button" class="danisman-kucuk-dugme" @click="onerileriGetir">Tekrar dene</button>
          <button type="button" class="danisman-kucuk-dugme" @click="basla">Başa Dön</button>
        </div>
      </template>
    </div>

    <UrunKarsilastirma v-else-if="karsilastiriliyor" :urunler="oneriler" @incele="kapat" @basa-don="basla" @kapat="karsilastiriliyor = false" />

    <div v-else class="danisman-duzeni">
      <img :key="oneri.id" class="danisman-gorseli danisman-gorseli--urun" :src="oneri.gorsel" :alt="oneri.ad" />
      <div class="danisman-icerigi danisman-icerigi--oneri">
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
        <h3>{{ oneri.kartAdi ?? oneri.ad }}</h3>
        <p class="danisman-fiyati">
          <strong>{{ yuvarlakFiyat(oneri.fiyat) }}</strong>
          <template v-if="indirim"><del>{{ yuvarlakFiyat(oneri.fiyatKarsilastirmasi?.oncekiFiyat) }}</del><span>-%{{ indirim }}</span></template>
        </p>
        <div class="danisman-eylemleri">
          <NuxtLink :to="urunDetayYolu(oneri.id)" @click="kapat">Ürünü İncele</NuxtLink>
          <button type="button" :disabled="!sepet.eklenebilir(oneri)" @click="sepeteEkle">Sepete Ekle</button>
        </div>
        <p class="danisman-gerekcesi">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4c.9 5 2.500 6.600 7.500 7.500-5 .9-6.600 2.500-7.500 7.500-.9-5-2.500-6.600-7.500-7.500C7.500 10.600 9.100 9 10 4ZM19 2c.4 2.200 1.100 2.900 3.300 3.300C20.100 5.700 19.400 6.400 19 8.600c-.4-2.200-1.100-2.900-3.300-3.300C17.900 4.900 18.600 4.200 19 2Z" /></svg>
          {{ gerekce }}
        </p>
        <p role="status" class="danisman-mesaji">{{ mesaj }}</p>
        <ul class="danisman-ozellikleri">
          <li v-for="bilgi in urunBilgisiListesi(oneri)" :key="bilgi.ad">
            <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" /><path d="m5.500 10.500 3 3 6-6.500" /></svg>{{ ['Ürün Tipi', 'Miktar'].includes(bilgi.ad) ? bilgi.deger : bilgi.ad + ': ' + bilgi.deger }}
          </li>
        </ul>
        <div class="danisman-alt">
          <button type="button" class="danisman-kucuk-dugme" @click="basla"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10a6 6 0 1 0 2-4.500L4 7.500M4 3v4.500h4.500" /></svg>Başa Dön</button>
          <button v-if="oneriler.length > 1" type="button" class="danisman-kucuk-dugme" @click="karsilastiriliyor = true"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 16 16 4M11 4h5v5M3 4l4.500 4M12 12l4 4M11 16h5v-5" /></svg>Karşılaştır</button>
          <button type="button" class="danisman-kucuk-dugme" @click="paylas"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 9 13 6M7 11l6 3M7 10a2.200 2.200 0 1 1-4.400 0A2.200 2.200 0 0 1 7 10ZM17.400 5A2.200 2.200 0 1 1 13 5a2.200 2.200 0 0 1 4.400 0ZM17.400 15a2.200 2.200 0 1 1-4.400 0 2.200 2.200 0 0 1 4.400 0Z" /></svg>Paylaş</button>
        </div>
      </div>
    </div>
  </PanelPenceresi>
</template>

<style scoped>
.danisman--yesil { --danisman-kart: #073725; --danisman-ana: #0f3015; --danisman-baslik: #1f3f55; --danisman-yazi: #12321f; --danisman-secenek: #f2f4f2; --danisman-dugme: #e4eae5; --danisman-dugme-yazisi: #12321f; }
.danisman--yilbasi { --danisman-kart: #113f22; --danisman-ana: #c73539; --danisman-baslik: #5c0b3c; --danisman-yazi: #6b1a24; --danisman-secenek: #fbf2f1; --danisman-dugme: #fae9e9; --danisman-dugme-yazisi: #c73539; }
.urun-danismani { position: fixed; z-index: 10; inset-block-start: calc(50% - 120px); inset-inline-start: 0; width: 64px; height: 240px; font-family: Montserrat, Arial, sans-serif; }
.danisman-karti {
  position: absolute; inset: 0 auto auto 0; width: 240px; height: 240px; overflow: hidden;
  border-radius: 12px; background: var(--danisman-kart); box-shadow: 0 8px 20px rgb(0 0 0 / 10%);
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

.danisman-penceresi { --pencere-genisligi: 960px; width: min(100%, 960px); max-width: 960px; overflow: hidden; border: 0; border-radius: 36px; box-shadow: 0 4px 15px rgb(0 0 0 / 20%); font-family: Montserrat, Arial, sans-serif; }
.danisman-penceresi::backdrop { background: rgb(0 0 0 / 50%); }
.danisman-penceresi :deep(.pencere-govdesi) { padding: 0; }
.danisman-penceresi :deep(.pencere-basligi) { position: absolute; z-index: 1; inset: 16px 12px auto auto; margin: 0; }
.danisman-penceresi :deep(.pencere-basligi h2) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.danisman-penceresi :deep(.pencere-basligi button) { border: 0; background: transparent; color: #8a8f8c; }
.danisman-duzeni { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); height: min(640px, calc(100dvh - 40px)); }
.danisman-gorseli { width: 100%; height: 100%; min-height: 0; object-fit: cover; }
.danisman-gorseli--urun { object-fit: contain; }
.danisman-icerigi { display: flex; min-height: 0; flex-direction: column; overflow-y: auto; padding: 24px 32px; }
.danisman-durumu { display: grid; height: min(640px, calc(100dvh - 40px)); padding: 24px; place-content: center; justify-items: center; text-align: center; }
.danisman-durumu h3 { margin: 0 0 16px; font-size: 23px; }
.danisman-penceresi .danisman-durumu .danisman-alt { margin: 0; gap: 12px; }
.danisman-hazirlaniyor { width: min(290px, 80%); height: 13px; overflow: hidden; border-radius: 7px; background: #e9eaeb; }
.danisman-hazirlaniyor::before { display: block; height: 100%; border-radius: inherit; background: var(--danisman-ana); animation: hazirlaniyor 1.2s ease-out both; content: ''; }
@keyframes hazirlaniyor { from { width: 0; } to { width: 100%; } }
.danisman-orta { margin-block: auto; padding-block-start: 56px; }
.danisman-icerigi h3 { margin: 0 0 18px; color: var(--danisman-baslik); font-size: 23px; font-weight: 700; line-height: 1.22; }
.danisman-icerigi--oneri { padding: 16px 21px 16px 24px; }
.danisman-icerigi--oneri h3 { margin-bottom: 8px; color: #000; }
.danisman-icerigi ul { margin: 0; padding: 0; list-style: none; }
.danisman-orta li + li { margin-block-start: 16px; }
.danisman-secenegi { width: 100%; min-height: 43px; padding: 8px 24px; border: 0; border-radius: 7px; background: var(--danisman-secenek); color: var(--danisman-yazi); font: inherit; font-size: 15px; font-weight: 600; text-align: start; cursor: pointer; transition: background .35s, color .35s; }
.danisman-secenegi:is(:hover, :focus-visible) { box-shadow: 0 1px 8px rgb(0 0 0 / 22%); outline: none; }
.danisman-secenegi:focus-visible { outline: 2px solid #014e2e; }
.danisman-secenegi.secili { background: var(--danisman-ana); box-shadow: 0 2px 10px rgb(0 0 0 / 28%); color: #fff; }
.danisman-coklu { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 16px; padding: 10px 0; border-block: 1px solid #e6e6e6; }
.danisman-coklu p { max-width: 190px; margin: 0; color: #5f8a46; font-size: 14.5px; font-weight: 600; line-height: 1.75; }
.danisman-coklu button { min-width: 96px; min-height: 40px; border: 0; border-radius: 7px; background: var(--danisman-ana); color: #fff; font: inherit; font-weight: 600; cursor: pointer; }
.danisman-coklu button:disabled { background: #f4f4f4; color: #a3a3a3; cursor: default; }
.danisman-penceresi :deep(.danisman-alt) { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-height: 36px; margin-block-start: auto; padding-block-start: 16px; }
.danisman-penceresi :deep(.danisman-kucuk-dugme) { display: inline-flex; align-items: center; gap: 4px; min-height: 34px; padding: 5px 9px; border: 0; border-radius: 6px; background: var(--danisman-dugme); color: var(--danisman-dugme-yazisi); font: inherit; font-size: 13px; font-weight: 600; text-decoration: none; cursor: pointer; }
.danisman-penceresi :deep(.danisman-kucuk-dugme:hover) { filter: brightness(.95); }
.danisman-penceresi :deep(.danisman-kucuk-dugme:disabled) { opacity: .55; cursor: default; }
.danisman-penceresi :deep(.danisman-kucuk-dugme svg) { width: 18px; fill: none; stroke: currentcolor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.danisman-ilerleme { width: 216px; max-width: 50%; height: 12px; margin-inline: 18px auto; background: #f1f2f1; }
.danisman-ilerleme span { display: block; height: 100%; background: var(--danisman-ana); transition: width .3s; }
.danisman-oneri-ust { display: flex; align-items: center; justify-content: space-between; margin: 0 44px 18px 0; text-align: center; font-size: 13px; color: #12321f; }
.danisman-oneri-ust button { display: grid; width: 40px; height: 40px; place-items: center; border: 0; border-radius: 50%; background: #e6eff3; cursor: pointer; }
.danisman-oneri-ust button:disabled { opacity: .35; cursor: default; }
.danisman-oneri-ust svg { width: 16px; fill: none; stroke: #1f3f55; stroke-width: 2; }
.danisman-noktalari { display: flex; justify-content: center; gap: 8px; margin-block-start: 8px; }
.danisman-noktalari i { width: 8px; height: 8px; border-radius: 50%; background: #9bb0bd; }
.danisman-noktalari .aktif { background: #1f3f55; }
.danisman-icerigi .danisman-fiyati { display: flex; flex-wrap: wrap; align-items: baseline; gap: 12px; margin: 0 0 8px; }
.danisman-fiyati strong { color: var(--danisman-dugme-yazisi); font-size: 18px; }
.danisman-fiyati del { text-decoration: none; font-weight: 600; color: #6c7a84; font-size: 14px; }
.danisman-fiyati span { padding: 2px 6px; border-radius: 4px; background: var(--danisman-dugme); color: var(--danisman-dugme-yazisi); font-size: 13px; font-weight: 700; }
.danisman-eylemleri { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.danisman-eylemleri > * { display: grid; min-height: 40px; padding: 6px 8px; place-items: center; border: 0; border-radius: 6px; background: var(--danisman-ana); color: #fff; font: inherit; font-size: 16px; font-weight: 600; text-align: center; text-decoration: none; cursor: pointer; }
.danisman-eylemleri > button { background: #ededed; color: #52616c; }
.danisman-eylemleri > button:disabled { opacity: .6; cursor: default; }
.danisman-icerigi .danisman-gerekcesi { display: flex; align-items: flex-start; gap: 14px; margin: 8px 0; padding: 14px 16px; border: 1px solid #ececec; border-radius: 4px; color: #1d1d1d; font-size: 14px; line-height: 1.4; }
.danisman-gerekcesi svg { flex: none; width: 18px; fill: var(--danisman-ana); }
.danisman-mesaji:empty { display: none; }
.danisman-mesaji { margin: 8px 0; color: #014e2e; font-size: 13px; }
.danisman-icerigi .danisman-ozellikleri { display: flex; flex-wrap: wrap; gap: 8px 9px; padding: 6px 4px; color: var(--danisman-dugme-yazisi); font-size: 12.5px; font-weight: 700; }
.danisman-ozellikleri li { display: flex; align-items: center; gap: 4px; }
.danisman-ozellikleri svg { flex: none; width: 16px; }
.danisman-ozellikleri circle { fill: var(--danisman-ana); }
.danisman-ozellikleri path { fill: none; stroke: #fff; stroke-width: 1.6; stroke-linecap: round; }

@media (max-width: 760px) {
  /* Telefonda kapalı etiket daha dar ve kısa kalır, yazıların üstünü az kapatır. */
  .urun-danismani { inset-block: auto 16px; }
  .danisman-karti:not(.danisman-karti--acik) { transform: translate(-206px, 30px) rotate(90deg); }
  .danisman-karti:not(.danisman-karti--acik) .danisman-adi { flex-basis: 34px; padding-inline: 18px 8px; font-size: 13px; }
  .danisman-karti:not(.danisman-karti--acik) .danisman-gizle { height: 34px; }
  .danisman-duzeni { grid-template: minmax(120px, 30%) minmax(0, 1fr) / minmax(0, 1fr); }
  .danisman-icerigi { padding: 20px; }
  .danisman-orta { padding-block-start: 0; }
  .danisman-orta li + li { margin-block-start: 10px; }
  .danisman-icerigi h3 { font-size: 19px; }
  .danisman-oneri-ust { margin: 0 0 16px; }
  .danisman-penceresi :deep(.pencere-basligi button) { background: rgb(255 255 255 / 80%); }
}
@media (prefers-reduced-motion: reduce) {
  .danisman-karti { transition: none; }
  .danisman-hazirlaniyor::before { animation: none; }
}
</style>
