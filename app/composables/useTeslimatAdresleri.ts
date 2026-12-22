import { computed, ref, watch } from 'vue'
import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc } from 'firebase/firestore'
import { useKimlikStore } from '~/stores/kimlik'
import type { AdresBilgileri, TeslimatAdresi } from '~/types/siparis'
import { adresBilgileriniAl, adresGecerli } from '~/utils/adres'

export function useTeslimatAdresleri() {
  const { $firestore: firestore } = useNuxtApp()
  const kimlikStore = useKimlikStore()
  const uid = computed(() => kimlikStore.kullanici?.uid)
  const kullanilabilir = Boolean(firestore)
  const adresler = ref<TeslimatAdresi[]>([])
  const yukleniyor = ref(false)
  const listeHatasi = ref('')

  watch(uid, (oturumId, _onceki, temizle) => {
    adresler.value = []
    listeHatasi.value = ''
    yukleniyor.value = Boolean(firestore && oturumId)
    if (!firestore || !oturumId) return

    const adresKoleksiyonu = collection(firestore, 'users', oturumId, 'addresses')
    const aboneligiKapat = onSnapshot(query(adresKoleksiyonu, orderBy('baslik')), (sonuc) => {
      adresler.value = sonuc.docs.map(belge => ({
        ...(belge.data() as AdresBilgileri),
        id: belge.id,
      }))
      yukleniyor.value = false
    }, () => {
      listeHatasi.value = 'Adresler yüklenemedi.'
      yukleniyor.value = false
    })
    temizle(aboneligiKapat)
  }, { immediate: true })

  async function kaydet(adres: AdresBilgileri, id?: string): Promise<string> {
    const oturumId = uid.value
    if (!firestore || !oturumId) throw new Error('Adres kaydetmek için Firestore ve açık oturum gerekli.')
    const duzeltilen = adresBilgileriniAl(adres)
    if (!adresGecerli(duzeltilen)) throw new Error('Adres alanlarını kontrol edin.')

    if (id) {
      await updateDoc(doc(firestore, 'users', oturumId, 'addresses', id), { ...duzeltilen })
      return id
    }
    return (await addDoc(collection(firestore, 'users', oturumId, 'addresses'), duzeltilen)).id
  }

  async function sil(id: string) {
    const oturumId = uid.value
    if (!firestore || !oturumId) throw new Error('Adres silmek için Firestore ve açık oturum gerekli.')
    await deleteDoc(doc(firestore, 'users', oturumId, 'addresses', id))
  }

  return { kullanilabilir, adresler, yukleniyor, listeHatasi, kaydet, sil }
}
