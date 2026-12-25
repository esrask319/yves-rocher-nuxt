<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import CalismaSaatleri from '~/components/molecules/CalismaSaatleri.vue'
import MagazaHaritasi from '~/components/molecules/MagazaHaritasi.vue'
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'
import Simge from '~/components/atoms/Simge.vue'
import { useBugun } from '~/composables/useBugun'
import { magazalar } from '~/data/magazalar'
import { magazaAra, manisaAramasiMi } from '~/utils/magaza'

const baslik = 'Size en yakın Yves Rocher mağazaları'
const aciklama = 'Şehir, posta kodu ya da ilçe adıyla mağaza ara.'
useSeoMeta({ title: baslik, description: aciklama, ogTitle: baslik, ogDescription: aciklama })

const route = useRoute()
const bugun = useBugun()
const aranan = computed(() => typeof route.query.ara === 'string' ? route.query.ara.trim().slice(0, 80) : '')
const tumu = computed(() => route.query.tumu === '1')
const metin = ref(aranan.value)
const sonuclar = computed(() => aranan.value ? magazaAra(magazalar, aranan.value) : tumu.value ? magazalar : [])
const uzaklikGoster = computed(() => manisaAramasiMi(aranan.value))
const seciliSlug = ref(sonuclar.value[0]?.slug)
const panelAcik = ref(true)
const secili = computed(() => sonuclar.value.find(magaza => magaza.slug === seciliSlug.value))

watch([aranan, sonuclar], () => {
  metin.value = aranan.value
  seciliSlug.value = sonuclar.value[0]?.slug
  panelAcik.value = true
})

function ara() {
  const ara = metin.value.trim()
  return navigateTo({ path: '/magazalar', query: ara ? { ara } : {} })
}

function sec(slug: string) {
  seciliSlug.value = slug
  panelAcik.value = true
}
</script>

<template>
  <div class="magaza-sayfasi">
    <main>
      <nav class="sayfa-yolu" aria-label="Sayfa yolu"><NuxtLink to="/">Anasayfa</NuxtLink> &gt; <span aria-current="page">Tüm mağazalar</span></nav>
      <section class="magaza-arama">
        <div>
          <h1><strong>SİZE EN YAKIN<br />MAĞAZAMIZI</strong> <span>KEŞFEDİN!</span></h1>
          <p>Mağazalarımızda size özel kampanya ve ayrıcalıklardan yararlanabilir, ürünlerimizi deneyebilir ve güzellik uzmanlarımızdan anında destek alabilirsiniz.</p>
          <form role="search" @submit.prevent="ara">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5.5 5.5" /></svg>
            <input v-model="metin" type="text" maxlength="80" aria-label="Şehir, posta kodu ya da ilçe adı" placeholder="ŞEHİR, POSTA KODU YA DA İLÇE ADI GİRİNİZ" />
            <button type="button" class="temizle" aria-label="Aramayı temizle" @click="metin = ''"><Simge ad="kapat" /></button>
            <button type="submit">ARA</button>
          </form>
          <NuxtLink :to="{ path: '/magazalar', query: { tumu: 1 } }" class="tum-magazalar">TÜRKİYE'DEKİ TÜM MAĞAZALAR</NuxtLink>
        </div>
        <img src="/images/magaza/vitrin.webp" width="641" height="379" alt="Yves Rocher mağazasının girişi" />
      </section>

      <section v-if="aranan || tumu" class="magaza-sonuclari">
        <p role="status">Arama Sonucu: <strong>{{ sonuclar.length }} mağaza bulundu</strong></p>
        <div v-if="secili" class="sonuc-alani">
          <ul>
            <li v-for="(magaza, sira) in sonuclar" :key="magaza.slug" :class="{ secili: magaza.slug === seciliSlug }">
              <button type="button" :aria-pressed="magaza.slug === seciliSlug" @click="sec(magaza.slug)">
                <span class="isaret">
                  <svg viewBox="0 0 24 30" aria-hidden="true"><path d="M12 0a12 12 0 0 0-12 12c0 7 12 18 12 18s12-11 12-18A12 12 0 0 0 12 0Z" /><circle cx="12" cy="12" r="7.5" /><text x="12" y="16" text-anchor="middle">{{ sira + 1 }}</text></svg>
                  <span v-if="uzaklikGoster && magaza.manisaUzakligi">{{ magaza.manisaUzakligi.toLocaleString('tr-TR', { minimumFractionDigits: 2 }) }} km</span>
                </span>
                <span class="bilgi">
                  <strong>{{ magaza.ad }}</strong>
                  <span v-for="satir in magaza.adres" :key="satir">{{ satir }}</span>
                  <span>{{ magaza.postaKodu }} {{ magaza.ilce }}</span>
                  <span>{{ magaza.telefon }}</span>
                </span>
              </button>
            </li>
          </ul>
          <div class="harita-alani">
            <MagazaHaritasi :magaza="secili" />
            <aside v-if="panelAcik" :aria-label="secili.ad + ' bilgileri'">
              <button type="button" class="kapat" aria-label="Mağaza bilgilerini kapat" @click="panelAcik = false"><Simge ad="kapat" /></button>
              <h2>{{ secili.ad }}</h2>
              <NuxtLink :to="'/magazalar/' + secili.slug">MAĞAZA SAYFASINA GİT</NuxtLink>
              <p v-if="secili.hizmet">{{ secili.hizmet }}</p>
              <CalismaSaatleri :saatler="secili.saatler" :bugun="bugun" />
            </aside>
          </div>
        </div>
      </section>
    </main>
    <KesifVeAvantajlar :baglantilar="[]" :kesif-goster="false" tek-satir />
  </div>
</template>

<style scoped>
.magaza-sayfasi { background: #fff; color: #000; font: 400 14px/1.35 Montserrat, Arial, sans-serif; }
main { width: min(1140px, calc(100% - 32px)); margin: 0 auto; padding-block-start: 12px; }
.sayfa-yolu { margin-inline-start: 12px; font-size: 13px; }
.sayfa-yolu a { color: inherit; text-decoration: none; }
.sayfa-yolu a:hover { text-decoration: underline; }
.magaza-arama { display: grid; grid-template-columns: 1fr 570px; gap: 22px; margin-block-start: 16px; padding-inline-start: 20px; }
.magaza-arama > img { display: block; width: 100%; height: auto; }
h1 { margin: 30px 0 0; font: 400 29px/32px Montserrat, Arial, sans-serif; }
.magaza-arama p { margin: 30px 0 0; font-size: 16px; font-weight: 300; line-height: 18px; }
form { display: flex; align-items: center; max-width: 476px; height: 50px; margin: 26px 0 26px; overflow: hidden; box-sizing: border-box; border: 1px solid #808080; border-radius: 8px; }
form svg { flex: none; width: 26px; height: 26px; margin-inline-start: 9px; fill: none; stroke: #333; stroke-width: 1.6; }
input { flex: 1; min-width: 0; height: 100%; padding: 0 6px; border: 0; background: none; color: #000; font: 700 14px/1 Montserrat, Arial, sans-serif; text-transform: uppercase; }
input::placeholder { color: #767676; font-weight: 400; }
form:focus-within { border-color: #014e2e; box-shadow: 0 0 0 1px #014e2e; }
input:focus { outline: 0; }
form button { height: 100%; padding: 0 20px; border: 0; background: #014e2e; color: #fff; font: 700 14px/1 Montserrat, Arial, sans-serif; cursor: pointer; }
form .temizle { display: grid; place-items: center; padding: 0 10px; background: none; color: #000; }
.temizle svg { width: 16px; height: 16px; margin: 0; stroke-width: 2.2; }
.tum-magazalar { color: #000; font-size: 13px; text-underline-offset: 3px; }
.magaza-sonuclari { margin-block-start: 22px; }
.magaza-sonuclari > p { margin: 0 0 22px; font-size: 16px; }
.sonuc-alani { display: grid; grid-template-columns: 462px 1fr; height: 576px; }
.sonuc-alani ul { margin: 0; padding: 0 26px 0 0; overflow-y: auto; list-style: none; }
.sonuc-alani li { border-block-end: 1px solid #ddd; }
.sonuc-alani li.secili { background: #f1faf2; }
.sonuc-alani li button { display: grid; grid-template-columns: 114px minmax(0, 225px); align-items: start; width: 100%; padding: 24px 0 32px; border: 0; background: none; color: #000; font: inherit; text-align: start; cursor: pointer; }
.isaret { display: grid; justify-items: center; gap: 22px; padding-block-start: 14px; font-size: 13px; }
.isaret svg { width: 24px; height: 30px; fill: #014e2e; }
.isaret circle { fill: #fff; }
.isaret text { font: 700 11px Montserrat, Arial, sans-serif; }
.secili .isaret { gap: 10px; padding-block-start: 1px; }
.secili .isaret svg { width: 44px; height: 55px; fill: #aaa; }
.bilgi { display: grid; gap: 5px; font-size: 15px; font-weight: 300; line-height: 17px; }
.bilgi strong { font-size: 20px; font-weight: 700; line-height: 23px; }
.sonuc-alani li button:hover strong { text-decoration: underline; }
.harita-alani { position: relative; }
aside { position: absolute; inset-block-start: 10px; inset-inline-start: 10px; width: 272px; max-height: calc(100% - 20px); padding: 20px 12px 24px; box-sizing: border-box; overflow-y: auto; border-radius: 8px; background: #fff; box-shadow: 0 6px 14px rgb(0 0 0 / 25%); }
aside h2 { margin: 0 20px 13px 0; font: 700 20px/23px Montserrat, Arial, sans-serif; }
aside > a { display: block; margin-block-end: 26px; padding: 16px 8px; border-radius: 8px; background: #014e2e; color: #fff; font-weight: 700; text-align: center; text-decoration: none; }
aside > p { margin: -13px 0 26px; padding-block: 12px; border-block: 1px solid #ddd; }
aside > a:hover { background: #003b22; }
.kapat { position: absolute; inset-block-start: 2px; inset-inline-end: 4px; display: grid; padding: 4px; border: 0; background: none; color: #000; cursor: pointer; }
@media (max-width: 1000px) {
  .magaza-arama { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 58px; margin-inline-end: -16px; padding-inline-start: 5px; }
  .magaza-arama p { color: #333; }
  h1 { margin-block-start: 22px; }
  h1 span { display: block; }
  .tum-magazalar { display: inline-block; margin-block-end: 32px; }
  .sonuc-alani { grid-template-columns: minmax(0, 1fr); height: auto; }
  .sonuc-alani ul { max-height: 480px; padding: 0; }
  .sonuc-alani li button { grid-template-columns: 96px minmax(0, 1fr); }
  .harita-alani { height: 560px; }
}
@media (max-width: 640px) {
  .magaza-arama { grid-template-columns: minmax(0, 1fr); gap: 22px; margin-inline-end: 0; padding: 0; }
}
</style>
