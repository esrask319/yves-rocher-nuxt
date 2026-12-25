import { getApps, initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, onAuthStateChanged, type Auth } from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore, type Firestore } from 'firebase/firestore'
import { watch } from 'vue'
import { useFavorilerStore } from '~/stores/favoriler'
import { useKimlikStore } from '~/stores/kimlik'
import { useSepetStore } from '~/stores/sepet'
import { firestoreHesapListesi } from '~/utils/firestore-hesap-listesi'
import { favorileriOku } from '~/utils/favoriler'
import { oturumKullanicisi } from '~/utils/oturum'
import { sepetKalemleriniOku } from '~/utils/sepet'

export default defineNuxtPlugin((nuxtApp) => {
  const ayarlar = useRuntimeConfig().public.firebase
  const kimlikStore = useKimlikStore()
  const authEmulator = ayarlar.authEmulatorUrl
  let firebaseAuth: Auth | null = null
  let firestore: Firestore | null = null

  if (authEmulator || (ayarlar.apiKey && ayarlar.projectId && ayarlar.appId)) {
    try {
      const projeId = authEmulator ? 'demo-kozmetik' : ayarlar.projectId
      const uygulamaAdi = 'kozmetik-firebase'
      const uygulama = getApps().find(app => app.name === uygulamaAdi) ?? initializeApp({
        apiKey: authEmulator ? 'demo-key' : ayarlar.apiKey,
        authDomain: authEmulator || !ayarlar.authDomain ? projeId + '.firebaseapp.com' : ayarlar.authDomain,
        projectId: projeId,
        appId: authEmulator ? '1:123:web:demo' : ayarlar.appId,
      }, uygulamaAdi)

      firebaseAuth = getAuth(uygulama)
      if (authEmulator && !firebaseAuth.emulatorConfig) {
        connectAuthEmulator(firebaseAuth, authEmulator, { disableWarnings: true })
      }
      // Emülatör SMS göndermez, bu yüzden robot kontrolü istemez.
      if (authEmulator) firebaseAuth.settings.appVerificationDisabledForTesting = true
      firebaseAuth.languageCode = 'tr'

      const firestoreEmulator = authEmulator ? ayarlar.firestoreEmulatorUrl : ''
      if (!authEmulator || firestoreEmulator) {
        firestore = getFirestore(uygulama)
        if (firestoreEmulator) {
          const adres = new URL(firestoreEmulator)
          connectFirestoreEmulator(firestore, adres.hostname, Number(adres.port || 8080))
        }
      }

      const auth = firebaseAuth
      const oturumuDinle = () => {
        const aboneligiKapat = onAuthStateChanged(auth, (user) => {
          kimlikStore.oturumuAyarla(oturumKullanicisi(user))
        })
        if (import.meta.hot) import.meta.hot.dispose(aboneligiKapat)
      }
      // Sunucuda üretilen sayfa oturumu bilmez; oturum, sayfa etkinleştikten sonra okunur.
      if (nuxtApp.payload.serverRendered) nuxtApp.hooks.hookOnce('app:suspense:resolve', oturumuDinle)
      else oturumuDinle()
    } catch {
      firebaseAuth = null
      firestore = null
      kimlikStore.baglantiYok()
    }
  } else {
    kimlikStore.baglantiYok()
  }

  if (firestore) {
    const db = firestore
    const sepet = useSepetStore()
    const favoriler = useFavorilerStore()
    const dinlemeyiBirak = watch(() => kimlikStore.kullanici?.uid, (uid) => {
      sepet.hesabaBagla(uid ? firestoreHesapListesi(db, uid, 'carts', sepetKalemleriniOku) : null)
      favoriler.hesabaBagla(uid ? firestoreHesapListesi(db, uid, 'favorites', favorileriOku) : null)
    }, { immediate: true, flush: 'sync' })
    if (import.meta.hot) import.meta.hot.dispose(() => {
      dinlemeyiBirak()
      sepet.hesabaBagla(null)
      favoriler.hesabaBagla(null)
    })
  }

  return { provide: { firebaseAuth, firestore } }
})
