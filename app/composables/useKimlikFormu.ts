import { computed, ref } from 'vue'
import { kimlikHataMesaji, useKimlik } from '~/composables/useKimlik'
import type { KimlikBilgileri, KimlikIslemi } from '~/types/kimlik'
import { kimlikDevamYolu } from '~/utils/kimlik-yollari'

export function useKimlikFormu(islem: KimlikIslemi, girisSonrasi?: () => void) {
  const { kimlikStore, kimlikIslemiYap } = useKimlik()
  const route = useRoute()
  const devamSorgusu = computed(() => kimlikDevamYolu(route.query.devam) ? { devam: route.query.devam } : {})
  const gonderiliyor = ref(false)
  const hata = ref('')
  const bilgi = ref('')

  async function gonder(bilgiler: KimlikBilgileri) {
    if (gonderiliyor.value || kimlikStore.durum !== 'hazir') return
    hata.value = ''
    bilgi.value = ''
    gonderiliyor.value = true

    try {
      await kimlikIslemiYap(islem, bilgiler)
      if (islem === 'sifre-sifirla') {
        bilgi.value = 'Bu adrese ait bir hesap varsa şifre sıfırlama bağlantısı gönderildi.'
      } else if (girisSonrasi) {
        girisSonrasi()
      } else {
        await navigateTo(kimlikDevamYolu(route.query.devam) ?? '/hesabim', { replace: true })
      }
    } catch (error) {
      hata.value = kimlikHataMesaji(error)
    } finally {
      gonderiliyor.value = false
    }
  }

  return { kimlikStore, devamSorgusu, gonderiliyor, hata, bilgi, gonder }
}
