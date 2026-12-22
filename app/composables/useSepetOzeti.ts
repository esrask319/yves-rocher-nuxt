import { computed } from 'vue'
import { useSepetStore } from '~/stores/sepet'
import { kargoKurus, siparisAraToplamKurus, siparisKalemleri } from '~/utils/siparis'

/** Sepetin iki adımında ve ödeme sayfasında kullanılan kalemler ve tutarlar */
export function useSepetOzeti() {
  const sepetStore = useSepetStore()
  const kalemler = computed(() => siparisKalemleri(sepetStore.sepet))
  const araToplamKurus = computed(() => siparisAraToplamKurus(kalemler.value))
  const standartKargoKurus = computed(() => kalemler.value.length ? kargoKurus(araToplamKurus.value) : 0)
  const toplamKurus = computed(() => araToplamKurus.value + standartKargoKurus.value)
  return { sepetStore, kalemler, araToplamKurus, standartKargoKurus, toplamKurus }
}
