import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { MagazaPenceresi } from '~/types/arayuz'
import type { HizliUrun } from '~/types/urun'

export const useArayuzStore = defineStore('arayuz', () => {
  const bildirim = ref('')
  const pencere = ref<MagazaPenceresi | null>(null)
  let zamanlayici: number | undefined

  function bildir(metin: string) {
    bildirim.value = metin
    if (import.meta.client) {
      window.clearTimeout(zamanlayici)
      zamanlayici = window.setTimeout(temizle, 3500)
    }
  }

  function temizle() {
    bildirim.value = ''
    if (import.meta.client) window.clearTimeout(zamanlayici)
  }

  function pencereyiAc(icerik: MagazaPenceresi) {
    pencere.value = icerik
  }

  function pencereyiKapat() {
    pencere.value = null
  }

  function urunuIncele(urun: HizliUrun, detayYolu?: string) {
    pencereyiAc({ tur: 'urun', urun, detayYolu })
  }

  return { bildirim, pencere, bildir, temizle, pencereyiAc, pencereyiKapat, urunuIncele }
})
