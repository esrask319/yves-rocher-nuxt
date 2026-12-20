import { computed } from 'vue'
import { defineStore } from 'pinia'
import type { FavoriUrun } from '~/types/hesap-verileri'
import type { UrunKartiVerisi } from '~/types/urun'
import { hesapListesiOlustur } from '~/utils/hesap-listesi'
import { favorileriOku } from '~/utils/favoriler'
import { urunDetayYolu } from '~/utils/katalog-yollari'

export const useFavorilerStore = defineStore('favoriler', () => {
  const { liste: favoriler, durum, hata, hesabaBagla, yenidenYukle, degistir, kaydiBekle } = hesapListesiOlustur<FavoriUrun>(
    'Favoriler',
    (kayitli, misafir) => favorileriOku([...misafir, ...kayitli]),
  )
  const favoriIdleri = computed(() => new Set(favoriler.value.map(urun => urun.id)))

  function favoriyiDegistir(urun: Pick<UrunKartiVerisi, 'id' | 'ad' | 'gorsel'>, yol = urunDetayYolu(urun.id)) {
    const aday = favorileriOku([{ ...urun, id: String(urun.id), yol }])[0]
    if (!aday) return Promise.resolve(false)
    return degistir(liste => liste.some(kayit => kayit.id === aday.id)
      ? liste.filter(kayit => kayit.id !== aday.id)
      : [...liste, aday])
  }

  function kaldir(id: string) {
    return degistir(liste => liste.filter(urun => urun.id !== id))
  }

  return { favoriler, favoriIdleri, durum, hata, hesabaBagla, yenidenYukle, favoriyiDegistir, kaldir, kaydiBekle }
})
