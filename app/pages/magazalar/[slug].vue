<script setup lang="ts">
import Simge from '~/components/atoms/Simge.vue'
import CalismaSaatleri from '~/components/molecules/CalismaSaatleri.vue'
import MagazaHaritasi from '~/components/molecules/MagazaHaritasi.vue'
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'
import { useBugun } from '~/composables/useBugun'
import { magazalar } from '~/data/magazalar'
import { yolTarifiAdresi } from '~/utils/magaza'

definePageMeta({ key: route => route.path })

const bugun = useBugun()
const slug = useRoute().params.slug
const magaza = magazalar.find(kayit => kayit.slug === slug)
if (!magaza) throw createError({ statusCode: 404, statusMessage: 'Magaza bulunamadi' })

const aciklama = magaza.ad + ' adresi, telefonu ve çalışma saatleri.'
useSeoMeta({ title: magaza.ad, description: aciklama, ogTitle: magaza.ad, ogDescription: aciklama })

const kampanyalar = [
  { gorsel: 'kampanya-makyaj', alt: 'Parfüm ve makyaj dahil tüm ürünlerde net %40 indirim', genislik: 410, yukseklik: 255 },
  { gorsel: 'kampanya-sac', alt: 'Saç bakımı dahil tüm ürünlerde net %40 indirim', genislik: 384, yukseklik: 255 },
  { gorsel: 'kampanya-cilt', alt: 'Cilt bakımı dahil tüm ürünlerde net %40 indirim', genislik: 410, yukseklik: 240 },
]
</script>

<template>
  <div class="magaza-sayfasi">
    <main>
      <nav class="sayfa-yolu" aria-label="Sayfa yolu"><NuxtLink to="/">Anasayfa</NuxtLink> &gt; <NuxtLink to="/magazalar">Tüm mağazalar</NuxtLink> &gt; <span aria-current="page">{{ magaza.ad }}</span></nav>
      <h1>Mağaza : <strong>{{ magaza.ad }}</strong></h1>
      <div class="magaza-icerigi">
        <div>
          <section class="magaza-karti">
            <img src="/images/magaza/magaza.webp" width="375" height="161" alt="Yves Rocher mağazası" />
            <h2>Adres :</h2>
            <div class="iletisim">
              <address>
                <span v-for="satir in magaza.adres" :key="satir">{{ satir }}</span>
                <span>{{ magaza.postaKodu }} {{ magaza.ilce }}</span>
              </address>
              <a :href="'tel:+9' + magaza.telefon.replaceAll(' ', '')"><Simge ad="telefon" />{{ magaza.telefon }}</a>
            </div>
            <div class="harita"><MagazaHaritasi :magaza="magaza" /></div>
            <a class="yol-tarifi" :href="yolTarifiAdresi(magaza)" target="_blank" rel="noopener">YOL TARİFİ</a>
            <CalismaSaatleri :saatler="magaza.saatler" :bugun="bugun" />
          </section>
          <section class="yr-kart">
            <img src="/images/magaza/yr-kart.webp" width="221" height="205" loading="lazy" alt="" />
            <div>
              <h2>YR KART HAKKINDA</h2>
              <NuxtLink to="/yr-club" class="avantajlar">Avantajları Keşfedin!</NuxtLink>
              <NuxtLink to="/yr-club">Daha fazlası için</NuxtLink>
            </div>
          </section>
        </div>
        <section class="magaza-kampanyalari">
          <NuxtLink to="/magazalar" class="baska-magaza">BAŞKA BİR MAĞAZA BUL</NuxtLink>
          <h2>MAĞAZAMIZDA GEÇERLİ OLAN KAMPANYALAR</h2>
          <img src="/images/magaza/kampanya.webp" width="818" height="325" alt="Tüm ürünlerde net %40 indirim" />
          <div>
            <img v-for="kampanya in kampanyalar" :key="kampanya.gorsel" :src="'/images/magaza/' + kampanya.gorsel + '.webp'" :width="kampanya.genislik" :height="kampanya.yukseklik" loading="lazy" :alt="kampanya.alt" />
          </div>
        </section>
      </div>
    </main>
    <KesifVeAvantajlar :baglantilar="[]" :kesif-goster="false" tek-satir />
  </div>
</template>

<style scoped>
.magaza-sayfasi { background: #fff; color: #000; font: 400 14px/1.35 Montserrat, Arial, sans-serif; }
main { width: min(1140px, calc(100% - 32px)); margin: 0 auto; padding-block: 12px 40px; }
.sayfa-yolu { margin-inline-start: 12px; font-size: 13px; }
.sayfa-yolu a { color: inherit; text-decoration: none; }
.sayfa-yolu a:hover { text-decoration: underline; }
h1 { margin: 42px 0 18px; font: 300 28px/1.2 Montserrat, Arial, sans-serif; }
h1 strong { font-weight: 700; }
.magaza-icerigi { display: grid; grid-template-columns: 373px minmax(0, 1fr); gap: 40px; }
.magaza-karti { padding: 20px 20px 36px; border-radius: 8px; box-shadow: 0 0 9px rgb(0 0 0 / 14%); }
.magaza-karti img, .magaza-kampanyalari img { display: block; width: 100%; height: auto; }
.magaza-karti h2 { margin: 21px 0 12px; font: 700 20px/1.2 Montserrat, Arial, sans-serif; }
.iletisim { display: flex; justify-content: space-between; gap: 12px; }
address { display: grid; max-width: 165px; font-size: 15px; font-style: normal; font-weight: 300; line-height: 17px; }
.iletisim a { display: flex; flex: none; align-items: center; gap: 4px; align-self: start; color: #000; font-size: 15px; text-decoration: none; }
.iletisim a svg { width: 16px; height: 16px; }
.harita { height: 230px; margin-block: 26px 12px; }
.yol-tarifi { display: block; margin-block-end: 24px; padding: 15px; border: 1px solid #000; border-radius: 8px; color: #000; font-size: 15px; text-align: center; text-decoration: none; }
.yol-tarifi:hover { background: #dfede0; }
.yr-kart { display: flex; justify-content: space-between; height: 182px; margin-block-start: 20px; background: linear-gradient(90deg, #859500 87.5%, #879322 87.5%); }
.yr-kart img { width: 196px; height: 182px; }
.yr-kart div { display: grid; justify-items: end; align-content: center; gap: 18px; padding-inline-end: 10px; text-align: end; }
.yr-kart h2 { max-width: 110px; margin: 0; color: #fff; font: 400 18px/20px Montserrat, Arial, sans-serif; }
.yr-kart a { color: #fff; font-weight: 700; }
.yr-kart .avantajlar { padding: 6px 5px; background: #e2d7c9; color: #5a4a35; text-decoration: none; }
.yr-kart .avantajlar:hover { background: #5a4a35; color: #fff; text-decoration: underline; }
.baska-magaza { display: block; color: #000; line-height: 17px; text-align: end; text-underline-offset: 3px; }
.magaza-kampanyalari h2 { margin: 0 0 20px; font: 700 24px/1.25 Montserrat, Arial, sans-serif; }
.magaza-kampanyalari > div { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 24px; margin-block-start: 50px; }
@media (max-width: 1000px) {
  .magaza-icerigi { grid-template-columns: minmax(0, 1fr); }
  .magaza-kampanyalari > div { gap: 20px 12px; margin-block-start: 20px; }
}
</style>
