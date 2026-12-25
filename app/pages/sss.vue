<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import Simge from '~/components/atoms/Simge.vue'
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'
import { useBilgiSayfasi } from '~/composables/useBilgiSayfasi'
import { sikSorulanBolumler } from '~/data/sik-sorulanlar'
import type { SikSorulan } from '~/types/bilgi'

const sayfa = useBilgiSayfasi('sss')
const seciliBolum = ref('')
const acikSoru = ref('')
const yanitlar = ref<HTMLElement | null>(null)
const bolum = computed(() => sikSorulanBolumler.find(({ id }) => id === seciliBolum.value))
const sorular = computed<readonly SikSorulan[]>(() => bolum.value?.sorular ?? [])
const oneCikanlar = sikSorulanBolumler.flatMap(({ id, sorular }) =>
  (sorular as readonly SikSorulan[]).filter(({ one }) => one).map(({ soru }) => ({ bolumId: id, soru })))

async function bolumAc(id: string, soru = '') {
  seciliBolum.value = id
  acikSoru.value = soru
  await nextTick()
  yanitlar.value?.scrollIntoView({ block: 'start' })
}
</script>

<template>
  <div>
    <main class="sss-sayfasi">
      <nav class="sss-yolu" aria-label="Sayfa yolu"><NuxtLink to="/">Anasayfa</NuxtLink><span aria-current="page">{{ sayfa.baslik }}</span></nav>
      <h1>Yardıma mı ihtiyacınız var?</h1>
      <div class="sss-duzeni">
        <ul class="sss-kartlari">
          <li v-for="kart in sikSorulanBolumler" :key="kart.id">
            <button type="button" :aria-pressed="seciliBolum === kart.id" @click="bolumAc(kart.id)"><Simge :ad="kart.simge" />{{ kart.ad }}</button>
          </li>
        </ul>
        <aside>
          <section class="bize-ulasin">
            <h2>BİZE ULAŞIN</h2>
            <NuxtLink to="/iletisim" aria-label="İletişim formu"><Simge ad="eposta" /></NuxtLink>
            <NuxtLink to="/magazalar" aria-label="Mağazalar"><Simge ad="konum" /></NuxtLink>
            <a href="tel:+908507551959" aria-label="Müşteri İletişim Merkezi, 0850 755 19 59"><Simge ad="telefon" /></a>
          </section>
          <section class="one-cikan-sorular">
            <h2>Sıkça sorulan soruların yanıtları</h2>
            <ul>
              <li v-for="{ bolumId, soru } in oneCikanlar" :key="soru"><button type="button" @click="bolumAc(bolumId, soru)">{{ soru }}</button></li>
            </ul>
          </section>
        </aside>
      </div>
      <section v-if="bolum" ref="yanitlar" class="sss-yanitlari" aria-live="polite">
        <h2>{{ bolum.ad }}</h2>
        <details v-for="{ soru, cevap, baglanti } in sorular" :key="soru" :open="acikSoru === soru || sorular.length === 1">
          <summary>{{ soru }}</summary>
          <p>{{ cevap }} <NuxtLink v-if="baglanti" :to="baglanti.yol">{{ baglanti.ad }}</NuxtLink></p>
        </details>
      </section>
    </main>
    <KesifVeAvantajlar :baglantilar="[]" :kesif-goster="false" tek-satir />
  </div>
</template>

<style scoped>
:global(body:has(.sss-sayfasi)) { background-color: #fff; }
.sss-sayfasi { width: min(1130px, calc(100% - 32px)); margin: 0 auto 60px; color: #000; font-family: Montserrat, Arial, sans-serif; font-size: 14px; }
.sss-yolu { display: flex; gap: 5px; padding: 12px 7px 18px; }
.sss-yolu a { color: inherit; text-decoration: none; }
.sss-yolu a::after { margin-left: 5px; content: '>'; }
h1 { margin: 0 0 28px; font-size: 23px; }
h1::before { display: block; width: 31px; height: 6px; margin-bottom: 10px; background: #014e2e; content: ''; }
button { font: inherit; cursor: pointer; }
.sss-duzeni { display: grid; grid-template-columns: minmax(0, 702px) minmax(0, 369px); justify-content: space-between; gap: 32px; }
.sss-kartlari { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 28px; margin: 10px 0 0 11px; padding: 0; list-style: none; }
.sss-kartlari button { display: grid; grid-template-rows: 110px 64px; justify-items: center; align-items: center; gap: 14px; width: 100%; height: 262px; padding: 40px 12px 20px; border: 1px solid #e2e2e2; background: #fff; color: #000; font-weight: 700; line-height: 2; }
.sss-kartlari button:is(:hover, [aria-pressed='true']) { border-color: #014e2e; }
.sss-kartlari svg { width: 104px; height: 104px; color: #6b4a34; }
.sss-kartlari :deep(path) { stroke-width: .8; }
aside { display: grid; align-content: start; gap: 21px; }
aside h2 { margin: 0; font-size: 15px; font-weight: 400; text-align: center; }
aside section { border: 1px solid #e2e2e2; }
.bize-ulasin { display: grid; grid-template-columns: repeat(3, 50px); justify-content: center; gap: 48px 44px; padding: 28px 16px 32px; }
.bize-ulasin h2 { grid-column: 1 / -1; }
.bize-ulasin a { color: #6b4a34; }
.bize-ulasin svg { width: 50px; height: 50px; }
.bize-ulasin :deep(path) { stroke-width: 1.1; }
.one-cikan-sorular { margin-inline: 30px; padding: 11px 12px 28px; }
.one-cikan-sorular ul { margin: 14px 0 0; padding-left: 16px; }
.one-cikan-sorular button { min-height: 24px; padding: 0; vertical-align: top; border: 0; background: none; color: #000; line-height: 1.2; text-align: left; }
.one-cikan-sorular button:hover { text-decoration: underline; }
.sss-yanitlari { margin: 44px 11px 0; scroll-margin-top: 150px; }
.sss-yanitlari h2 { font-size: 18px; }
details { border-bottom: 1px solid #ddd; }
summary { padding: 14px 0; font-weight: 600; cursor: pointer; }
details p { margin: 0 0 16px; line-height: 1.6; }
details a { color: #014e2e; }
@media (max-width: 900px) {
  .sss-duzeni { grid-template-columns: minmax(0, 1fr); }
  .sss-kartlari { grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; margin-inline: 0; }
  .sss-kartlari button { height: 220px; padding-top: 16px; font-size: 13px; line-height: 1.5; }
  .one-cikan-sorular { margin-inline: 0; }
}
</style>
