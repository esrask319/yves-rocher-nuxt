import type { SepetKalemi, SepetUrunAdayi } from '~/types/urun'

function kayit(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function gecerliFiyat(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function dogalSayi(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}

/** Yalnızca projedeki veya güvenli bağlantılı görselleri kabul eder. */
function urunGorseli(...adaylar: unknown[]): string | undefined {
  return adaylar.find((yol): yol is string =>
    typeof yol === 'string' && yol.length <= 1000 && /^(\/images\/|https:\/\/)/.test(yol))
}

export function sepetUrununuAl(veri: unknown): SepetKalemi['urun'] | null {
  if (!kayit(veri)) return null
  const { id, ad, fiyat, stok, stokta, kampanya, kampanyaliFiyat, kampanyaAdedi, koleksiyonKampanyasi } = veri
  if ((typeof id !== 'string' && !dogalSayi(id)) || typeof ad !== 'string' || !ad || !gecerliFiyat(fiyat)) return null
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(String(id))) return null

  const gorsel = urunGorseli(veri.gorsel, veri.yedekGorsel)
  const miktar = [veri.miktar, veri.hacim].find(deger => typeof deger === 'string' && deger.length > 0 && deger.length <= 60)
  const oncekiFiyat = kayit(veri.fiyatKarsilastirmasi) ? veri.fiyatKarsilastirmasi.oncekiFiyat : undefined

  return {
    id: String(id),
    ad,
    fiyat,
    ...(gorsel ? { gorsel } : {}),
    ...(typeof miktar === 'string' ? { miktar } : {}),
    ...(gecerliFiyat(oncekiFiyat) && oncekiFiyat > fiyat ? { fiyatKarsilastirmasi: { oncekiFiyat } } : {}),
    ...(dogalSayi(stok) ? { stok } : {}),
    ...(typeof stokta === 'boolean' ? { stokta } : {}),
    ...(gecerliFiyat(kampanyaliFiyat) && dogalSayi(kampanyaAdedi) && kampanyaAdedi > 0
      ? { kampanyaliFiyat, kampanyaAdedi } : {}),
    ...(kayit(kampanya) && dogalSayi(kampanya.enAzAdet) && kampanya.enAzAdet > 0 && gecerliFiyat(kampanya.birimFiyat)
      ? { kampanya: { enAzAdet: kampanya.enAzAdet, birimFiyat: kampanya.birimFiyat } } : {}),
    ...(kayit(koleksiyonKampanyasi) && typeof koleksiyonKampanyasi.metin === 'string' ? {
      koleksiyonKampanyasi: {
        metin: koleksiyonKampanyasi.metin,
        ...(gecerliFiyat(koleksiyonKampanyasi.birimFiyat) ? { birimFiyat: koleksiyonKampanyasi.birimFiyat } : {}),
        ...(typeof koleksiyonKampanyasi.ozel === 'boolean' ? { ozel: koleksiyonKampanyasi.ozel } : {}),
      },
    } : {}),
  }
}

export function sepetKalemleriniOku(veri: unknown): SepetKalemi[] {
  if (!Array.isArray(veri)) return []
  const kalemler = new Map<string, SepetKalemi>()
  for (const item of veri as unknown[]) {
    if (!kayit(item) || !dogalSayi(item.adet) || item.adet < 1) continue
    const urun = sepetUrununuAl(item.urun)
    if (urun) kalemler.set(String(urun.id), { urun, adet: item.adet })
  }
  return [...kalemler.values()]
}

export function sepetleriBirlestir(kayitli: SepetKalemi[], misafir: SepetKalemi[]): SepetKalemi[] {
  const sonuc = new Map(kayitli.map(kalem => [String(kalem.urun.id), kalem]))
  for (const kalem of misafir) {
    const id = String(kalem.urun.id)
    const mevcut = sonuc.get(id)
    if (mevcut) sonuc.set(id, { ...mevcut, adet: Math.max(mevcut.adet, kalem.adet) })
    else sonuc.set(id, kalem)
  }
  return [...sonuc.values()]
}

export function sepetStokSiniri(urun: SepetUrunAdayi): number {
  if (urun.stokta === false) return 0
  if (typeof urun.stok === 'number' && Number.isFinite(urun.stok)) {
    return Math.max(0, Math.floor(urun.stok))
  }
  return urun.stokta ? Infinity : 0
}

export function sepetBirimFiyati({ urun, adet }: SepetKalemi): number {
  if (urun.kampanya && adet >= urun.kampanya.enAzAdet) return urun.kampanya.birimFiyat
  if (urun.kampanyaliFiyat != null && urun.kampanyaAdedi != null && adet >= urun.kampanyaAdedi) {
    return urun.kampanyaliFiyat
  }
  if (urun.koleksiyonKampanyasi?.birimFiyat != null && adet >= 2) {
    return urun.koleksiyonKampanyasi.birimFiyat
  }
  return urun.fiyat
}

export function sepetSatirTutari(kalem: SepetKalemi): number {
  return Math.round(sepetBirimFiyati(kalem) * 100) * kalem.adet
}
