import { bilgiSayfalari } from '~/data/bilgi-sayfalari'

export function useBilgiSayfasi(anahtar: keyof typeof bilgiSayfalari) {
  const sayfa = bilgiSayfalari[anahtar]
  useSeoMeta({
    title: sayfa.baslik,
    description: sayfa.aciklama,
    ogTitle: sayfa.baslik,
    ogDescription: sayfa.aciklama,
  })
  return sayfa
}
