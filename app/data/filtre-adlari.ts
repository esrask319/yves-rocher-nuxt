/**
 * Filtre kutularında menüden farklı yazılan seçenek adları. Boş ad, seçeneği gizler.
 * Yalnızca aynı ürünleri karşılayan seçenekler yeniden adlandırılır, diğerleri menüdeki adıyla kalır.
 */
const cilt = 'cilt-bakimi-cilt-tipine-gore-'
const sacTipi = 'sac-sac-tipine-gore-'
const sacIhtiyaci = 'sac-ihtiyaca-gore-'
const seri = 'cilt-bakimi-seriye-gore-'

export const ciltFiltreAdlari: Readonly<Record<string, string>> = {
  'yuz-temizleyiciler': 'Cilt Temizleyici',
  'goz-makyaj-temizleyici': 'Makyaj Temizleyici',
  'nemlendirici-gece-kremi': 'Gece Kremi',
  'yuz-nemlendiricileri': 'Gündüz Kremi',
  'yuz-serumlari': 'Serum & Uzman Bakım',
  'gunes-koruyucu-krem-ve-losyon': 'Güneş Koruması',
  [cilt + 'akneye-egilimli-cilt']: 'Akneli / Siyah Noktalı Ciltler',
  [cilt + 'hassas-cilt']: 'Hassas Ciltler',
  // Karma ve yağlı cilt sayfaları aynı ürünleri içerir, filtrede tek seçenektir.
  [cilt + 'karma-cilt']: 'Karma / Yağlı Ciltler',
  [cilt + 'yagli-cilt']: '',
  [cilt + 'kuru-cilt']: 'Kuru Ciltler',
  [cilt + 'normal-cilt']: 'Normal / Nemsiz Ciltler',
  ...Object.fromEntries([
    'anti-age-global', 'bright-botanical', 'glow-energie', 'hydra-water-plump', 'lift-pro-collagene', 'pure-algue', 'pure-menthe',
    'riche-creme', 'sebo-active-clear',
  ].map(slug => [seri + slug, slug.replaceAll('-', ' ').replace('anti age', 'anti-age').toUpperCase()])),
}

export const sacFiltreAdlari: Readonly<Record<string, string>> = {
  sampuanlar: 'Şampuan',
  'sac-serumlari': 'Serum & Durulanmayan Bakım',
  'sac-maskeleri': 'Maske',
  [sacTipi + 'kuru']: 'Kuru Saçlar',
  [sacTipi + 'yipranmis']: 'Yıpranmış Saçlar',
  [sacTipi + 'kivircik']: 'Kıvırcık Saç',
  [sacTipi + 'yagli']: 'Yağlı Saçlar',
  [sacTipi + 'boyali']: 'Boyalı Saçlar',
  [sacTipi + 'normal']: 'Normal Saçlar',
  [sacTipi + 'ince-telli']: 'İnce Telli Saçlar',
  [sacTipi + 'cansiz']: 'Cansız Saçlar',
  [sacTipi + 'asi-ve-kabarik']: 'Asi ve Kabarık Saçlar',
  [sacIhtiyaci + 'parlaklik-veren']: 'Parlaklık',
  [sacIhtiyaci + 'besleyici']: 'Besleyici',
  [sacIhtiyaci + 'onarici']: 'Onarıcı',
  [sacIhtiyaci + 'arindirici']: 'Arındırıcı & Detoks Etkili',
  [sacIhtiyaci + 'sac-dokulmesine-karsi']: 'Saç Dökülmesine Karşı',
  [sacIhtiyaci + 'kepek-onleyici']: 'Kepek Önleyici',
  [sacIhtiyaci + 'hacim']: 'Hacim',
  [sacIhtiyaci + 'yatistirici-elektriklenme-karsiti']: 'Yatıştırıcı / Elektriklenme Karşıtı',
}
