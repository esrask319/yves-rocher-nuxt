import {
  RecaptchaVerifier,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signOut,
  updateProfile,
  type ConfirmationResult,
  type User,
} from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { useFavorilerStore } from '~/stores/favoriler'
import { useKimlikStore } from '~/stores/kimlik'
import { useSepetStore } from '~/stores/sepet'
import type { KimlikBilgileri, KimlikIslemi } from '~/types/kimlik'
import { oturumKullanicisi } from '~/utils/oturum'

export function useKimlik() {
  const { $firebaseAuth: auth, $firestore: firestore } = useNuxtApp()
  const kimlikStore = useKimlikStore()
  const sepet = useSepetStore()
  const favoriler = useFavorilerStore()

  let kodOnayi: ConfirmationResult | null = null

  function hesapKayitlariniBekle() {
    return Promise.all([sepet.kaydiBekle(), favoriler.kaydiBekle()])
  }

  async function oturumuBekle() {
    if (!auth) return
    await auth.authStateReady()
    const user = auth.currentUser
    kimlikStore.oturumuAyarla(oturumKullanicisi(user))
  }

  async function kimlikIslemiYap(islem: KimlikIslemi, bilgiler: KimlikBilgileri) {
    if (!auth) throw new Error('Firebase Authentication bağlantısı ayarlanmamış.')

    if (islem === 'sifre-sifirla') {
      try {
        await sendPasswordResetEmail(auth, bilgiler.eposta)
      } catch (error) {
        if (kimlikHataKodu(error) !== 'auth/user-not-found') throw error
      }
      return
    }

    const sonuc = islem === 'giris'
      ? await signInWithEmailAndPassword(auth, bilgiler.eposta, bilgiler.sifre)
      : await createUserWithEmailAndPassword(auth, bilgiler.eposta, bilgiler.sifre)
    if (bilgiler.adSoyad) await adiKaydet(sonuc.user, bilgiler.adSoyad)
    kimlikStore.oturumuAyarla(oturumKullanicisi(sonuc.user))
    await hesapKayitlariniBekle()
  }

  /** Doğrulama kodunu gönderir. Emülatör açıkken SMS yerine ekranda gösterilecek deneme kodunu döndürür. */
  async function kodGonder(telefon: string) {
    if (!auth) throw new Error('Firebase Authentication bağlantısı ayarlanmamış.')
    const kutu = document.body.appendChild(document.createElement('div'))
    const dogrulayici = new RecaptchaVerifier(auth, kutu, { size: 'invisible' })
    try {
      kodOnayi = await signInWithPhoneNumber(auth, telefon, dogrulayici)
    } finally {
      dogrulayici.clear()
      kutu.remove()
    }
    return denemeKodunuOku(telefon)
  }

  async function denemeKodunuOku(telefon: string) {
    const emulator = useRuntimeConfig().public.firebase.authEmulatorUrl
    if (!emulator || !auth) return ''
    try {
      const yanit = await $fetch<{ verificationCodes?: { phoneNumber: string, code: string }[] }>(
        emulator + '/emulator/v1/projects/' + auth.app.options.projectId + '/verificationCodes')
      return yanit.verificationCodes?.findLast(kayit => kayit.phoneNumber === telefon)?.code ?? ''
    } catch {
      return ''
    }
  }

  /** Kod doğruysa oturumu açar. Hesabın adı henüz yoksa false döner. */
  async function koduDogrula(kod: string) {
    if (!kodOnayi) throw new Error('Önce doğrulama kodu istenmeli.')
    const { user } = await kodOnayi.confirm(kod)
    kimlikStore.oturumuAyarla(oturumKullanicisi(user))
    await hesapKayitlariniBekle()
    return Boolean(user.displayName)
  }

  async function adEkle(ad: string) {
    const user = auth?.currentUser
    if (!user) throw new Error('Oturum açık değil.')
    await adiKaydet(user, ad)
    kimlikStore.oturumuAyarla(oturumKullanicisi(user))
  }

  /** Hesap açıldıktan sonra ad kaydedilemezse kayıt geçerli kalır, ad Hesabım sayfasından eklenebilir. */
  async function adiKaydet(user: User, ad: string) {
    await Promise.allSettled([
      updateProfile(user, { displayName: ad }),
      ...(firestore ? [setDoc(doc(firestore, 'users', user.uid), { displayName: ad, updatedAt: serverTimestamp() })] : []),
    ])
  }

  async function cikisYap() {
    if (!auth) return
    await hesapKayitlariniBekle()
    await signOut(auth)
    kimlikStore.oturumuAyarla(null)
  }

  return { kimlikStore, oturumuBekle, kimlikIslemiYap, kodGonder, koduDogrula, adEkle, cikisYap }
}

function kimlikHataKodu(error: unknown): string | undefined {
  if (typeof error === 'object' && error !== null && 'code' in error && typeof error.code === 'string') {
    return error.code
  }
}

export function kimlikHataMesaji(error: unknown): string {
  switch (kimlikHataKodu(error)) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'E-posta adresini ve şifreni kontrol et.'
    case 'auth/invalid-verification-code':
      return 'Doğrulama kodu hatalı. Kontrol edip yeniden yaz.'
    case 'auth/code-expired':
      return 'Kodun süresi doldu. Yeni bir kod iste.'
    case 'auth/invalid-phone-number':
      return 'Geçerli bir cep telefonu numarası yaz.'
    case 'auth/email-already-in-use':
      return 'Bu e-posta adresiyle kayıtlı bir hesap var.'
    case 'auth/weak-password':
    case 'auth/password-does-not-meet-requirements':
      return 'Daha güçlü bir şifre seç.'
    case 'auth/invalid-email':
      return 'Geçerli bir e-posta adresi yaz.'
    case 'auth/too-many-requests':
      return 'Çok fazla deneme yapıldı. Bir süre sonra tekrar dene.'
    case 'auth/network-request-failed':
      return 'Kimlik doğrulama servisine ulaşılamadı. Bağlantıyı kontrol et.'
    default:
      return 'İşlem şu anda tamamlanamadı. Tekrar dene.'
  }
}
