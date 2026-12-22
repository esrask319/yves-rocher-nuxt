<script setup lang="ts">
import { computed } from 'vue'
import { useSiparisGecmisi } from '~/composables/useSiparisGecmisi'

definePageMeta({ layout: 'hesap', middleware: 'auth' })
useHead({ title: 'Puanlarım', meta: [{ name: 'robots', content: 'noindex' }] })

const { puanKurus } = useSiparisGecmisi()
const kartlar = computed(() => [
  { ad: 'YR PUAN', tutar: puanKurus.value, aciklama: 'Kullanılabilir YR Puan' },
  { ad: 'EKSTRA PUAN', tutar: 0, aciklama: 'Kullanılabilir Ekstra Puan' },
])
</script>

<template>
  <main class="puanlarim">
    <h1 class="sr-only">Puanlarım</h1>
    <div class="puan-kartlari">
      <section v-for="kart in kartlar" :key="kart.ad">
        <h2>{{ kart.ad }}</h2>
        <p class="puan"><strong>{{ (kart.tutar / 100).toFixed(2) }}</strong> TL</p>
        <p>{{ kart.aciklama }}</p>
      </section>
    </div>
    <p class="puan-notu">YR ve Ekstra Puan birlikte kullanılabilir.</p>
    <p class="puan-basligi">Yves Rocher Kart’ın Doğa Kadar Cömert,<br>Size Özel Dünyasını Keşfedin!</p>
    <img src="/images/hesap/yr-kart-avantajlari.webp" width="613" height="364" loading="lazy"
      alt="Her 100 TL alışverişten 1 TL puan, puanla ekstra indirim, doğum gününe özel indirim ve hediye, üyelere özel indirimler ve deneme boy ürün hediyeleri">
    <p class="puan-kosullari">
      Mağaza, websitesi ve mobil uygulama üzerinden yapacağınız 100 TL alışverişinizden 1 TL puan kazanırsınız. Kazanılan puanlar alışverişinizden 1 ay sonra YR kartınıza yüklenir. Bu puanları yüklendiği tarih itibariyle 1 yıl içerisinde mağazalarımızda ve onlineda indirim olarak kullanabilirsiniz.
      <small>*Alışveriş tutarının en fazla yarısı kadar puan kullanılabilir.</small>
      <small>Bu projede puanlar deneme siparişlerinden hesaplanır, sepette kullanılamaz.</small>
    </p>
  </main>
</template>

<style scoped>
.puanlarim { text-align: center; }
.puan-kartlari { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 20px; margin: 20px 11px 14px; text-align: left; }
.puan-kartlari section { min-height: 120px; box-sizing: border-box; padding: 17px 18px; border-radius: 14px; background: #133117; box-shadow: 0 8px 18px rgb(0 0 0 / 22%); color: #dfe6df; font-size: 13px; }
.puan-kartlari h2 { margin: 0 0 6px; font-size: 13px; font-weight: 400; }
.puan-kartlari p { margin: 0; }
.puan-kartlari .puan { color: #fff; font-weight: 700; line-height: 1.4; }
.puan strong { font-size: 29px; }
.puan-notu { color: #777; font-size: 13px; }
.puan-basligi { margin: 18px 0; padding: 38px 16px; background: #1b4c2f; color: #fff; font-size: 25px; font-weight: 700; line-height: 1.6; }
img { max-width: 100%; height: auto; }
.puan-kosullari { max-width: 660px; margin: 24px auto; line-height: 1.6; }
.puan-kosullari small { display: block; font-size: 11px; }
</style>
