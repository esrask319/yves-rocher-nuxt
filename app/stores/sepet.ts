import { computed, shallowRef } from 'vue'
import { defineStore } from 'pinia'
import type { SepeteEklenenUrun, SepetKalemi, SepetUrunAdayi, Urun } from '~/types/urun'
import { hesapListesiOlustur } from '~/utils/hesap-listesi'
import { sepetleriBirlestir, sepetSatirTutari, sepetStokSiniri, sepetUrununuAl } from '~/utils/sepet'

export const useSepetStore = defineStore('sepet', () => {
  const { liste: sepet, durum, hata, kaydedilenIslemSayisi, hesabaBagla, yenidenYukle, degistir, kaydiBekle } =
    hesapListesiOlustur<SepetKalemi>('Sepet', sepetleriBirlestir)
  const sepetAdetToplami = computed(() => sepet.value.reduce((toplam, kalem) => toplam + kalem.adet, 0))
  const araToplam = computed(() => sepet.value.reduce((toplam, kalem) => toplam + sepetSatirTutari(kalem), 0) / 100)
  const kaydediliyor = computed(() => kaydedilenIslemSayisi.value > 0)

  /** Son eklenen ürün, arayüzde sepet panelini açar. */
  const sonEklenen = shallowRef<SepeteEklenenUrun | null>(null)

  function urunAdedi(urunId: Urun['id']): number {
    return sepet.value.find(kalem => kalem.urun.id === String(urunId))?.adet ?? 0
  }

  function eklenebilir(urun: SepetUrunAdayi, adet = 1): boolean {
    return typeof urun.fiyat === 'number' && Number.isFinite(urun.fiyat) && urun.fiyat >= 0 &&
      Number.isSafeInteger(adet) && adet > 0 && urunAdedi(urun.id) + adet <= sepetStokSiniri(urun)
  }

  async function sepeteEkle(urun: SepeteEklenenUrun, adet = 1) {
    const aday = sepetUrununuAl(urun)
    if (!aday || !Number.isSafeInteger(adet) || adet < 1) return false

    const eklendi = await degistir((liste) => {
      const mevcut = liste.find(kalem => kalem.urun.id === aday.id)
      const yeniAdet = (mevcut?.adet ?? 0) + adet
      if (yeniAdet > sepetStokSiniri(aday)) return liste
      if (!mevcut) return [...liste, { urun: aday, adet }]
      return liste.map(kalem => kalem === mevcut ? { ...kalem, adet: yeniAdet } : kalem)
    })
    if (eklendi) sonEklenen.value = { ...urun }
    return eklendi
  }

  function sepettenKaldir(urunId: Urun['id']) {
    return degistir(liste => liste.filter(kalem => kalem.urun.id !== String(urunId)))
  }

  function sepetAdetDegistir(urunId: Urun['id'], degisim: number) {
    if (!Number.isSafeInteger(degisim) || degisim === 0) return Promise.resolve(false)
    return degistir((liste) => {
      const mevcut = liste.find(kalem => kalem.urun.id === String(urunId))
      if (!mevcut) return liste
      const yeniAdet = mevcut.adet + degisim
      if (yeniAdet <= 0) return liste.filter(kalem => kalem !== mevcut)
      if (degisim > 0 && yeniAdet > sepetStokSiniri(mevcut.urun)) return liste
      return liste.map(kalem => kalem === mevcut ? { ...kalem, adet: yeniAdet } : kalem)
    })
  }

  return {
    sepet, durum, hata, kaydediliyor, sepetAdetToplami, araToplam, sonEklenen, urunAdedi, eklenebilir,
    sepeteEkle, sepettenKaldir, sepetAdetDegistir, hesabaBagla, yenidenYukle, kaydiBekle,
  }
})
