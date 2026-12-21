import type { MenuPaneliKategori, MenuPaneliTanitimKarti } from '~/types/menu-paneli'
import { ciltBakimiGruplari, ciltBakimiYolu } from '~/data/cilt-bakimi-menu'
import { sacGruplari, sacYolu } from '~/data/bakim-menu'

const kategoriYolu = (slug: string) => `/kategori/${slug}`
const mevcutKategoriSluglari = new Set(['cilt-bakimi', 'sac', 'makyaj', 'parfum', 'vucut-banyo', 'gunes-monoi', 'erkek', 'setler', 'el-bakimi', 'oda-kokusu'])
const katalogdaDogrulananAramalar: Record<string, Set<string>> = {
  'cilt-bakimi': new Set(['Cilt Bakım Serumu', 'Göz Kremi', 'Lift Pro Collagene']),
  sac: new Set(['Şampuan', 'Saç Kremi']),
  erkek: new Set(['Erkek Şampuan', 'Eau de Toilette - EDT', 'Erkek Parfüm Seti', 'Erkek Vücut Bakımı', 'Erkek Setleri']),
  makyaj: new Set(['Allık', 'Ruj', 'Dudak Kalemi', 'Dudak Nemlendirici', 'Maskara', 'Oje']),
  parfum: new Set(['Eau de Parfum - EDP', 'Eau de Toilette - EDT', 'Kadın Parfüm Setleri', 'Comme une Evidence', 'Pleines Natures', 'Bois de Sauge', 'Çiçeksi Kokular']),
  'vucut-banyo': new Set(['Vücut Peelingleri ve Yağları', 'Vücut Peeling & Yağları']),
  'gunes-monoi': new Set(['Güneş Setleri']),
  setler: new Set(['Cilt Bakım Setleri', 'Saç Bakım Setleri', 'Parfüm Setleri', 'Makyaj Setleri', 'Vücut & Banyo Setleri', 'Güneş Bakım Setleri']),
}
const baglantilar = (parentSlug: string, adlar: string[]) => adlar.map(ad => ({
  ad,
  yol: katalogdaDogrulananAramalar[parentSlug]?.has(ad)
    ? `${kategoriYolu(parentSlug)}?ara=${encodeURIComponent(ad)}`
    : kategoriYolu(parentSlug),
}))
const grup = (ad: string, parentSlug: string, items: string[], knownSlug?: string) => ({
  ad,
  yol: kategoriYolu(knownSlug && mevcutKategoriSluglari.has(knownSlug) ? knownSlug : parentSlug),
  baglantilar: baglantilar(parentSlug, items),
})

const yilbasiKartlari: MenuPaneliTanitimKarti[] = [
  { ad: 'Yılbaşı Özel Koleksiyonu', yol: '/yilbasi-ozel-koleksiyonu', gorsel: '/images/yilbasi-koleksiyonu-banner.webp' },
  { ad: 'Advent Calendar', yol: '/urun/18722', gorsel: '/images/katalog/18722.jpg' },
  { ad: 'Yaban Mersini Ormanı', yol: '/yilbasi-ozel-koleksiyonu?seri=yaban-mersini-ormani', gorsel: '/images/yaban-mersini-ormani/koleksiyon-kapagi.png' },
  { ad: 'Ballı Armut', yol: '/yilbasi-ozel-koleksiyonu?seri=balli-armut', gorsel: '/images/balli-armut/koleksiyon-kapagi.png' },
  { ad: 'Shea & Kestane', yol: '/yilbasi-ozel-koleksiyonu?seri=shea-kestane', gorsel: '/images/shea-kestane/koleksiyon-kapagi.png' },
  { ad: 'Hediye Setleri', yol: '/yilbasi-ozel-koleksiyonu?seri=hediye-setleri', gorsel: '/images/yilbasi-kesfet/hediye-setleri.jpeg' },
]

const makyajKartlari: MenuPaneliTanitimKarti[] = [
  { ad: 'Ten Makyajı', yol: '/kategori/makyaj', gorsel: '/images/urun-onerileri/08-bb-krem-orta-acik-40ml.png' },
  { ad: 'Göz Makyajı', yol: '/kategori/makyaj', gorsel: '/images/katalog/00797.jpg' },
  { ad: 'Dudak Makyajı', yol: '/kategori/makyaj', gorsel: '/images/katalog/58559.jpg' },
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
    id: 'makyaj', ad: 'Makyaj', yol: kategoriYolu('makyaj'), tanitimKartlari: makyajKartlari,
    gruplar: [
      grup('TEN MAKYAJI', 'makyaj', ['Fondöten', 'Kapatıcı', 'Pudra ve Kontür', 'Allık', 'Aydınlatıcı', 'Makyaj Temizleyici', 'Makyaj Fırçası ve Aksesuar', 'Makyaj Bazı', 'BB Krem'], 'ten-makyaji'),
      grup('DUDAK MAKYAJI', 'makyaj', ['Ruj', 'Dudak Parlatıcı', 'Dudak Kalemi', 'Dudak Nemlendirici'], 'dudak-makyaji'),
      grup('GÖZ MAKYAJI', 'makyaj', ['Maskara', 'Göz Kalemi', 'Eyeliner', 'Göz Farı', 'Göz Makyaj Paleti', 'Kaş Kalemi ve Maskarası', 'Göz Makyaj Temizleyici', 'Fırça ve Aksesuar'], 'goz-makyaji'),
      grup('TIRNAK MAKYAJI', 'makyaj', ['Oje', 'Oje Bazı & Tırnak Parlatıcısı', 'Tırnak Bakımı', 'Oje Çıkarıcı'], 'tirnak-makyaji'),
    ],
  },
  {
    id: 'parfum', ad: 'Parfüm', yol: kategoriYolu('parfum'), gruplar: [
      grup('KADIN PARFÜM', 'parfum', ['Eau de Parfum - EDP', 'Eau de Toilette - EDT', 'Kadın Parfüm Setleri', 'Parfümlü Duş Jeli ve Vücut Sütü', 'Parfümlü Saç ve Vücut Spreyleri'], 'edp-parfumler'),
      grup('PARFÜM SERİSİNE GÖRE', 'parfum', ['Comme une Evidence', 'Granit Bleu', 'Monoï', 'La Collection', 'Pleines Natures', 'Bois de Sauge', 'Hoggar']),
      grup('KOKU AİLESİNE GÖRE', 'parfum', ['Ferahlık Veren Kokular', 'Çiçeksi Kokular', 'Meyveli Kokular', 'Duyusal Kokular', 'Odunsu Kokular']),
      grup('ERKEK PARFÜM', 'erkek', ['Eau de Toilette - EDT', 'Erkek Parfüm Seti', 'Parfümlü Duş Jeli'], 'erkek-parfumleri'),
    ],
  },
  {
    id: 'vucut-banyo', ad: 'Vücut & Banyo', yol: kategoriYolu('vucut-banyo'), gruplar: [
      grup('VÜCUT BAKIMI', 'vucut-banyo', ['Vücut Sütleri ve Losyonları', 'Parfümlü Vücut ve Saç Spreyleri', 'Vücut Peelingleri ve Yağları', 'Nemlendirici El Kremleri', 'Ayak Bakım Kremi']),
      grup('SELÜLİT KARŞITI VE SIKILAŞTIRICI BAKIM', 'vucut-banyo', ['Selülit Karşıtı ve İnceltici']),
      grup('BANYO', 'vucut-banyo', ['Duş Jelleri', 'Duş Yağları ve Kremleri', 'Sıvı ve Katı Sabun', 'Roll-on & Deodorantlar', 'Vücut Peeling & Yağları', 'Konsantre Duş Jelleri', 'Katı Duş Jelleri'], 'dus-jelleri'),
      grup('DOĞA İÇİN', 'vucut-banyo', ['Doğa İçin Ürünlerimiz']),
    ],
  },
  {
    id: 'gunes-monoi', ad: 'Güneş & Monoï', yol: kategoriYolu('gunes-monoi'), gruplar: [
      grup('ÜRÜNE GÖRE', 'gunes-monoi', ['Güneş Koruyucu Krem', 'Güneş Sonrası Krem', 'Güneş Setleri', 'Bronzlaştırıcılar']),
      grup('İHTİYACA GÖRE', 'gunes-monoi', ['Yüz Güneş Kremi', 'Vücut Güneş Kremi'], 'gunes-sonrasi'),
      grup('MONOÏ', 'gunes-monoi', ['Monoï Serisi'], 'monoi-bakimi'),
    ],
  },
  {
    id: 'erkek', ad: 'Erkek', yol: kategoriYolu('erkek'), gruplar: [
      grup('ERKEK CİLT BAKIMI', 'erkek', ['Erkek Cilt Bakımı']),
      grup('ERKEK SAÇ BAKIMI', 'erkek', ['Erkek Şampuan', 'Erkekler İçin Uzman Saç Bakımı'], 'sac'),
      grup('ERKEK PARFÜM', 'erkek', ['Eau de Toilette - EDT', 'Erkek Parfüm Seti', 'Parfümlü Duş Jeli'], 'erkek-parfumleri'),
      grup('ERKEK VÜCUT BAKIMI', 'erkek', ['Erkek Vücut Bakımı']),
      grup('ERKEK BANYO & DUŞ BAKIMI', 'erkek', ['Erkek Banyo ve Duş Bakımı'], 'dus-jelleri'),
      grup('ERKEK GÜNEŞ BAKIMI', 'erkek', ['Erkek Güneş Bakımı'], 'gunes-sonrasi'),
      grup('ERKEK SETLERİ', 'erkek', ['Erkek Setleri'], 'setler'),
    ],
  },
  {
    id: 'setler', ad: 'Setler', yol: kategoriYolu('setler'), gruplar: [
      grup('CİLT', 'setler', ['Cilt Bakım Setleri'], 'cilt-bakim-setleri'),
      grup('SAÇ', 'setler', ['Saç Bakım Setleri'], 'sac'),
      grup('PARFÜM', 'setler', ['Parfüm Setleri'], 'parfum-setleri'),
      grup('MAKYAJ', 'setler', ['Makyaj Setleri'], 'makyaj-setleri'),
      grup('VÜCUT & BANYO', 'setler', ['Vücut & Banyo Setleri'], 'vucut-bakim-setleri'),
      grup('GÜNEŞ', 'setler', ['Güneş Bakım Setleri'], 'gunes-monoi'),
      grup('SEYAHAT BOYU TANIŞMA SETİ', 'setler', ['Seyahat Boyu Tanışma Seti']),
    ],
  },
  {
    id: 'kampanyalar', ad: 'Kampanyalar', yol: '/kampanyalar', gruplar: [],
  },
  {
    id: 'green-impact', ad: 'Green Impact Index', yol: '/yesil-etki', gruplar: [],
  },
  {
    id: 'markamiz', ad: 'Markamız', yol: '/hakkimizda', gruplar: [
      { ad: 'MARKAMIZ', yol: '/hakkimizda', baglantilar: [
        { ad: 'Biz Kimiz?', yol: '/hakkimizda' },
        { ad: 'Botanik Uzmanlığımız', yol: '/markamiz/dermo-botanik' },
        { ad: 'Doğayı Koruma Sözümüz', yol: '/markamiz/dogayi-koruma' },
        { ad: 'Yves Rocher Vakfı Toprağın Kadınları Ödülü Başvuruları Başladı!', pasif: true },
      ] },
    ],
  },
]
