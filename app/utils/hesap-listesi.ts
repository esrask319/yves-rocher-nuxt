import { ref, shallowRef } from 'vue'
import type { HesapListesiDeposu } from '~/types/hesap-verileri'

interface Baglanti<T> {
  depo: HesapListesiDeposu<T>
  misafir: T[]
  sira: Promise<boolean>
  dinlemeyiBirak?: () => void
}

export function hesapListesiOlustur<T>(adi: string, birlestir: (kayitli: T[], misafir: T[]) => T[]) {
  const liste = shallowRef<T[]>([])
  const durum = ref<'yerel' | 'yukleniyor' | 'hazir' | 'hata'>('yerel')
  const kaydedilenIslemSayisi = ref(0)
  const hata = ref('')
  let aktif: Baglanti<T> | null = null

  function baglantiHatasi(baglanti: Baglanti<T>) {
    if (baglanti !== aktif) return
    durum.value = 'hata'
    hata.value = adi + ' hesaptan yüklenemedi. Bağlantıyı kontrol edip tekrar dene.'
  }

  async function yukle(baglanti: Baglanti<T>) {
    durum.value = 'yukleniyor'
    hata.value = ''
    try {
      const sonuc = baglanti.misafir.length
        ? (await baglanti.depo.degistir(kayitli => birlestir(kayitli, baglanti.misafir))).liste
        : await baglanti.depo.getir()
      if (baglanti !== aktif) return false
      baglanti.misafir = []
      liste.value = sonuc
      durum.value = 'hazir'
      baglanti.dinlemeyiBirak = baglanti.depo.dinle((veri) => {
        if (baglanti === aktif) liste.value = veri
      }, () => baglantiHatasi(baglanti))
      return true
    } catch {
      baglantiHatasi(baglanti)
      return false
    }
  }

  function hesabaBagla(depo: HesapListesiDeposu<T> | null) {
    if (aktif) {
      aktif.dinlemeyiBirak?.()
      liste.value = []
    }
    aktif = null
    hata.value = ''
    kaydedilenIslemSayisi.value = 0
    if (!depo) {
      durum.value = 'yerel'
      return
    }
    const baglanti = { depo, misafir: liste.value, sira: Promise.resolve(true) }
    aktif = baglanti
    baglanti.sira = yukle(baglanti)
  }

  function yenidenYukle() {
    if (!aktif || durum.value !== 'hata') return
    aktif.dinlemeyiBirak?.()
    aktif.sira = yukle(aktif)
    return aktif.sira
  }

  function degistir(islem: (mevcut: T[]) => T[]) {
    const baglanti = aktif
    if (!baglanti) {
      const onceki = liste.value
      liste.value = islem(onceki)
      return Promise.resolve(liste.value !== onceki)
    }

    kaydedilenIslemSayisi.value++
    const sonuc = baglanti.sira.then(async () => {
      if (baglanti !== aktif || durum.value !== 'hazir') return false
      try {
        hata.value = ''
        const { degisti } = await baglanti.depo.degistir(islem)
        return degisti
      } catch {
        if (baglanti === aktif) hata.value = adi + ' kaydedilemedi. Tekrar dene.'
        return false
      }
    }).finally(() => {
      if (baglanti === aktif) kaydedilenIslemSayisi.value--
    })
    baglanti.sira = sonuc
    return sonuc
  }

  function kaydiBekle() {
    return aktif?.sira ?? Promise.resolve(true)
  }

  return { liste, durum, hata, kaydedilenIslemSayisi, hesabaBagla, yenidenYukle, degistir, kaydiBekle }
}
