<script setup lang="ts">
import type { MarkaSayfasiIcerigi } from '~/types/marka'

defineProps<{ sayfa: MarkaSayfasiIcerigi }>()
</script>

<template>
  <main class="marka-sayfasi" :class="{ 'marka-sayfasi--odul': sayfa.afis }">
    <header v-if="sayfa.afis" class="marka-afis">
      <h1 class="gorunmez">{{ sayfa.baslik.join(' ') }}</h1>
      <img :src="sayfa.afis" :alt="sayfa.baslik.join(' ')" width="1651" height="839">
      <img v-if="sayfa.afisLogosu" class="marka-afis-logosu" :src="sayfa.afisLogosu" alt="" width="674" height="210">
      <p v-if="sayfa.altBaslik">{{ sayfa.altBaslik }}</p>
    </header>
    <header v-else class="marka-ust" :class="{ 'marka-ust--solda': sayfa.solda }">
      <video v-if="sayfa.video" :src="sayfa.video" autoplay muted loop playsinline aria-hidden="true" />
      <img v-else-if="sayfa.gorsel" :src="sayfa.gorsel" alt="">
      <div class="marka-ust-yazi">
        <h1><em v-if="sayfa.baslik[0]">{{ sayfa.baslik[0] }}</em> <strong>{{ sayfa.baslik[1] }}</strong></h1>
        <p v-if="sayfa.altBaslik">{{ sayfa.altBaslik }}</p>
      </div>
    </header>

    <div class="marka-govde">
      <img v-for="(gorsel, sira) in sayfa.yanGorseller" :key="gorsel" class="marka-yan" :class="{ 'marka-yan--sag': sira === 1 }" :src="gorsel" alt="" loading="lazy">

      <section v-for="(bolum, index) in sayfa.bolumler" :key="index" class="marka-bolum" :class="[`marka-bolum--${bolum.tur}`, { 'marka-bolum--kucuk': bolum.kucuk }]">
        <video v-if="bolum.video" class="marka-bolum-video" :src="bolum.video" autoplay muted loop playsinline aria-hidden="true" />
        <img v-if="bolum.gorsel" class="marka-bolum-gorseli" :src="bolum.gorsel" alt="" loading="lazy">
        <h2 v-if="bolum.baslik[1]">{{ bolum.baslik[0] }} <em>{{ bolum.baslik[1] }}</em></h2>
        <h3 v-if="bolum.altBaslik" class="marka-donem">{{ bolum.altBaslik }}</h3>
        <div v-if="bolum.paragraflar" class="marka-metin">
          <p v-for="paragraf in bolum.paragraflar" :key="paragraf">{{ paragraf }}</p>
        </div>

        <ol v-if="bolum.tur === 'tarih'" class="marka-tarih">
          <li v-for="kart in bolum.kartlar" :key="kart.yil">
            <div class="marka-gorselli">
              <img :src="kart.gorsel" alt="" loading="lazy">
              <h4><span>{{ kart.yil }}</span>{{ kart.baslik }}</h4>
            </div>
            <p><strong v-if="kart.altBaslik">{{ kart.altBaslik }}<br></strong>{{ kart.metin }}</p>
          </li>
        </ol>

        <ul v-else-if="bolum.tur === 'yatayKartlar'" class="marka-yatay">
          <li v-for="kart in bolum.kartlar" :key="kart.baslik">
            <div class="marka-gorselli">
              <img :src="kart.gorsel" alt="" loading="lazy">
              <h3>{{ kart.baslik }}</h3>
            </div>
            <p>{{ kart.metin }}</p>
          </li>
        </ul>

        <ul v-else-if="bolum.tur === 'dikeyKartlar'" class="marka-dikey">
          <li v-for="kart in bolum.kartlar" :key="kart.baslik" class="marka-gorselli" tabindex="0">
            <img :src="kart.gorsel" alt="" loading="lazy">
            <h3>{{ kart.baslik }}</h3>
            <p>{{ kart.metin }}</p>
          </li>
        </ul>

        <ol v-else-if="bolum.tur === 'hedefler'" class="marka-hedefler">
          <li v-for="(kart, sira) in bolum.kartlar" :key="kart.baslik">
            <img :src="kart.gorsel" alt="" loading="lazy">
            <div>
              <h3><em>hedef {{ sira + 1 }}</em>{{ kart.baslik }}</h3>
              <p>{{ kart.metin }}</p>
            </div>
          </li>
        </ol>

        <ul v-if="bolum.baglantilar" class="marka-baglantilar">
          <li v-for="baglanti in bolum.baglantilar" :key="baglanti.ad">
            <NuxtLink :to="baglanti.yol" target="_blank">
              <img v-if="baglanti.gorsel" :src="baglanti.gorsel" alt="" width="184" height="166" loading="lazy">
              {{ baglanti.ad }}
            </NuxtLink>
          </li>
        </ul>
      </section>

      <p v-if="sayfa.baglanti" class="marka-baglanti"><NuxtLink :to="sayfa.baglanti.yol" :target="sayfa.baglanti.yol.startsWith('/') ? undefined : '_blank'">{{ sayfa.baglanti.ad }}</NuxtLink></p>
    </div>
  </main>
</template>

<style scoped>
.marka-sayfasi { overflow: hidden; background: #fff; color: #000; font: 300 16px/28px Montserrat, Arial, sans-serif; }
.gorunmez { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
h1, h2, h3, h4, p, ol, ul { margin: 0; padding: 0; }
ol, ul { list-style: none; }
.marka-ust { position: relative; height: 413px; background: #17404a; }
.marka-ust > video, .marka-ust > img { display: block; width: 100%; height: 100%; object-fit: cover; }
.marka-ust-yazi { position: absolute; inset: 174px 24px auto; color: #fff; text-align: center; }
.marka-ust h1 { font-size: 55px; font-weight: 300; line-height: 63px; text-transform: uppercase; }
.marka-ust h1 strong { font-weight: 700; }
.marka-ust--solda { width: min(1440px, 100%); margin-inline: auto; }
.marka-ust--solda .marka-ust-yazi { inset: 74px 150px auto; max-width: 760px; text-align: left; }
.marka-ust--solda h1 { font-size: 50px; line-height: 50px; }
.marka-ust-yazi p { font-size: 34px; font-weight: 700; line-height: 34px; }
.marka-afis { padding: 12px 12px 44px; background: #803a48; }
.marka-afis img { display: block; width: 100%; height: auto; }
.marka-afis .marka-afis-logosu { width: min(674px, 100%); margin: 16px auto; }
.marka-afis p { color: #fff; font-size: 40px; font-weight: 700; line-height: 50px; text-align: center; }
.marka-govde { position: relative; }
.marka-ust + .marka-govde::before { position: absolute; top: -42px; left: 50%; width: min(1140px, calc(100% - 48px)); height: 43px; border-radius: 16px 16px 0 0; background: #fff; content: ''; transform: translateX(-50%); }
.marka-yan { position: absolute; top: 40px; left: 0; width: min(16vw, 270px); height: auto; }
.marka-yan--sag { right: 0; left: auto; }
.marka-bolum { position: relative; padding: 0 24px 64px; }
.marka-bolum h2 { position: relative; margin-bottom: 40px; padding-bottom: 20px; font-size: 34px; font-weight: 700; line-height: 51px; text-align: center; text-transform: uppercase; }
.marka-bolum h2 em { color: #10876b; }
.marka-bolum h2::after { position: absolute; bottom: 0; left: 50%; width: 80px; height: 1px; background: #555; content: ''; transform: translateX(-50%); }
.marka-metin { display: grid; max-width: 850px; margin: 0 auto; gap: 28px; text-align: center; }
.marka-bolum--kucuk .marka-metin { max-width: 1012px; gap: 20px; font-size: 14px; font-weight: 400; line-height: 16px; }
.marka-bolum-video { display: block; width: min(1140px, 100%); height: 360px; margin: 0 auto 28px; border-radius: 16px; object-fit: cover; }
.marka-donem { margin-bottom: 56px; font-size: 22px; font-weight: 400; text-align: center; }
.marka-gorselli { position: relative; overflow: hidden; border-radius: 16px; color: #fff; }
.marka-gorselli img { display: block; width: 100%; height: 100%; object-fit: cover; }
.marka-gorselli::after { position: absolute; inset: 0; background: linear-gradient(180deg, transparent 35%, rgb(0 0 0 / 72%)); content: ''; }
.marka-gorselli h3, .marka-gorselli h4, .marka-gorselli p { position: absolute; z-index: 1; }

.marka-tarih { position: relative; display: grid; width: min(895px, 100%); margin-inline: auto; padding-left: 49px; gap: 71px; }
.marka-tarih::before { position: absolute; top: 115px; bottom: 115px; left: 0; width: 3px; background: #1d6b5a; content: ''; }
.marka-tarih li { position: relative; display: grid; grid-template-columns: 457px minmax(0, 1fr); align-items: center; gap: 40px; font-size: 15px; font-weight: 400; line-height: 24px; }
.marka-tarih li::before { position: absolute; top: 103px; left: -60px; box-sizing: border-box; width: 25px; height: 25px; border: 4px solid #fff; border-radius: 50%; background: #17404a; box-shadow: 0 0 0 1px #1d6b5a; content: ''; }
.marka-tarih .marka-gorselli { height: 230px; box-shadow: 0 2px 6px rgb(0 0 0 / 30%); }
.marka-tarih h4 { right: 24px; bottom: 20px; left: 24px; font-size: 18px; font-weight: 700; line-height: 26px; text-transform: uppercase; }
.marka-tarih h4 span { display: block; margin-bottom: 8px; font-size: 35px; font-weight: 300; line-height: 40px; }

.marka-yatay { display: grid; width: min(825px, 100%); margin: 28px auto 0; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px 71px; font-weight: 400; }
.marka-yatay .marka-gorselli { height: 230px; margin-bottom: 25px; }
.marka-yatay h3 { right: 10px; bottom: 20px; left: 10px; font-size: 22px; font-weight: 700; line-height: 33px; }

.marka-dikey { display: flex; margin: 40px auto 0; flex-wrap: wrap; justify-content: center; gap: 28px 20px; }
.marka-dikey li { width: 230px; height: 310px; }
.marka-dikey h3 { right: 8px; bottom: 50px; left: 8px; font-size: 20px; font-weight: 400; line-height: 23px; text-align: center; }
.marka-dikey p { z-index: 2; display: grid; padding: 20px; place-content: center; inset: 0; background: rgb(1 78 46 / 90%); font-size: 15px; font-weight: 400; line-height: 22px; text-align: center; opacity: 0; transition: opacity 180ms ease; }
.marka-dikey li:hover p, .marka-dikey li:focus p { opacity: 1; }

.marka-hedefler { max-width: 1440px; margin-inline: auto; }
.marka-hedefler li { display: grid; min-height: 443px; grid-template-columns: repeat(2, minmax(0, 1fr)); background: #f0f1e4; }
.marka-hedefler img { width: 100%; height: 100%; min-height: 0; object-fit: cover; }
.marka-hedefler li > div { padding: 72px 150px 48px 72px; }
.marka-hedefler li:nth-child(even) img { order: 1; }
.marka-hedefler li:nth-child(even) > div { padding: 72px 72px 48px 150px; }
.marka-hedefler h3 { margin-bottom: 28px; font-size: 34px; font-weight: 700; line-height: 34px; text-transform: uppercase; }
.marka-hedefler h3 em { display: block; margin-bottom: 8px; color: #014e2e; font-size: 20px; line-height: 26px; text-transform: none; }
.marka-hedefler p { font-size: 14px; font-weight: 400; line-height: 20px; }

.marka-hedefler p { white-space: pre-line; }
.marka-bolum--kucuk .marka-metin p:nth-child(3) { font-weight: 700; }
.marka-bolum--kucuk .marka-metin p:nth-child(4) { font-size: 12px; font-style: italic; }
.marka-bolum--hedefler + .marka-bolum--metin { max-width: 640px; margin-inline: auto; font-size: 18px; }

.marka-bolum-gorseli { display: block; width: min(826px, 100%); height: auto; margin: 0 auto 40px; }
.marka-baglantilar { display: flex; flex-wrap: wrap; justify-content: center; gap: 32px clamp(40px, 12vw, 220px); }
.marka-baglantilar a { display: block; width: 184px; color: #000; font-size: 14px; font-weight: 400; line-height: 20px; text-align: center; text-decoration: none; }
.marka-baglantilar a:hover { text-decoration: underline; }
.marka-baglantilar img { display: block; width: 100%; height: auto; }

.marka-bolum--rapor { width: min(1140px, 100%); min-height: 307px; margin: 0 auto 64px; padding: 70px 24px 40px; color: #fff; }
.marka-bolum--rapor .marka-bolum-gorseli { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; object-fit: cover; }
.marka-bolum--rapor .marka-metin { position: relative; max-width: 570px; margin-bottom: 24px; gap: 0; }
.marka-bolum--rapor .marka-metin p { font-size: 18px; font-weight: 400; line-height: 21px; }
.marka-bolum--rapor .marka-metin p + p { font-size: 34px; font-weight: 700; line-height: 34px; }
.marka-bolum--rapor .marka-baglantilar { position: relative; }
.marka-bolum--rapor a { width: auto; padding: 18px 32px; background: #fff; color: #014e2e; font-weight: 700; }

.marka-sayfasi--odul { color: #64817b; }
.marka-sayfasi--odul .marka-bolum h2 { margin-bottom: 28px; padding: 0; font-size: 30px; font-weight: 400; text-decoration: underline; }
.marka-sayfasi--odul .marka-bolum h2::after { display: none; }
.marka-sayfasi--odul .marka-bolum h2 em { color: inherit; font-style: normal; }
.marka-sayfasi--odul .marka-metin { max-width: 1305px; gap: 20px; font-size: 20px; font-weight: 400; }
.marka-sayfasi--odul .marka-baglantilar a { color: inherit; font-size: 20px; line-height: 32px; }
.marka-sayfasi--odul .marka-bolum--duyuru { width: min(1305px, calc(100% - 32px)); margin: 0 auto 16px; padding: 16px 24px; box-sizing: border-box; background: #803a48; color: #fff; }
.marka-sayfasi--odul .marka-bolum--duyuru .marka-metin { font-size: 36px; line-height: 50px; white-space: pre-line; }
.marka-bolum--duyuru .marka-metin p + p { font-size: 50px; font-weight: 700; line-height: 62px; }
.marka-sayfasi--odul .marka-bolum--amac { display: grid; box-sizing: border-box; width: min(1305px, calc(100% - 32px)); margin: 0 auto 16px; padding: 24px; border: 3px solid #64817b; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 48px; }
.marka-bolum--amac .marka-bolum-gorseli { margin: 0; grid-row: 1 / 3; }
.marka-bolum--amac .marka-donem { margin: 0 0 20px; align-self: end; font-size: 30px; text-align: left; text-decoration: underline; }
.marka-sayfasi--odul .marka-bolum--amac .marka-metin { margin: 0; align-self: start; gap: 4px; text-align: left; }
.marka-sayfasi--odul .marka-baglanti { width: min(1305px, calc(100% - 32px)); margin: 0 auto 32px; padding: 0; }
.marka-sayfasi--odul .marka-baglanti a { display: block; padding: 20px; border-radius: 0; background: #803a48; font-size: 25px; font-weight: 400; line-height: 32px; }

.marka-baglanti { padding: 0 24px 56px; text-align: center; }
.marka-baglanti a { display: inline-block; padding: 12px 28px; border-radius: 28px; background: #014e2e; color: #fff; font-size: 14px; font-weight: 700; text-decoration: none; }
.marka-baglanti a:hover { background: #10876b; }
.marka-afis + .marka-govde { padding-top: 48px; }

@media (max-width: 1300px) { .marka-yan { display: none; } }
@media (max-width: 1000px) {
  .marka-tarih { width: min(520px, 100%); padding-left: 32px; gap: 40px; }
  .marka-tarih li { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .marka-tarih li::before { left: -43px; }
  .marka-hedefler li > div, .marka-hedefler li:nth-child(even) > div { padding: 40px 32px; }
}
@media (max-width: 760px) {
  .marka-ust { height: 320px; }
  .marka-ust-yazi { top: 120px; }
  .marka-ust h1 { font-size: 34px; line-height: 40px; }
  .marka-ust--solda .marka-ust-yazi { inset: 48px 24px auto; }
  .marka-ust--solda h1 { font-size: 28px; line-height: 32px; }
  .marka-ust-yazi p { font-size: 24px; }
  .marka-bolum { padding: 0 16px 48px; }
  .marka-bolum h2 { font-size: 26px; line-height: 34px; }
  .marka-bolum-video { height: 220px; }
  .marka-tarih .marka-gorselli { height: 200px; }
  .marka-yatay { grid-template-columns: minmax(0, 1fr); gap: 36px; }
  .marka-dikey { gap: 14px; }
  .marka-dikey li { width: calc(50% - 7px); height: 240px; }
  .marka-hedefler { margin-inline: -16px; }
  .marka-sayfasi--odul .marka-bolum--amac { grid-template-columns: minmax(0, 1fr); }
  .marka-sayfasi--odul .marka-metin { font-size: 16px; }
  .marka-afis p { font-size: 24px; line-height: 32px; }
  .marka-sayfasi--odul .marka-bolum--duyuru .marka-metin { font-size: 20px; line-height: 28px; }
  .marka-bolum--duyuru .marka-metin p + p { font-size: 24px; line-height: 32px; }
  .marka-sayfasi--odul .marka-baglanti a { font-size: 18px; }
  .marka-bolum--amac .marka-bolum-gorseli { margin-bottom: 24px; grid-row: auto; }
  .marka-bolum--rapor .marka-metin p + p { font-size: 24px; line-height: 28px; }
  .marka-hedefler li { min-height: 0; grid-template-columns: minmax(0, 1fr); }
  .marka-hedefler img { height: 240px; }
  .marka-hedefler li:nth-child(even) img { order: 0; }
  .marka-hedefler h3 { font-size: 24px; line-height: 28px; }
}
@media (prefers-reduced-motion: reduce) { .marka-dikey p { transition: none; } }
</style>
