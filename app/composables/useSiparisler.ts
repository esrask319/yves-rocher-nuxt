import { computed } from 'vue'
import { collection, doc, getDoc, getDocs, orderBy, query, runTransaction, serverTimestamp, type DocumentSnapshot } from 'firebase/firestore'
import { useKimlikStore } from '~/stores/kimlik'
import type { AdresBilgileri, Siparis, SiparisBilgileri, SiparisTaslagi } from '~/types/siparis'
import { adresBilgileriniAl } from '~/utils/adres'
import { hesapListesiBelgesi, hesapListesiVerisi } from '~/utils/firestore-hesap-listesi'
import { sepetKalemleriniOku } from '~/utils/sepet'
import { kargoKurus, siparisAraToplamKurus, siparisKalemleri } from '~/utils/siparis'

function siparisiAl(belge: DocumentSnapshot): Siparis | null {
  const veri = belge.data()
  if (!veri) return null
  return {
    ...(veri as SiparisBilgileri),
    id: belge.id,
    olusturulma: veri.olusturulma?.toDate() ?? null,
  }
}

export function useSiparisler() {
  const { $firestore: firestore } = useNuxtApp()
  const kimlikStore = useKimlikStore()
  const uid = computed(() => kimlikStore.kullanici?.uid)
  const kullanilabilir = Boolean(firestore)

  async function listele(): Promise<Siparis[]> {
    const oturumId = uid.value
    if (!firestore || !oturumId) return []
    const belgeler = await getDocs(query(collection(firestore, 'users', oturumId, 'orders'), orderBy('olusturulma', 'desc')))
    return belgeler.docs.flatMap((belge) => {
      const siparis = siparisiAl(belge)
      return siparis ? [siparis] : []
    })
  }

  async function getir(id: string): Promise<Siparis | null> {
    const oturumId = uid.value
    if (!firestore || !oturumId || !/^[A-Za-z0-9]{20}$/.test(id)) return null
    return siparisiAl(await getDoc(doc(firestore, 'users', oturumId, 'orders', id)))
  }

  function taslakIdOlustur(): string {
    const oturumId = uid.value
    if (!firestore || !oturumId) throw new Error('Sipariş oluşturmak için Firestore ve açık oturum gerekli.')
    return doc(collection(firestore, 'users', oturumId, 'orders')).id
  }

  async function olustur(taslak: SiparisTaslagi): Promise<Siparis> {
    const oturumId = uid.value
    if (!firestore || !oturumId) throw new Error('Sipariş oluşturmak için Firestore ve açık oturum gerekli.')

    const siparisRef = doc(firestore, 'users', oturumId, 'orders', taslak.id)
    const adresRef = doc(firestore, 'users', oturumId, 'addresses', taslak.adresId)
    const sepetRef = hesapListesiBelgesi(firestore, oturumId, 'carts')
    return runTransaction(firestore, async (islem) => {
      const kayitli = siparisiAl(await islem.get(siparisRef))
      if (kayitli) return kayitli

      const [adresBelgesi, sepetBelgesi] = await Promise.all([islem.get(adresRef), islem.get(sepetRef)])
      if (!adresBelgesi.exists()) throw new Error('Teslimat adresi bulunamadı.')

      const sepet = sepetKalemleriniOku(sepetBelgesi.data()?.items)
      const istenen = new Map(taslak.kalemler.map(kalem => [String(kalem.urunId), kalem]))
      const satinAlinan = sepet.flatMap((kalem) => {
        const istek = istenen.get(String(kalem.urun.id))
        return istek && istek.adet <= kalem.adet ? [{ ...kalem, adet: istek.adet }] : []
      })
      const kalemler = siparisKalemleri(satinAlinan)
      if (kalemler.length !== taslak.kalemler.length || kalemler.some(kalem =>
        kalem.birimKurus !== istenen.get(String(kalem.urunId))?.birimKurus)) {
        throw new Error('Sepet değişti. Güncel ürünleri ve toplamı kontrol et.')
      }

      const kalanSepet = sepet.flatMap((kalem) => {
        const adet = kalem.adet - (istenen.get(String(kalem.urun.id))?.adet ?? 0)
        return adet > 0 ? [{ ...kalem, adet }] : []
      })
      const adres = adresBilgileriniAl(adresBelgesi.data() as AdresBilgileri)
      const araToplamKurus = siparisAraToplamKurus(kalemler)
      const gonderimKurus = kargoKurus(taslak.kargoKodu, araToplamKurus)
      const siparis: SiparisBilgileri = {
        adres,
        adresId: taslak.adresId,
        kargoKodu: taslak.kargoKodu,
        kalemler,
        araToplamKurus,
        kargoKurus: gonderimKurus,
        toplamKurus: araToplamKurus + gonderimKurus,
        odemeTuru: 'demo',
        durum: 'alindi',
      }
      islem.set(siparisRef, { ...siparis, olusturulma: serverTimestamp() })
      islem.set(sepetRef, hesapListesiVerisi(kalanSepet))
      return { ...siparis, id: taslak.id, olusturulma: null }
    })
  }

  return { kullanilabilir, listele, getir, taslakIdOlustur, olustur }
}
