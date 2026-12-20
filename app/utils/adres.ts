import type { AdresBilgileri } from '~/types/siparis'

type AdresAlani = keyof AdresBilgileri

export const adresAlanlari = [
  { ad: 'baslik', etiket: 'Adres başlığı', min: 2, max: 50, otomatik: 'off' },
  { ad: 'alici', etiket: 'Ad soyad', min: 2, max: 80, otomatik: 'shipping name' },
  { ad: 'il', etiket: 'İl', min: 2, max: 60, otomatik: 'shipping address-level1' },
  { ad: 'ilce', etiket: 'İlçe', min: 2, max: 60, otomatik: 'shipping address-level2' },
  { ad: 'acikAdres', etiket: 'Açık adres', min: 5, max: 250, otomatik: 'shipping street-address' },
  { ad: 'telefon', etiket: 'Telefon', min: 10, max: 24, otomatik: 'shipping tel' },
] as const satisfies readonly { ad: AdresAlani, etiket: string, min: number, max: number, otomatik: string }[]

export function bosAdres(): AdresBilgileri {
  return { baslik: '', alici: '', il: '', ilce: '', acikAdres: '', telefon: '' }
}

export function adresiDuzelt(adres: AdresBilgileri): AdresBilgileri {
  return {
    baslik: adres.baslik.trim(),
    alici: adres.alici.trim(),
    il: adres.il.trim(),
    ilce: adres.ilce.trim(),
    acikAdres: adres.acikAdres.trim(),
    telefon: adres.telefon.replace(/[\s().-]/g, ''),
  }
}

export function adresHatalari(adres: AdresBilgileri): Partial<Record<AdresAlani, string>> {
  const hatalar: Partial<Record<AdresAlani, string>> = {}
  for (const { ad, etiket, min, max } of adresAlanlari) {
    if (!adres[ad]) hatalar[ad] = etiket + ' alanını doldurun.'
    else if (ad === 'telefon' && !/^\+?[0-9]{10,15}$/.test(adres.telefon)) {
      hatalar.telefon = 'Telefon numarasını alan koduyla girin.'
    } else if (adres[ad].length < min || adres[ad].length > max) {
      hatalar[ad] = etiket + ' ' + min + ' ile ' + max + ' karakter arasında olmalı.'
    }
  }
  return hatalar
}

export function adresBilgileriniAl(adres: AdresBilgileri): AdresBilgileri {
  const { baslik, alici, il, ilce, acikAdres, telefon } = adres
  return { baslik, alici, il, ilce, acikAdres, telefon }
}
