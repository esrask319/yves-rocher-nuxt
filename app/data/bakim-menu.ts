import kategoriVerisi from './kategoriler.json'
import { ciltBakimiGruplari, ciltBakimiYolu } from './cilt-bakimi-menu'
import { makyajGruplari, makyajYolu } from './makyaj-sayfalari'
import { parfumGruplari, parfumYolu } from './parfum-sayfalari'
import {
  erkekGruplari, erkekYolu, gunesGruplari, gunesYolu, setGruplari, setlerYolu, vucutGruplari, vucutYolu,
} from './menu-bolumleri'
import type { BakimMenusu, MenuPaneliGrubu } from '~/types/menu-paneli'

export const sacYolu = '/kategori/sac'

function sacGrubu(ad: string, slug: string, secenekler: [ad: string, slug: string][]): MenuPaneliGrubu {
  const tumu = sacYolu + '-' + slug
  return {
    ad,
    yol: tumu,
    tumu,
    baglantilar: secenekler.map(([baslik, hedef]) => ({ ad: baslik, yol: '/kategori/' + hedef })),
  }
}

function altKategoriler(slug: string): [ad: string, slug: string][] {
  return kategoriVerisi
    .filter(kategori => 'ustSlug' in kategori && kategori.ustSlug === 'sac-' + slug)
    .map(kategori => [kategori.ad, kategori.slug])
}

export const sacGruplari = [
  sacGrubu('Ürüne göre', 'urune-gore', [
    ['Şampuan', 'sampuanlar'],
    ['Saç Kremi', 'sac-kremleri'],
    ['Saç Maskesi', 'sac-maskeleri'],
    ['Durulanan Saç Sirkesi', 'durulanan-sac-sirkesi'],
    ['Uzman Saç Bakımı', 'sac-serumlari'],
    ['Saç Problemlerine Özel', 'sac-problemlerine-ozel'],
    ['Katı Şampuan', 'kati-sampuan'],
  ]),
  sacGrubu('İhtiyaca göre', 'ihtiyaca-gore', altKategoriler('ihtiyaca-gore')),
  sacGrubu('Saç tipine göre', 'sac-tipine-gore', altKategoriler('sac-tipine-gore')),
  sacGrubu('Erkek saç bakımı', 'erkek-sac-bakimi', altKategoriler('erkek-sac-bakimi')),
]

const menuGorseli = 'https://medias.yvesrocher.com.tr/medias/'

export const bakimMenuleri = new Map<string, BakimMenusu>([
  [ciltBakimiYolu, {
    gorselDizini: 'cilt-bakimi',
    etiket: 'Cilt bakımı seçkileri',
    gruplar: ciltBakimiGruplari,
    kartlar: [
      { ad: 'Cilt Bakım Rutininizi Keşfedin', gorsel: 'bakim-rutini', yol: '/cilt-analizi' },
      { ad: 'En Çok Satanlar', gorsel: 'en-cok-satanlar', yol: ciltBakimiYolu },
      { ad: 'Yeni Ürünler', gorsel: 'yeni-urunler', yol: '/yeni-urunler' },
    ],
  }],
  [sacYolu, {
    gorselDizini: 'sac',
    etiket: 'Saç bakımı seçkileri',
    gruplar: sacGruplari,
    kartlar: [
      { ad: 'Saç Bakım Rutininizi Keşfedin', gorsel: 'bakim-rutini', yol: sacYolu + '-sac-tipine-gore' },
      { ad: 'En Çok Satanlar', gorsel: 'en-cok-satanlar', yol: sacYolu },
      { ad: 'Yeni Ürünler', gorsel: 'yeni-urunler', yol: '/yeni-urunler' },
    ],
  }],
  [makyajYolu, {
    etiket: 'Makyaj seçkileri',
    gruplar: makyajGruplari,
    kartlar: [
      { ad: 'Sanal Makyaj', gorsel: menuGorseli + 'HK-Makyaj-1.jpg?context=bWFzdGVyfGltYWdlc3w0MDMwMnxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2gwMi9oNDQvMTAzNjYzMjMyNjE0NzAvSEstTWFreWFqLTEuanBnfGExYTNiNWE3NjY5ZmFkMWE5MzI2YmZlYjdiYjFiMDc2OTZhZTRkNmIzM2YzYzI0NjBhNjFhMjJkYzA2NjQxZTk', yol: makyajYolu },
      { ad: 'En Çok Satanlar', gorsel: menuGorseli + 'HK-Makyaj-2.jpg?context=bWFzdGVyfGltYWdlc3wzMDYzM3xpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2hiNy9oNTgvMTAzNjYzMjM4ODQwNjIvSEstTWFreWFqLTIuanBnfDlkZTc2NWFlNTYzZmYyOWY4Y2RiMWVjNjZlZTEyY2U4NmFlMjA3MjQyNTE0YmFmODIwZmE1YzY3YzBlYmZmMmY', yol: makyajYolu + '?siralama=begeni' },
      { ad: 'Yeni Ürünler', gorsel: menuGorseli + 'HK-Makyaj-Ekim-YeniUrunler.jpg?context=bWFzdGVyfGltYWdlc3w2MDgxM3xpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2g5NC9oYTYvMTAzOTg5MTcxMzIzMTgvSEstTWFreWFqLUVraW0tWWVuaVVydW5sZXIuanBnfDdkMzAxOTg3ZGQ1NTRhNGNlMTVkYWM4YjE2NDIxOTI5OWZiNzhiOGEyZTE4ZDU0NTA5ZjcyYTQ3NjgyMjFhYWE', yol: '/yeni-urunler' },
    ],
  }],
  [parfumYolu, {
    etiket: 'Parfüm seçkileri',
    gruplar: parfumGruplari,
    kartlar: [
      { ad: 'İmza Kokunu Keşfet', gorsel: menuGorseli + 'HK-Parfum-1.jpg?context=bWFzdGVyfGltYWdlc3w0NDU1MHxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2hlNy9oNTEvMTAzNjYzMjM2ODc0NTQvSEstUGFyZnVtLTEuanBnfGU1NTM5NGZiM2NlMTk2MmQ2ZjZjNjdiOGMzNzhlYjc4NWM0NzViM2U5MmE0ZTAyMjkyOTIyYjhkOWNmZTgwZDg', yol: '/kategori/koku-ailesine-gore' },
      { ad: 'En Çok Satanlar', gorsel: menuGorseli + 'HK-Parfum-2.jpg?context=bWFzdGVyfGltYWdlc3w1NjQ5MnxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2g2OC9oNGEvMTAzNjYzMjM0MjUzMTAvSEstUGFyZnVtLTIuanBnfGI2ZDVlNjRlYjk0ZWM1NmFlZTY5MzkyMjc0OWM2ZGM1ZGM1MmZlZDYyZGQ4ZjkwYTlkNjk2YTU4YmNjNjBjMWQ', yol: parfumYolu + '?siralama=begeni' },
      { ad: 'Yeni Ürünler', gorsel: menuGorseli + '2026-Eylul-Dbb-Parfum-Navbar.jpg?context=bWFzdGVyfGltYWdlc3wzOTI3MnxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2hmYi9oMjIvMTAzODAwNjE2MDU5MTgvMjAyNi1FeWx1bC1EYmItUGFyZnVtLU5hdmJhci5qcGd8OTFiNDIyMjI2ZTU2MjQwYzdhN2EwNTkxZTMyYWIyOTJlMmIyNjBiZmQzNWEzZjYxZTU5NmM2MDgzODkwN2RlNA', yol: '/yeni-urunler' },
    ],
  }],
  [vucutYolu, {
    etiket: 'Vücut ve banyo seçkileri',
    gruplar: vucutGruplari,
    kartlar: [
      { ad: 'Yaz Bakım Rehberi', gorsel: menuGorseli + 'HK-Vucut-1.jpg?context=bWFzdGVyfGltYWdlc3wzMzU0MHxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2hmOC9oNTQvMTAzNjYzMjM3NTI5OTAvSEstVnVjdXQtMS5qcGd8OTU4ZDUwOTQxYmE0ZDkzY2I2ZjYyZjgzNDA1OGM1YmUxMzE4MTY4OTQwZmQ2NGNjYjRiOWMyMzU5MTMyZjE0ZA', yol: gunesYolu },
      { ad: 'En Çok Satanlar', gorsel: menuGorseli + 'HK-Vucut-3.jpg?context=bWFzdGVyfGltYWdlc3w1MzE0MXxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2gyOC9oNGUvMTAzNjYzMjM1NTYzODIvSEstVnVjdXQtMy5qcGd8ODc1YmRiYzIzOTQzZDMyMTk1OTZmOGRiZjdiYTVhZGY2MDMxZjk5YmFjNGUyOWVlZjMyMGY1Y2NlMDMzYTQyNQ', yol: vucutYolu + '?siralama=begeni' },
      { ad: 'Yeni Ürünler', gorsel: menuGorseli + 'HK-Vucut-2.jpg?context=bWFzdGVyfGltYWdlc3wzMzE4M3xpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2g1ZS9oNWIvMTAzNjYzMjM5MTY4MzAvSEstVnVjdXQtMi5qcGd8NTZmYWM2YTVmOWI0YTNjZGNiNTVmNjU4ZGYyNjVhNGE0NzdhNmVhZDAwYjEyMzVkZDJjMWRkMDYxOGVjYmE2YQ', yol: '/yeni-urunler' },
    ],
  }],
  [gunesYolu, {
    etiket: 'Güneş bakımı seçkileri',
    gruplar: gunesGruplari,
    kartlar: [
      { ad: 'Yaz Bakım Rehberi', gorsel: menuGorseli + 'HK-Gunes-1.jpg?context=bWFzdGVyfGltYWdlc3wzOTUwNXxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2g1OS9oNDQvMTAzNjYzMjMyOTQyMzgvSEstR3VuZXMtMS5qcGd8MmI5YjFkMGFiN2IwOWEzOTRlZjVmY2I4OWFjYTQ3YTQwNzY5YmFkNjcyYmI2YzVmNGUzYzRmY2IzZmEwMzI0Mg', yol: '/kategori/gunes-ihtiyaca-gore' },
      { ad: 'En Çok Satanlar', gorsel: menuGorseli + 'HK-Gunes-2.jpg?context=bWFzdGVyfGltYWdlc3wzMzE2N3xpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2hjMC9oNGEvMTAzNjYzMjM0NTgwNzgvSEstR3VuZXMtMi5qcGd8YmY2MDhjNWM3MzRkZjAyMWNmOGM3ZmI0OGMzMjM4ZTg3MWQxNmQzODRlODlmODZjMzc1MDNkMTU5MmIyYTQ1Zg', yol: gunesYolu + '?siralama=begeni' },
      { ad: 'Yeni Ürünler', gorsel: menuGorseli + 'HK-Gunes-3.jpg?context=bWFzdGVyfGltYWdlc3wzMDgzNHxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2gzOC9oNTEvMTAzNjYzMjM2MjE5MTgvSEstR3VuZXMtMy5qcGd8OTc2ZmZiNDA4MDQzNzQyNzhlZDlhNmI0N2FiNjczM2E0MGE1Mjg5NzViMTI5YjZjNGZiNTg2OTE1NmJlMzc1Zg', yol: '/yeni-urunler' },
    ],
  }],
  [erkekYolu, {
    etiket: 'Erkek bakımı seçkileri',
    gruplar: erkekGruplari,
    kartlar: [
      { ad: 'Erkek Bakım Rehberi', gorsel: menuGorseli + 'HK-Erkek-1.jpg?context=bWFzdGVyfGltYWdlc3w0MDI0NnxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2g0Zi9oNTUvMTAzNjYzMjM3ODU3NTgvSEstRXJrZWstMS5qcGd8NTA2YTFhNzY3MDU0MDliMjkwNzlmMThlYjVkZGE2YmFkOTA3MmY1NmMzM2UwMmJjYjZlN2Q5NjVlYzNjMjZlOQ', yol: '/kategori/erkek-urune-gore' },
      { ad: 'En Çok Satanlar', gorsel: menuGorseli + 'HK-Erkek-2.jpg?context=bWFzdGVyfGltYWdlc3wzMDU1NXxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2gwMC9oNDcvMTAzNjYzMjMzMjcwMDYvSEstRXJrZWstMi5qcGd8ZGExYWFkNDAyYmNiNWVkMDMxNGM2Yzc2ZWFmNzU5YzdhM2U4MDI3NTVmMDVlMTIzMTI1ZjIwMzJhY2E5OTUwOA', yol: erkekYolu + '?siralama=begeni' },
      { ad: 'Yeni Ürünler', gorsel: menuGorseli + 'HK-Erkek-3.jpg?context=bWFzdGVyfGltYWdlc3wyOTkxOXxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2hkMC9oNGQvMTAzNjYzMjM1MjM2MTQvSEstRXJrZWstMy5qcGd8NWU0ZThlYTQzMjNmMmYzMDYyY2I2ZDM0NjZhMDFhYjVkZTBiMzcwM2NmYzE0YzgzMzVmMWI5OTBhZjU0ZmRmNg', yol: '/yeni-urunler' },
    ],
  }],
  [setlerYolu, {
    etiket: 'Set seçkileri',
    gruplar: setGruplari,
    kartlar: [
      { ad: 'Yves Rocher ile Dermadiyalog', gorsel: menuGorseli + 'HK-Dermadiyalog-360x360.jpg?context=bWFzdGVyfGltYWdlc3wyNTQ1NnxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2hlYy9oMmQvOTY3NDQxNzg5NzUwMi9ISy1EZXJtYWRpeWFsb2ctMzYweDM2MC5qcGd8MGFmYTEwOTUxYmE0MTViMmJlNzJjMWNkZjQ5NGRmYTJlMDA5N2VlZjhjNjMzMGU4OThmOGY2MjdlMGI1ZTEzNw', yol: '/cilt-analizi' },
    ],
  }],
])
