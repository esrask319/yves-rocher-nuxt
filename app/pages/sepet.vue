<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import Yukleniyor from '~/components/atoms/Yukleniyor.vue'
import BilgiKutusu from '~/components/atoms/BilgiKutusu.vue'
import AcilirBolum from '~/components/molecules/AcilirBolum.vue'
import OnayPenceresi from '~/components/molecules/OnayPenceresi.vue'
import SepetUrunSatiri from '~/components/molecules/SepetUrunSatiri.vue'
import SiparisOzeti from '~/components/molecules/SiparisOzeti.vue'
import SepetDuzeni from '~/components/organisms/SepetDuzeni.vue'
import SepetOnerileri from '~/components/organisms/SepetOnerileri.vue'
import { useSepetOzeti } from '~/composables/useSepetOzeti'
import { useFavorilerStore } from '~/stores/favoriler'
import { useKimlikStore } from '~/stores/kimlik'
import type { SepetKalemi } from '~/types/urun'
import { sepetStokSiniri } from '~/utils/sepet'
import { kurusuGoster } from '~/utils/siparis'
import { useArayuzStore } from '~/stores/arayuz'

useSeoMeta({ title: 'Sepetim 1/2', description: 'Sepetindeki ürünleri ve sipariş özetini incele.', ogTitle: 'Sepetim 1/2', ogDescription: 'Sepetindeki ürünleri ve sipariş özetini incele.' })

const arayuz = useArayuzStore()
const favoriler = useFavorilerStore()
const kimlikStore = useKimlikStore()
const { sepetStore, kalemler, araToplamKurus, standartKargoKurus, toplamKurus } = useSepetOzeti()
const satirlar = computed(() => sepetStore.sepet.map((sepetKalemi, sira) => ({ ...sepetKalemi, kalem: kalemler.value[sira]! })))
const odemeyeHazir = computed(() => ['yerel', 'hazir'].includes(sepetStore.durum) && !sepetStore.kaydediliyor)

const kaldirilacak = shallowRef<SepetKalemi['urun'] | null>(null)

function adetDegistir({ urun, adet }: SepetKalemi, degisim: number) {
  if (adet + degisim > 0) return sepetStore.sepetAdetDegistir(urun.id, degisim)
  kaldirilacak.value = urun
}

function urunuKaldir() {
  if (kaldirilacak.value) void sepetStore.sepettenKaldir(kaldirilacak.value.id)
  kaldirilacak.value = null
}

const oncekiYol = useRouter().options.history.state.back
const alisverisYolu = typeof oncekiYol === 'string' && oncekiYol.startsWith('/') &&
  !oncekiYol.startsWith('//') && !oncekiYol.startsWith('/sepet') ? oncekiYol : '/'
</script>

<template>
  <SepetDuzeni baslik="Sepetim 1/2">
    <div class="sepet-duzeni">
      <div>
        <BilgiKutusu><strong>Ürünlerinizi bu adımda düzenleyebilirsiniz.</strong> Kupon ve puanlarınız bir sonraki adımda.</BilgiKutusu>

        <AcilirBolum class="sepet-bolumu" baslik="Size Özel Ayrıcalıklar">
          <BilgiKutusu v-if="kimlikStore.oturumAcik">Hesabınıza tanımlı bir ayrıcalık bulunmuyor.</BilgiKutusu>
          <template v-else>
            <BilgiKutusu>Sadece size özel <strong>indirim ve hediye fırsatları</strong> için <strong>giriş yapın.</strong></BilgiKutusu>
            <NuxtLink class="sepet-dugmesi ayricalik-dugmesi" :to="{ path: '/giris', query: { devam: 'sepet' } }">Ayrıcalıklarınız için giriş yapın</NuxtLink>
          </template>
        </AcilirBolum>

        <Yukleniyor v-if="sepetStore.durum === 'yukleniyor'" mesaj="Hesap sepeti yükleniyor…" />
        <p v-if="sepetStore.hata" role="alert">{{ sepetStore.hata }}</p>
        <button v-if="sepetStore.durum === 'hata'" type="button" @click="sepetStore.yenidenYukle()">Sepeti yeniden yükle</button>

        <template v-if="satirlar.length">
          <AcilirBolum class="sepet-bolumu sepet-urunleri" baslik="Sepetim">
            <BilgiKutusu>Kuponlarınızı bir sonraki adımda girebileceksiniz</BilgiKutusu>
            <SepetUrunSatiri v-for="{ urun, adet, kalem } in satirlar" :key="urun.id"
              :kalem="kalem" :miktar="urun.miktar" :artirabilir="adet < sepetStokSiniri(urun)"
              :favoride="favoriler.favoriIdleri.has(String(urun.id))"
              @adet-degistir="adetDegistir({ urun, adet }, $event)" @favori-degistir="favoriler.favoriyiDegistir(urun)" />
          </AcilirBolum>
          <SepetOnerileri :urun-idleri="satirlar.map(({ urun }) => String(urun.id))" @sepete-ekle="arayuz.karttanSepeteEkle" />
        </template>
        <div v-else-if="sepetStore.durum === 'yerel' || sepetStore.durum === 'hazir'" class="bos-sepet">
          <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M4 36h28v6a12 12 0 0 1-3 13H7a12 12 0 0 1-3-13ZM5 29h26v7H5ZM37 7h24l-4 40H41ZM40 47h18v9H40Z" /></svg>
          <p><strong>Sepetinizde</strong> ürün bulunmamaktadır</p>
          <NuxtLink class="sepet-dugmesi giris-dugmesi" :to="alisverisYolu">ALIŞVERİŞE BAŞLA</NuxtLink>
        </div>
      </div>

      <SiparisOzeti :kalemler="kalemler" :ara-toplam-kurus="araToplamKurus" :kargo-kurus="standartKargoKurus" kargo-ilerlemesi>
        <NuxtLink v-if="satirlar.length && odemeyeHazir" class="sepet-dugmesi" to="/sepet-onay">
          <span>2. Adıma Geçin</span><span>{{ kurusuGoster(toplamKurus) }}</span>
        </NuxtLink>
        <p v-else-if="sepetStore.kaydediliyor" role="status">Sepet kaydediliyor…</p>
      </SiparisOzeti>
    </div>
    <OnayPenceresi v-if="kaldirilacak" baslik="Ürünü Kaldır" metin="Ürünü sepetinizden kaldırmak istediğinize emin misiniz?"
      @onayla="urunuKaldir" @kapat="kaldirilacak = null" />
  </SepetDuzeni>
</template>

<style scoped>
.sepet-urunleri { --bolum-baslik-agirligi: 500; }
.giris-dugmesi { width: min(100%, 343px) !important; margin-inline: auto; border-radius: 8px !important; }
.bos-sepet { display: grid; justify-items: center; margin-top: 72px; }
.bos-sepet svg { width: 60px; fill: none; stroke: #000; stroke-width: 1.5; stroke-linejoin: round; }
.bos-sepet p { margin: 18px 0 0; font-size: 22px; text-align: center; }
.ayricalik-dugmesi { margin-top: 10px !important; border-radius: 8px !important; }
</style>
