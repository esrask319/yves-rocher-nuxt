import { computed, ref } from 'vue'
import { kimlikHataMesaji, useKimlik } from '~/composables/useKimlik'
import type { KimlikBilgileri, KimlikIslemi } from '~/types/kimlik'
import { kimlikDevamYolu } from '~/utils/kimlik-yollari'

export function useKimlikFormu(ilkIslem: KimlikIslemi, girisSonrasi?: () => void) {
  const { kimlikStore, kimlikIslemiYap, kodGonder, koduDogrula, adEkle } = useKimlik()
  const route = useRoute()
  const devamSorgusu = computed(() => kimlikDevamYolu(route.query.devam) ? { devam: route.query.devam } : {})
  const islem = ref(ilkIslem)
  const telefon = ref('')
  const gonderiliyor = ref(false)
  const hata = ref('')
  const bilgi = ref('')

  function islemeGec(yeni: KimlikIslemi) {
    islem.value = yeni
    hata.value = ''
    bilgi.value = ''
  }

  async function koduIste() {
    const denemeKodu = await kodGonder(telefon.value)
    islemeGec('kod')
    if (denemeKodu) bilgi.value = 'Deneme ortamında SMS gönderilmez. Doğrulama kodun: ' + denemeKodu
  }

  async function tamamla() {
    if (girisSonrasi) girisSonrasi()
    else await navigateTo(kimlikDevamYolu(route.query.devam) ?? '/hesabim', { replace: true })
  }

  async function gonder(bilgiler: KimlikBilgileri) {
    if (gonderiliyor.value || kimlikStore.durum !== 'hazir') return
    hata.value = ''
    if (islem.value !== 'kod') bilgi.value = ''
    gonderiliyor.value = true

    try {
      if (islem.value === 'telefon') {
        telefon.value = bilgiler.telefon ?? ''
        await koduIste()
      } else if (islem.value === 'kod') {
        if (!bilgiler.kod) await koduIste()
        else if (await koduDogrula(bilgiler.kod)) await tamamla()
        else islemeGec('ad')
      } else if (islem.value === 'ad') {
        await adEkle(bilgiler.adSoyad ?? '')
        await tamamla()
      } else {
        await kimlikIslemiYap(islem.value, bilgiler)
        if (islem.value === 'sifre-sifirla') bilgi.value = 'Bu adrese ait bir hesap varsa şifre sıfırlama bağlantısı gönderildi.'
        else await tamamla()
      }
    } catch (error) {
      hata.value = kimlikHataMesaji(error)
    } finally {
      gonderiliyor.value = false
    }
  }

  return { islem, islemeGec, kimlikStore, devamSorgusu, gonderiliyor, hata, bilgi, gonder }
}
