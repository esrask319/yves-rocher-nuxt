<script setup lang="ts">
import SepetUrunSatiri from '~/components/molecules/SepetUrunSatiri.vue'
import { useSepetStore } from '~/stores/sepet'
import { sepetBirimFiyati, sepetSatirTutari, sepetStokSiniri } from '~/utils/sepet'

useHead({ title: 'Sepetim' })

const sepetStore = useSepetStore()
const oncekiYol = useRouter().options.history.state.back
const alisverisYolu = typeof oncekiYol === 'string' && oncekiYol.startsWith('/') &&
  !oncekiYol.startsWith('//') && oncekiYol !== '/sepet' ? oncekiYol : '/'
const fiyatBicimi = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' })
</script>

<template>
  <main class="icerik">
    <h1>Sepetim</h1>

    <p v-if="sepetStore.durum === 'yukleniyor'" role="status">Hesap sepeti yükleniyor…</p>
    <p v-if="sepetStore.hata" role="alert">{{ sepetStore.hata }}</p>
    <button v-if="sepetStore.durum === 'hata'" type="button" @click="sepetStore.yenidenYukle()">Sepeti yeniden yükle</button>

    <template v-if="sepetStore.sepet.length">
      <div class="sepet-listesi">
        <SepetUrunSatiri
          v-for="kalem in sepetStore.sepet"
          :key="kalem.urun.id"
          :ad="kalem.urun.ad"
          :adet="kalem.adet"
          :birim-fiyat="sepetBirimFiyati(kalem)"
          :satir-tutari="sepetSatirTutari(kalem) / 100"
          :artirabilir="kalem.adet < sepetStokSiniri(kalem.urun)"
          @adet-degistir="sepetStore.sepetAdetDegistir(kalem.urun.id, $event)"
          @kaldir="sepetStore.sepettenKaldir(kalem.urun.id)"
        />
      </div>
      <p class="sepet-ara-toplam" aria-live="polite">Ara toplam {{ fiyatBicimi.format(sepetStore.araToplam) }}</p>
      <NuxtLink v-if="sepetStore.durum !== 'yukleniyor' && sepetStore.durum !== 'hata' && !sepetStore.kaydediliyor"
        class="sepete-ekle alisveris-baglantisi" to="/odeme">Ödemeye geç</NuxtLink>
      <p v-else-if="sepetStore.kaydediliyor" role="status">Sepet kaydediliyor…</p>
    </template>
    <p v-else-if="sepetStore.durum === 'yerel' || sepetStore.durum === 'hazir'">Sepetiniz boş.</p>

    <NuxtLink class="sepete-ekle alisveris-baglantisi" :to="alisverisYolu">Alışverişe Devam Et</NuxtLink>
  </main>
</template>

<style scoped>
.alisveris-baglantisi {
  display: inline-block;
  margin: 16px 8px 0 0;
  text-decoration: none;
}
</style>
