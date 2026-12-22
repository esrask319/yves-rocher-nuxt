import { computed } from 'vue'
import { useSiparisler } from '~/composables/useSiparisler'
import { useKimlikStore } from '~/stores/kimlik'

const gun = 24 * 60 * 60 * 1000

/** Oturumdaki kullanıcının siparişleri ile bunlardan hesaplanan YR Club seviyesi ve puanı */
export function useSiparisGecmisi() {
  const kimlikStore = useKimlikStore()
  const { kullanilabilir, listele } = useSiparisler()
  const anahtar = computed(() => 'siparislerim-' + (kimlikStore.kullanici?.uid ?? ''))
  const { data, status, refresh } = useAsyncData(anahtar, listele, { server: false, lazy: true })
  const siparisler = computed(() => kimlikStore.oturumAcik ? (data.value ?? []) : [])

  function toplam(enAzGun: number, enCokGun: number) {
    return siparisler.value.reduce((kurus, siparis) => {
      const yas = (Date.now() - (siparis.olusturulma?.getTime() ?? Date.now())) / gun
      return yas >= enAzGun && yas <= enCokGun ? kurus + siparis.araToplamKurus : kurus
    }, 0)
  }

  /** 0: Starter, 1: Green Hero (en az bir alışveriş), 2: Green VIP (son 6 ayda 7.500 TL) */
  const seviye = computed(() => toplam(0, 183) >= 750000 ? 2 : siparisler.value.length ? 1 : 0)
  /** Alışverişin %1'i bir ay sonra yüklenir ve bir yıl geçerlidir. */
  const puanKurus = computed(() => Math.floor(toplam(30, 395) / 100))

  return { kullanilabilir, siparisler, status, refresh, seviye, puanKurus }
}
