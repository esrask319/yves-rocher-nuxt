import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Urun } from '../types/urun'

export type SiralamaTuru = 'varsayilan' | 'fiyat-artan' | 'fiyat-azalan'

export const useMagazaStore = defineStore('magaza', () => {
  const hediyeSetleri = ref<Urun[]>([])
  const yilbasiKoleksiyonu = ref<Urun[]>([])
  const tumUrunler = ref<Urun[]>([])
  const urunAdetleri = ref<Record<string | number, number>>({})

  const aramaMetni = ref<string>('')
  const seciliKategoriler = ref<string[]>([])
  const maksimumFiyat = ref<number>(10000)
  const siralama = ref<SiralamaTuru>('varsayilan')
  const seciliKoleksiyonSerisi = ref<string>('Yaban Mersini Ormanı')
  const firebaseAktif = ref<boolean>(false)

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
    urunAdetleri,
    aramaMetni,
    seciliKategoriler,
    maksimumFiyat,
    siralama,
    seciliKoleksiyonSerisi,
    firebaseAktif,
    koleksiyonlariAyarla,
    urunAdediniAyarla,
    koleksiyonSerisiDegistir,
    filtreleriSifirla
  }
})
