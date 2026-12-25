/**
 * Firebase emülatörüne bir test kullanıcısı, adres ve örnek sipariş ekler.
 * Kayıtlar uygulamadaki gibi kullanıcının kendi oturumuyla yazılır, yani firestore.rules denetiminden geçer.
 */
import { readFileSync } from 'node:fs'

const proje = 'demo-kozmetik'
const authAdresi = 'http://127.0.0.1:9099'
const kimlikAdresi = authAdresi + '/identitytoolkit.googleapis.com/v1/accounts:'
const belgeler = 'projects/' + proje + '/databases/(default)/documents'
const veritabani = 'http://127.0.0.1:8080/v1/' + belgeler

/** Yalnızca bu bilgisayardaki emülatörde geçerli deneme bilgileri */
export const testKullanicisi = {
  ad: 'Örnek Kullanıcı', eposta: 'ornek@example.test', sifre: 'Deneme123', telefon: '+905000000001',
}

async function istek(adres, govde, token) {
  const yanit = await fetch(adres, {
    method: govde ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    ...(govde ? { body: JSON.stringify(govde) } : {}),
  })
  return { durum: yanit.status, veri: await yanit.json().catch(() => ({})) }
}

async function kimlik(islem, govde) {
  const { durum, veri } = await istek(kimlikAdresi + islem + '?key=demo-key', govde)
  if (durum !== 200) throw new Error(veri.error?.message ?? 'Auth emülatörü yanıt vermedi.')
  return veri
}

async function oturumAc() {
  const { eposta, sifre, telefon, ad } = testKullanicisi
  const giris = { email: eposta, password: sifre, returnSecureToken: true }
  const kayitli = await kimlik('signInWithPassword', giris).catch(() => null)
  if (kayitli) return kayitli

  const yeni = await kimlik('signUp', giris)
  await kimlik('update', { idToken: yeni.idToken, displayName: ad })
  const { sessionInfo } = await kimlik('sendVerificationCode', { phoneNumber: telefon, recaptchaToken: 'deneme' })
  const { veri } = await istek(authAdresi + '/emulator/v1/projects/' + proje + '/verificationCodes')
  const kod = veri.verificationCodes.findLast(({ phoneNumber }) => phoneNumber === telefon).code
  await kimlik('signInWithPhoneNumber', { sessionInfo, code: kod, idToken: yeni.idToken })
  return kimlik('signInWithPassword', giris)
}

function deger(veri) {
  if (Array.isArray(veri)) return { arrayValue: { values: veri.map(deger) } }
  if (typeof veri === 'object') return { mapValue: { fields: alanlar(veri) } }
  return typeof veri === 'number' ? { integerValue: String(veri) } : { stringValue: veri }
}
const alanlar = veri => Object.fromEntries(Object.entries(veri).map(([ad, icerik]) => [ad, deger(icerik)]))

async function belgeEkle(yol, veri, token, zamanAlani) {
  if ((await istek(veritabani + yol, undefined, token)).durum === 200) return
  const { durum, veri: yanit } = await istek(veritabani + ':commit', {
    writes: [{
      update: { name: belgeler + yol, fields: alanlar(veri) },
      ...(zamanAlani ? { updateTransforms: [{ fieldPath: zamanAlani, setToServerValue: 'REQUEST_TIME' }] } : {}),
    }],
  }, token)
  if (durum !== 200) throw new Error(yol + ' yazılamadı: ' + (yanit.error?.message ?? durum))
}

export async function ornekVeriyiEkle() {
  const { localId: uid, idToken: token } = await oturumAc()
  const kullanici = '/users/' + uid
  const adresId = 'OrnekAdres0000000001'
  const adres = {
    baslik: 'Ev', alici: testKullanicisi.ad, il: 'Manisa', ilce: 'Yunusemre',
    acikAdres: 'Örnek Mahallesi\nÖrnek Sokak No 1\n45030', telefon: '05000000001',
  }
  const urunler = JSON.parse(readFileSync(new URL('../app/data/makyaj-urunleri.json', import.meta.url), 'utf8'))
  const urun = urunler.find(({ id }) => id === '50787')
  const araToplamKurus = Math.round(urun.fiyat * 100)
  const kargoKurus = araToplamKurus >= 150000 ? 0 : 6990

  await belgeEkle(kullanici, { displayName: testKullanicisi.ad }, token, 'updatedAt')
  await belgeEkle(kullanici + '/addresses/' + adresId, adres, token)
  await belgeEkle(kullanici + '/orders/OrnekSiparis00000001', {
    adres, adresId, kargoKodu: 'standart',
    kalemler: [{ urunId: urun.id, ad: urun.ad, adet: 1, birimKurus: araToplamKurus, miktar: urun.miktar, gorsel: urun.gorsel }],
    araToplamKurus, kargoKurus, toplamKurus: araToplamKurus + kargoKurus, odemeTuru: 'demo', durum: 'alindi',
  }, token, 'olusturulma')

  await kurallariDene(kullanici)
}

/** Giriş yapmayan kişi ve başka bir hesap, test kullanıcısının hiçbir kaydını okuyamamalı. */
async function kurallariDene(kullanici) {
  const baskasi = await kimlik('signUp', { returnSecureToken: true })
  try {
    for (const yol of ['', '/orders', '/orders/OrnekSiparis00000001', '/addresses/OrnekAdres0000000001', '/carts/active', '/favorites/active', '/reviews/50787']) {
      for (const token of [undefined, baskasi.idToken]) {
        const { durum } = await istek(veritabani + kullanici + yol, undefined, token)
        if (durum !== 403) throw new Error('Güvenlik kuralları şu kaydı başkasına kapatmadı: ' + (yol || 'profil'))
      }
    }
  } finally {
    await kimlik('delete', { idToken: baskasi.idToken })
  }
}
