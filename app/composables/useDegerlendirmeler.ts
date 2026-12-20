import { computed, ref, watch } from 'vue'
import { collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, setDoc, Timestamp } from 'firebase/firestore'
import { useKimlikStore } from '~/stores/kimlik'
import type { Degerlendirme, DegerlendirmeFormu } from '~/types/hesap-verileri'

export function useDegerlendirmeler() {
  const { $firestore: firestore } = useNuxtApp()
  const kimlik = useKimlikStore()
  const uid = computed(() => kimlik.kullanici?.uid)
  const yorumlar = ref<Degerlendirme[]>([])
  const yukleniyor = ref(false)
  const gonderiliyor = ref(false)
  const listeHatasi = ref('')
  const islemHatasi = ref('')

  watch(uid, (oturumId, _onceki, temizle) => {
    yorumlar.value = []
    listeHatasi.value = ''
    islemHatasi.value = ''
    gonderiliyor.value = false
    yukleniyor.value = Boolean(firestore && oturumId)
    if (!firestore || !oturumId) return

    const sorgu = query(collection(firestore, 'users', oturumId, 'reviews'), orderBy('guncellenme', 'desc'))
    const durdur = onSnapshot(sorgu, (sonuc) => {
      yorumlar.value = sonuc.docs.map((belge) => {
        const { urunAdi, puan, metin, guncellenme } = belge.data()
        return { urunId: belge.id, urunAdi, puan, metin, guncellenme: guncellenme instanceof Timestamp ? guncellenme.toDate() : null }
      })
      yukleniyor.value = false
    }, () => {
      listeHatasi.value = 'Değerlendirmeler yüklenemedi.'
      yukleniyor.value = false
    })
    temizle(durdur)
  }, { immediate: true })

  async function yorumIslemi(islem: () => Promise<void>, oturumId: string) {
    islemHatasi.value = ''
    gonderiliyor.value = true
    try {
      await islem()
      return true
    } catch {
      if (uid.value === oturumId) islemHatasi.value = 'Değerlendirme işlemi tamamlanamadı. Tekrar dene.'
      return false
    } finally {
      if (uid.value === oturumId) gonderiliyor.value = false
    }
  }

  function kaydet(urunId: string, urunAdi: string, bilgiler: DegerlendirmeFormu) {
    const oturumId = uid.value
    if (!firestore || !oturumId || gonderiliyor.value) return Promise.resolve(false)
    const { puan } = bilgiler
    const metin = bilgiler.metin.trim()
    if (!/^[A-Za-z0-9_-]{1,64}$/.test(urunId) || !urunAdi || urunAdi.length > 400 ||
        !Number.isInteger(puan) || puan < 1 || puan > 5 || !metin || metin.length > 500) {
      islemHatasi.value = '1 ile 5 arasında puan ve en fazla 500 karakterlik bir yorum yaz.'
      return Promise.resolve(false)
    }
    const belge = doc(firestore, 'users', oturumId, 'reviews', urunId)
    return yorumIslemi(() => setDoc(belge, { urunId, urunAdi, puan, metin, guncellenme: serverTimestamp() }), oturumId)
  }

  function sil(urunId: string) {
    const oturumId = uid.value
    if (!firestore || !oturumId || gonderiliyor.value) return Promise.resolve(false)
    const belge = doc(firestore, 'users', oturumId, 'reviews', urunId)
    return yorumIslemi(() => deleteDoc(belge), oturumId)
  }

  return { yorumlar, yukleniyor, gonderiliyor, listeHatasi, islemHatasi, kullanilabilir: Boolean(firestore), kaydet, sil }
}
