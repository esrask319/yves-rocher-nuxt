<script setup lang="ts">
import { ref, watch } from 'vue'
import GirisPenceresi from '~/components/organisms/GirisPenceresi.vue'
import HizliUrunPenceresi from '~/components/organisms/HizliUrunPenceresi.vue'
import MiniSepet from '~/components/organisms/MiniSepet.vue'
import { useKimlikFormu } from '~/composables/useKimlikFormu'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import { useSepetStore } from '~/stores/sepet'
import type { UrunKartiVerisi } from '~/types/urun'

const props = defineProps<{ sepetSayfasi: boolean }>()

const route = useRoute()
const sepetStore = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const {
  kimlikStore, islem: girisIslemi, islemeGec: giriseGec, gonderiliyor: girisSuruyor,
  hata: girisHatasi, bilgi: girisBilgisi, gonder: girisYap,
} = useKimlikFormu('telefon', () => {
  arayuz.pencereyiKapat()
  arayuz.bildir('Hesabına giriş yapıldı.')
})
const hizliUrunEkleniyor = ref(false)

watch(() => arayuz.pencere?.tur, (tur) => { if (tur === 'giris') giriseGec('telefon') })

watch(() => sepetStore.sonEklenen, (urun) => {
  if (urun && !props.sepetSayfasi) arayuz.pencereyiAc({ tur: 'sepet', urun })
})

async function rengiSepeteEkle(urun: UrunKartiVerisi) {
  // Sepet sayfasında mini sepet açılmadığı için renk paneli burada kapanır.
  if (await sepetStore.sepeteEkle(urun) && props.sepetSayfasi) arayuz.pencereyiKapat()
}

async function hizliUrunuSepeteEkle() {
  const pencere = arayuz.pencere
  if (pencere?.tur !== 'urun' || hizliUrunEkleniyor.value || !sepetStore.eklenebilir(pencere.urun)) return
  hizliUrunEkleniyor.value = true
  try {
    await sepetStore.sepeteEkle(pencere.urun)
  } finally {
    hizliUrunEkleniyor.value = false
  }
}

watch(
  () => route.fullPath,
  () => {
    arayuz.pencereyiKapat()
    arayuz.temizle()
  },
)

watch(() => sepetStore.hata, mesaj => {
  if (mesaj && route.path !== '/sepet') arayuz.bildir(mesaj)
})

watch(() => favoriler.hata, mesaj => {
  if (mesaj && route.path !== '/favorilerim') arayuz.bildir(mesaj)
})
</script>

<template>
  <MiniSepet v-if="arayuz.pencere?.tur === 'sepet'" :urun="arayuz.pencere.urun" :renk-secimi="arayuz.pencere.renkSecimi"
    :sepet-adedi="sepetStore.sepetAdetToplami" @kapat="arayuz.pencereyiKapat" @sepete-ekle="arayuz.karttanSepeteEkle" @rengi-ekle="rengiSepeteEkle" />

  <GirisPenceresi v-else-if="arayuz.pencere?.tur === 'giris'"
    :islem="girisIslemi" :bilgi="girisBilgisi" @degistir="giriseGec"
    :devre-disi="kimlikStore.durum !== 'hazir'" :baglanti-yok="kimlikStore.durum === 'baglanti-yok'"
    :gonderiliyor="girisSuruyor" :hata="girisHatasi" @kapat="arayuz.pencereyiKapat" @gonder="girisYap" />

  <HizliUrunPenceresi v-else-if="arayuz.pencere?.tur === 'urun'" :urun="arayuz.pencere.urun"
    :detay-yolu="arayuz.pencere.detayYolu" :eklenebilir="sepetStore.eklenebilir(arayuz.pencere.urun)"
    :ekleniyor="hizliUrunEkleniyor" @kapat="arayuz.pencereyiKapat"
    @sepete-ekle="hizliUrunuSepeteEkle" />
</template>
