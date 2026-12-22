import { computed, ref, watch } from 'vue'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { updateProfile } from 'firebase/auth'
import { useKimlikStore } from '~/stores/kimlik'
import { oturumKullanicisi } from '~/utils/oturum'

export function useHesapProfili() {
  const { $firebaseAuth: auth, $firestore: firestore } = useNuxtApp()
  const kimlikStore = useKimlikStore()
  const uid = computed(() => kimlikStore.kullanici?.uid)
  const gorunenAd = ref('')
  const yukleniyor = ref(false)
  const kaydediliyor = ref(false)
  const hata = ref('')
  const bilgi = ref('')
  const kullanilabilir = Boolean(firestore)

  async function getir(oturumId: string | undefined) {
    gorunenAd.value = ''
    hata.value = ''
    bilgi.value = ''
    kaydediliyor.value = false
    yukleniyor.value = false
    if (!firestore || !oturumId) return

    yukleniyor.value = true
    try {
      const belge = await getDoc(doc(firestore, 'users', oturumId))
      const ad: unknown = belge.data()?.displayName
      if (uid.value === oturumId) gorunenAd.value = typeof ad === 'string' ? ad : ''
    } catch {
      if (uid.value === oturumId) hata.value = 'Profil bilgisi şu anda yüklenemedi.'
    } finally {
      if (uid.value === oturumId) yukleniyor.value = false
    }
  }

  watch(uid, getir, { immediate: true })

  async function kaydet() {
    const oturumId = uid.value
    if (!firestore || !oturumId || yukleniyor.value || kaydediliyor.value) return
    const ad = gorunenAd.value.trim()
    bilgi.value = ''
    hata.value = ''
    if (ad.length < 2 || ad.length > 80) {
      hata.value = 'Adın 2 ile 80 karakter arasında olmalı.'
      return
    }

    kaydediliyor.value = true
    try {
      await setDoc(doc(firestore, 'users', oturumId), { displayName: ad, updatedAt: serverTimestamp() })
      if (auth?.currentUser?.uid === oturumId) {
        await updateProfile(auth.currentUser, { displayName: ad })
        kimlikStore.oturumuAyarla(oturumKullanicisi(auth.currentUser))
      }
      if (uid.value === oturumId) {
        gorunenAd.value = ad
        bilgi.value = 'Profil kaydedildi.'
      }
    } catch {
      if (uid.value === oturumId) hata.value = 'Profil şu anda kaydedilemedi.'
    } finally {
      if (uid.value === oturumId) kaydediliyor.value = false
    }
  }

  return { gorunenAd, kullanilabilir, yukleniyor, kaydediliyor, hata, bilgi, kaydet }
}
