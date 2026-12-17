import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Urun } from '../types/urun'

export type SiralamaTuru = 'varsayilan' | 'fiyat-artan' | 'fiyat-azalan'

export interface SepetKalemi {
  urun: Urun
  adet: number
}

export const useMagazaStore = defineStore('magaza', () => {
  const hediyeSetleri = ref<Urun[]>([])
  const yilbasiKoleksiyonu = ref<Urun[]>([])
  const tumUrunler = ref<Urun[]>([])
  const sepet = ref<SepetKalemi[]>([])
  const favoriler = ref<(string | number)[]>([])
  const urunAdetleri = ref<Record<string | number, number>>({})

  const aramaMetni = ref<string>('')
  const seciliKategoriler = ref<string[]>([])
  const maksimumFiyat = ref<number>(10000)
  const siralama = ref<SiralamaTuru>('varsayilan')
  const seciliKoleksiyonSerisi = ref<string>('Yaban Mersini Ormanı')
  const firebaseAktif = ref<boolean>(false)

  const sepetAdetToplami = computed<number>(() =>
    sepet.value.reduce((toplam, kalem) => toplam + kalem.adet, 0)
  )

  function koleksiyonlariAyarla(
    hediyeListesi: Urun[] | null | undefined,
    yilbasiListesi: Urun[] | null | undefined,
    katalogListesi: Urun[] | null | undefined = []
  ) {
    if (hediyeListesi) {
      hediyeSetleri.value = hediyeListesi
    }
    if (yilbasiListesi) {
      yilbasiKoleksiyonu.value = yilbasiListesi
    }
    if (katalogListesi && katalogListesi.length > 0) {
      tumUrunler.value = katalogListesi
    }
  }

  function urunAdediniAyarla(urunId: string | number, adet: number) {
    urunAdetleri.value[urunId] = Math.max(1, adet)
  }

  function sepeteEkle(urun: Urun, adet = 1) {
    const eklenecekAdet = Math.max(1, adet)
    const mevcut = sepet.value.find((kalem) => kalem.urun.id === urun.id)
    if (mevcut) {
      mevcut.adet += eklenecekAdet
      return
    }
    sepet.value.push({ urun, adet: eklenecekAdet })
  }

  function sepettenKaldir(urunId: string | number) {
    sepet.value = sepet.value.filter((kalem) => kalem.urun.id !== urunId)
  }

  function sepetAdetDegistir(urunId: string | number, degisim: number) {
    const mevcut = sepet.value.find((kalem) => kalem.urun.id === urunId)
    if (!mevcut) return
    const yeniAdet = mevcut.adet + degisim
    if (yeniAdet <= 0) {
      sepettenKaldir(urunId)
      return
    }
    mevcut.adet = yeniAdet
  }

  function favoriDegistir(urunId: string | number) {
    if (favoriler.value.includes(urunId)) {
      favoriler.value = favoriler.value.filter((id) => id !== urunId)
      return
    }
    favoriler.value.push(urunId)
  }

  function koleksiyonSerisiDegistir(seri: string) {
    seciliKoleksiyonSerisi.value = seri
  }

  function filtreleriSifirla() {
    aramaMetni.value = ''
    seciliKategoriler.value = []
    maksimumFiyat.value = 10000
    siralama.value = 'varsayilan'
  }

  return {
    hediyeSetleri,
    yilbasiKoleksiyonu,
    tumUrunler,
    sepet,
    favoriler,
    urunAdetleri,
    aramaMetni,
    seciliKategoriler,
    maksimumFiyat,
    siralama,
    seciliKoleksiyonSerisi,
    firebaseAktif,
    sepetAdetToplami,
    koleksiyonlariAyarla,
    urunAdediniAyarla,
    sepeteEkle,
    sepettenKaldir,
    sepetAdetDegistir,
    favoriDegistir,
    koleksiyonSerisiDegistir,
    filtreleriSifirla
  }
})