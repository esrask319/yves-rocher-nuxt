import type { DenemeKarti } from '~/types/siparis'

/** Ödeme simülasyonunda kabul edilen tek kart. Gerçek kart numaraları reddedilir. */
export const denemeKartNumarasi = '4242 4242 4242 4242'

export function bosKart(): DenemeKarti {
  return { adSoyad: '', numara: '', sonKullanma: '', cvv: '' }
}

function rakamlar(deger: string, enFazla: number): string {
  return deger.replace(/\D/g, '').slice(0, enFazla)
}

export function kartNumarasiniBicimle(deger: string): string {
  return rakamlar(deger, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
}

export function sonKullanmayiBicimle(deger: string): string {
  const sayi = rakamlar(deger, 4)
  return sayi.length > 2 ? sayi.slice(0, 2) + '/' + sayi.slice(2) : sayi
}

export function cvvBicimle(deger: string): string {
  return rakamlar(deger, 3)
}

export function kartHatalari(kart: DenemeKarti, bugun = new Date()): Partial<Record<keyof DenemeKarti, string>> {
  const hatalar: Partial<Record<keyof DenemeKarti, string>> = {}
  if (kart.adSoyad.trim().length < 2) hatalar.adSoyad = 'Kart üzerindeki adı girin.'

  if (rakamlar(kart.numara, 16).length < 16) hatalar.numara = '16 haneli kart numarasını girin.'
  else if (kart.numara !== denemeKartNumarasi) {
    hatalar.numara = 'Gerçek kart numarası girmeyin. Yukarıdaki deneme kartını kullanın.'
  }

  const [, ay, yil] = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(kart.sonKullanma) ?? []
  if (!ay || !yil) hatalar.sonKullanma = 'Son kullanma tarihini AA/YY olarak girin.'
  else if (new Date(2000 + Number(yil), Number(ay), 1) <= bugun) hatalar.sonKullanma = 'Kartın son kullanma tarihi geçmiş.'

  if (!/^\d{3}$/.test(kart.cvv)) hatalar.cvv = '3 haneli güvenlik kodunu girin.'
  return hatalar
}
