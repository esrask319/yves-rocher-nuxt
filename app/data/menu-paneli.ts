import type { MenuPaneliKategori, MenuPaneliTanitimKarti } from '~/types/menu-paneli'
import { ciltBakimiGruplari, ciltBakimiYolu } from '~/data/cilt-bakimi-menu'
import { sacGruplari, sacYolu } from '~/data/bakim-menu'
import {
  erkekGruplari, erkekYolu, gunesGruplari, gunesYolu, setGruplari, setlerYolu, vucutGruplari, vucutYolu,
} from '~/data/menu-bolumleri'
import { parfumGruplari, parfumYolu } from '~/data/parfum-sayfalari'
import { makyajGruplari, makyajYolu } from '~/data/makyaj-sayfalari'

const yilbasiKartlari: MenuPaneliTanitimKarti[] = [
  { ad: 'Yılbaşı Özel Koleksiyonu', yol: '/yilbasi-ozel-koleksiyonu', gorsel: '/images/yilbasi-koleksiyonu-banner.webp' },
  { ad: 'Advent Calendar', yol: '/urun/18722', gorsel: '/images/katalog/18722.jpg' },
  { ad: 'Yaban Mersini Ormanı', yol: '/yilbasi-ozel-koleksiyonu?seri=yaban-mersini-ormani', gorsel: '/images/yaban-mersini-ormani/koleksiyon-kapagi.png' },
  { ad: 'Ballı Armut', yol: '/yilbasi-ozel-koleksiyonu?seri=balli-armut', gorsel: '/images/balli-armut/koleksiyon-kapagi.png' },
  { ad: 'Shea & Kestane', yol: '/yilbasi-ozel-koleksiyonu?seri=shea-kestane', gorsel: '/images/shea-kestane/koleksiyon-kapagi.png' },
  { ad: 'Hediye Setleri', yol: '/yilbasi-ozel-koleksiyonu?seri=hediye-setleri', gorsel: '/images/yilbasi-kesfet/hediye-setleri.jpeg' },
]

const marka = 'https://medias.yvesrocher.com.tr/medias/'
const markaKartlari: MenuPaneliTanitimKarti[] = [
  { ad: 'Biz Kimiz ?', yol: '/hakkimizda', gorsel: marka + 'D-HK-Brand-WhoAreWe-668x460.jpg?context=bWFzdGVyfGltYWdlc3wxMDEyNTJ8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oMDIvaDlmLzk3MTI1NTY0NDE2MzAvRF9IS19CcmFuZF9XaG9BcmVXZV82Njh4NDYwLmpwZ3wzOGE2ODc4M2M2ZWNhNmZkMDZiMTQwN2Y2YjYzNTUzZGJhZTFiYTRhOTM4ZmEzZTJkYWFhNzEyNjQzNmQ1NThh' },
  { ad: 'Botanik Uzmanlığımız', yol: '/markamiz/dermo-botanik', gorsel: marka + 'D-HK-Brand-OurBotanicalExpertise-668x460.jpg?context=bWFzdGVyfGltYWdlc3w5OTExOXxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2hkMi9oYTUvOTcxMjU1NjI0NTAyMi9EX0hLX0JyYW5kX091ckJvdGFuaWNhbEV4cGVydGlzZV82Njh4NDYwLmpwZ3xkNTUzOTYwZDc5ZThlNWM2M2YyZDMxNTg1ZmU4ZmYzYWEwYTk0NjJlYzYxYjA4OWY0MGU1MjNkNDBlM2Y0N2M5' },
  { ad: 'Doğayı Koruma Sözümüz', yol: '/markamiz/dogayi-koruma', gorsel: marka + 'D-HK-Brand-OurCommitments-668x460.jpg?context=bWFzdGVyfGltYWdlc3w1NDQzM3xpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2gxMi9oYTIvOTcxMjU1NjM3NjA5NC9EX0hLX0JyYW5kX091ckNvbW1pdG1lbnRzXzY2OHg0NjAuanBnfDI5YmFhMzczYzI1NWNmN2JiYzM1NmEwNWExZjJiNGJiY2Q0YmZmYTMzNzIwZjU0NzAxY2Y3ZDgyZTQ0YjllMmY' },
  { ad: 'Yves Rocher Vakfı Toprağın Kadınları Ödülü Başvuruları Başladı!', yol: '/markamiz/topragin-kadinlari', gorsel: marka + 'D-HK-2026-TopraginKadinlari-668x460.jpg?context=bWFzdGVyfGltYWdlc3wxMzk5OTB8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oZWYvaDM5LzEwMjIwMzU2MjA2NjIyL0QtSEtfMjAyNl9Ub3ByYWdpbkthZGlubGFyaV82Njh4NDYwLmpwZ3wxYzFkZWViZTI0Y2NjMDhiMzNjOGE0OTc4NjBiM2VlZDY0NmY2ZWY1Njg0ODVlYWJhYzQ3N2M2Yzc1OGJlMWJl' },
]

export const menuPaneliKategorileri: MenuPaneliKategori[] = [
  {
    id: 'yilbasi', ad: 'Yılbaşı Özel Koleksiyonu', yol: '/yilbasi-ozel-koleksiyonu', yilbasiKartlari, gruplar: [],
  },
  {
    id: 'cilt-bakimi', ad: 'Cilt Bakımı', yol: ciltBakimiYolu, gruplar: ciltBakimiGruplari,
  },
  {
    id: 'sac', ad: 'Saç', yol: sacYolu, gruplar: sacGruplari,
  },
  {
    id: 'makyaj', ad: 'Makyaj', yol: makyajYolu, gruplar: makyajGruplari,
  },
  {
    id: 'parfum', ad: 'Parfüm', yol: parfumYolu, gruplar: parfumGruplari,
  },
  {
    id: 'vucut-banyo', ad: 'Vücut & Banyo', yol: vucutYolu, gruplar: vucutGruplari,
  },
  {
    id: 'gunes-monoi', ad: 'GÜNEŞ & MONOI', yol: gunesYolu, gruplar: gunesGruplari,
  },
  {
    id: 'erkek', ad: 'Erkek', yol: erkekYolu, gruplar: erkekGruplari,
  },
  {
    id: 'setler', ad: 'Setler', yol: setlerYolu, gruplar: setGruplari,
  },
  {
    id: 'kampanyalar', ad: 'Kampanyalar', yol: '/kampanyalar', gruplar: [],
  },
  {
    id: 'green-impact', ad: 'Green Impact Index', yol: '/kategori/green-impact-index', gruplar: [],
  },
  {
    id: 'markamiz', ad: 'Markamız', yol: '/hakkimizda', yilbasiKartlari: markaKartlari, gruplar: [],
  },
]
