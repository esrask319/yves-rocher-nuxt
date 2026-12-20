import { doc, getDocFromServer, onSnapshot, runTransaction, serverTimestamp, type Firestore } from 'firebase/firestore'
import type { HesapListesiDeposu } from '~/types/hesap-verileri'

type HesapKoleksiyonu = 'carts' | 'favorites'

export function hesapListesiBelgesi(firestore: Firestore, uid: string, koleksiyon: HesapKoleksiyonu) {
  return doc(firestore, 'users', uid, koleksiyon, 'active')
}

export function hesapListesiVerisi<T>(items: T[]) {
  return { items, updatedAt: serverTimestamp() }
}

export function firestoreHesapListesi<T>(
  firestore: Firestore,
  uid: string,
  koleksiyon: HesapKoleksiyonu,
  veriyiOku: (veri: unknown) => T[],
): HesapListesiDeposu<T> {
  const belge = hesapListesiBelgesi(firestore, uid, koleksiyon)
  return {
    async getir() {
      return veriyiOku((await getDocFromServer(belge)).data()?.items)
    },
    degistir(uygula) {
      return runTransaction(firestore, async (islem) => {
        const onceki = veriyiOku((await islem.get(belge)).data()?.items)
        const sonraki = uygula(onceki)
        const degisti = sonraki !== onceki
        if (degisti) islem.set(belge, hesapListesiVerisi(sonraki))
        return { liste: sonraki, degisti }
      })
    },
    dinle(guncelle, hata) {
      return onSnapshot(belge, { includeMetadataChanges: true }, (sonuc) => {
        if (!sonuc.metadata.fromCache && !sonuc.metadata.hasPendingWrites) {
          guncelle(veriyiOku(sonuc.data()?.items))
        }
      }, hata)
    },
  }
}
