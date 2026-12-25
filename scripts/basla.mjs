/**
 * npm run basla     Firebase emülatörü, Express ve Nuxt'u birlikte açar.
 * npm run firebase  Yalnızca Firebase emülatörünü açar.
 * İkisi de Ctrl+C ile kapanır, hesaplar .data/firebase klasöründe saklanır.
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { setTimeout as bekle } from 'node:timers/promises'
import { ornekVeriyiEkle, testKullanicisi } from './ornek-veri.mjs'

const kayitYolu = '.data/firebase'
const sadeceFirebase = process.argv.includes('--firebase')
let emulatorAcik = true

const calistir = komut => spawn(komut, { shell: true, stdio: 'inherit' })

function firebaseAc() {
  mkdirSync('.data', { recursive: true })
  const surec = calistir([
    'npx --yes firebase-tools@15.40.0 emulators:start --only "auth,firestore" --project demo-kozmetik',
    '--export-on-exit=' + kayitYolu,
    ...(existsSync(kayitYolu + '/firebase-export-metadata.json') ? ['--import=' + kayitYolu] : []),
  ].join(' '))
  surec.on('exit', () => {
    emulatorAcik = false
    if (!kapaniyor) console.error('\nFirebase emülatörü kapandı. JDK 21 kurulu mu, 9099 ve 8080 portları boş mu kontrol et. Katalog sayfaları girişsiz çalışır.\n')
  })
}

async function hazirMi(adres) {
  return fetch(adres).then(() => true, () => false)
}

async function ornekVeri() {
  while (emulatorAcik && !(await hazirMi('http://127.0.0.1:9099') && await hazirMi('http://127.0.0.1:8080'))) await bekle(1000)
  if (!emulatorAcik) return
  try {
    await ornekVeriyiEkle()
    console.log(`\nGüvenlik kuralları denendi: başka hesap ve girişsiz kişi kayıtları okuyamadı.\nTest kullanıcısı hazır. Telefon: 0500 000 00 01  E-posta: ${testKullanicisi.eposta}  Şifre: ${testKullanicisi.sifre}\n`)
  } catch (hata) {
    console.error('\nÖrnek veri eklenemedi:', hata.message, '\n')
  }
}

let kapaniyor = false
// Ctrl+C alt süreçlere de gider. Emülatör hesapları kaydedene kadar bu süreç bekler.
process.on('SIGINT', () => { kapaniyor = true })

firebaseAc()
if (!sadeceFirebase) {
  calistir('npm run api')
  calistir('npm run dev')
}
await ornekVeri()
