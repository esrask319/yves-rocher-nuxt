<script setup lang="ts">
import BilgiKutusu from '~/components/atoms/BilgiKutusu.vue'
import AcilirBolum from '~/components/molecules/AcilirBolum.vue'
import KuponFormu from '~/components/molecules/KuponFormu.vue'
import SiparisOzeti from '~/components/molecules/SiparisOzeti.vue'
import SepetDuzeni from '~/components/organisms/SepetDuzeni.vue'
import { useSepetOzeti } from '~/composables/useSepetOzeti'
import { kurusuGoster } from '~/utils/siparis'

definePageMeta({ middleware: ['sepet-dolu', 'auth'] })
useHead({ title: 'Sepetim 2/2', meta: [{ name: 'robots', content: 'noindex' }] })

const { kalemler, araToplamKurus, standartKargoKurus, toplamKurus } = useSepetOzeti()
const puanlar = [
  { ad: 'YR Puanınız', sinif: 'yr' },
  { ad: 'Ekstra Puanınız', sinif: 'ekstra' },
]
</script>

<template>
  <SepetDuzeni baslik="Sepetim 2/2">
    <div class="sepet-duzeni">
      <div>
        <BilgiKutusu>Bu adımda <strong>kupon kodu</strong> girebilir ve <strong>puanlarınızı</strong> görebilirsiniz.</BilgiKutusu>
        <AcilirBolum class="sepet-bolumu" baslik="Kuponlarınız"><KuponFormu /></AcilirBolum>
        <AcilirBolum class="sepet-bolumu" baslik="YR Puanlarınız">
          <BilgiKutusu>Hesabınızda kullanılabilir puan bulunmuyor.</BilgiKutusu>
          <div v-for="puan in puanlar" :key="puan.sinif" class="puan-karti" :class="'puan-karti--' + puan.sinif">
            <p>Kullanabileceğiniz 0.00 TL {{ puan.ad }} mevcuttur.</p>
            <div><input type="text" value="0  TL" disabled :aria-label="puan.ad"><button type="button" disabled>Uygula</button></div>
          </div>
        </AcilirBolum>
      </div>

      <SiparisOzeti :kalemler="kalemler" :ara-toplam-kurus="araToplamKurus" :kargo-kurus="standartKargoKurus" kargo-ilerlemesi>
        <NuxtLink class="sepet-dugmesi" to="/odeme"><span>Sepeti Onayla</span><span>{{ kurusuGoster(toplamKurus) }}</span></NuxtLink>
        <p class="unuttunuz">Bir şey mi unuttunuz?</p>
        <NuxtLink class="sepet-dugmesi sepet-dugmesi--acik" to="/sepet">1. Adıma Geri Dönün</NuxtLink>
      </SiparisOzeti>
    </div>
  </SepetDuzeni>
</template>

<style scoped>
.unuttunuz { margin: 14px 8px 0; font-size: 15px; }
.puan-karti { margin-top: 16px; padding: 20px 20px 36px; border-radius: 10px; background: #b2c9be; color: #fff; }
.puan-karti--ekstra { background: #bfbfbf; }
.puan-karti p { margin: 0 0 24px; font-size: 15px; }
.puan-karti div { display: flex; }
.puan-karti input { flex: 1; min-width: 0; height: 44px; padding: 0 10px; border: 1px solid #fff; border-radius: 4px 0 0 4px; background: rgb(255 255 255 / 25%); color: #fff; font: inherit; font-weight: 700; }
.puan-karti button { width: 97px; border: 0; border-radius: 0 4px 4px 0; background: #fff; color: #a9a9a9; font: inherit; font-weight: 700; }
</style>
