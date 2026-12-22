import type { AdresBilgileri, AdresFormBilgileri } from '~/types/siparis'

export type AdresFormAlani = keyof AdresFormBilgileri
export type AdresFormHatalari = Partial<Record<AdresFormAlani, string>>

export const adresFormAlanlari = [
  { ad: 'baslik', etiket: 'Adres Adı', ornek: 'Adres Adınız', min: 2, max: 50, otomatik: 'off', aciklama: 'Örneğin Ev veya İş. Adres defterinizde bu adla görünür.' },
  { ad: 'ad', etiket: 'Ad', min: 2, max: 39, otomatik: 'shipping given-name' },
  { ad: 'soyad', etiket: 'Soyad', min: 2, max: 39, otomatik: 'shipping family-name', ayir: true },
  { ad: 'il', etiket: 'Şehir', min: 2, max: 60, otomatik: 'shipping address-level1' },
  { ad: 'ilce', etiket: 'İlçe', min: 2, max: 60, otomatik: 'shipping address-level2' },
  { ad: 'mahalle', etiket: 'Mahalle / Köy', min: 2, max: 80, otomatik: 'shipping address-level3' },
  { ad: 'sokak', etiket: 'Cadde/Sokak, Bina, Daire No', min: 5, max: 150, otomatik: 'shipping street-address' },
  { ad: 'postaKodu', etiket: 'Posta Kodu', min: 5, max: 5, otomatik: 'shipping postal-code', sayisal: true },
  { ad: 'telefon', etiket: 'Telefon Numarası', min: 10, max: 24, otomatik: 'shipping tel', sayisal: true, aciklama: 'Teslimatla ilgili bir sorun olursa bu numara kullanılır.' },
] as const satisfies readonly {
  ad: AdresFormAlani, etiket: string, min: number, max: number, otomatik: string
  ornek?: string, aciklama?: string, sayisal?: boolean, ayir?: boolean
}[]

/** Mahalle, sokak ve posta kodu kayıtta `acikAdres` alanında ayrı satırlar olarak tutulur. */
export function adresFormuOlustur(adres?: AdresBilgileri): AdresFormBilgileri {
  const adlar = adres?.alici.split(' ') ?? []
  const soyad = adlar.length > 1 ? adlar.pop() ?? '' : ''
  const satirlar = adres?.acikAdres.split('\n') ?? []
  const [mahalle, sokak, postaKodu] = satirlar.length === 3 ? satirlar : ['', satirlar.join(' '), '']
  return {
    baslik: adres?.baslik ?? '',
    ad: adlar.join(' '),
    soyad,
    il: adres?.il ?? '',
    ilce: adres?.ilce ?? '',
    mahalle: mahalle ?? '',
    sokak: sokak ?? '',
    postaKodu: postaKodu ?? '',
    telefon: adres?.telefon ?? '',
  }
}

function duzelt(form: AdresFormBilgileri, alan: AdresFormAlani): string {
  const deger = form[alan].replace(/\s+/g, ' ').trim()
  return alan === 'telefon' ? deger.replace(/[\s().-]/g, '') : deger
}

export function adresFormHatasi(form: AdresFormBilgileri, alan: AdresFormAlani): string {
  const { etiket, min, max } = adresFormAlanlari.find(({ ad }) => ad === alan)!
  const deger = duzelt(form, alan)
  if (!deger) return etiket + ' alanını doldurun.'
  if (alan === 'telefon') return /^\+?[0-9]{10,15}$/.test(deger) ? '' : 'Telefon numarasını alan koduyla girin.'
  if (alan === 'postaKodu') return /^\d{5}$/.test(deger) ? '' : 'Posta kodu 5 rakamdan oluşmalı.'
  return deger.length < min || deger.length > max ? etiket + ' ' + min + ' ile ' + max + ' karakter arasında olmalı.' : ''
}

export function formdanAdres(form: AdresFormBilgileri): AdresBilgileri {
  return {
    baslik: duzelt(form, 'baslik'),
    alici: duzelt(form, 'ad') + ' ' + duzelt(form, 'soyad'),
    il: duzelt(form, 'il'),
    ilce: duzelt(form, 'ilce'),
    acikAdres: [duzelt(form, 'mahalle'), duzelt(form, 'sokak'), duzelt(form, 'postaKodu')].join('\n'),
    telefon: duzelt(form, 'telefon'),
  }
}

/** Kayıttan önce uygulanan ve Firestore kurallarıyla aynı sınırları kullanan denetim */
export function adresGecerli(adres: AdresBilgileri): boolean {
  const sinirlar: [string, number, number][] = [
    [adres.baslik, 2, 50], [adres.alici, 2, 80], [adres.il, 2, 60], [adres.ilce, 2, 60], [adres.acikAdres, 5, 250],
  ]
  return sinirlar.every(([deger, min, max]) => deger.length >= min && deger.length <= max) &&
    /^\+?[0-9]{10,15}$/.test(adres.telefon)
}

export function adresMetni({ acikAdres, ilce, il }: AdresBilgileri): string {
  return [...acikAdres.split('\n'), ilce + ' / ' + il].join(', ')
}

export function adresBilgileriniAl(adres: AdresBilgileri): AdresBilgileri {
  const { baslik, alici, il, ilce, acikAdres, telefon } = adres
  return { baslik, alici, il, ilce, acikAdres, telefon }
}
