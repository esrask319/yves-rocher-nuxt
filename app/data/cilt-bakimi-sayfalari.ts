import type { KesifBaglantisi } from '~/types/urun'

type CiltFiltresi = 'tip' | 'ihtiyac' | 'seri' | 'cilt'

const tip = '/kategori/cilt-bakimi-urun-tipine-gore'
const ihtiyac = '/kategori/cilt-bakimi-ihtiyaca-gore'
const cilt = '/kategori/cilt-bakimi-cilt-tipine-gore'
const seri = '/kategori/cilt-bakimi-seriye-gore'

const anaBaglantilar: KesifBaglantisi[] = [
  { ad: 'CİLT BAKIMI', yol: '/kategori/cilt-bakimi' },
  { ad: 'SERİYE GÖRE', yol: seri },
  { ad: 'İHTİYACA GÖRE', yol: ihtiyac },
  { ad: 'ÜRÜN TİPİNE GÖRE', yol: tip },
  { ad: 'Cilt Bakım Setleri', yol: '/kategori/cilt-bakim-setleri' },
  { ad: 'CİLT TİPİNE GÖRE', yol: cilt },
]
const tipBaglantilari: KesifBaglantisi[] = [
  { ad: 'ÜRÜN TİPİNE GÖRE', yol: tip },
  { ad: 'Yüz Maskesi ve Peeling', yol: '/kategori/yuz-maskeleri' },
  { ad: 'Yüz Temizleme Jeli ve Yağı', yol: '/kategori/yuz-temizleyiciler' },
  { ad: 'Cilt Bakım Serumu', yol: '/kategori/yuz-serumlari' },
  { ad: 'Nemlendirici Gece Kremi', yol: '/kategori/nemlendirici-gece-kremi' },
  { ad: 'Nemlendirici Gündüz Kremi', yol: '/kategori/yuz-nemlendiricileri' },
  { ad: 'Cilt Bakımı Aksesuarları', yol: '/kategori/cilt-bakimi-aksesuarlari' },
  { ad: 'Göz Kremi', yol: '/kategori/goz-kremi' },
  { ad: 'Güneş Koruyucu Krem ve Losyon', yol: '/kategori/gunes-koruyucu-krem-ve-losyon' },
]
const ihtiyacBaglantilari: KesifBaglantisi[] = [
  { ad: 'İHTİYACA GÖRE', yol: ihtiyac },
  { ad: 'Yoğunluk/Hacim Kaybı ve Kırışıklık', yol: ihtiyac + '-yogunluk-hacim-kaybi-kirisiklik' },
  { ad: 'Nemsizlik/Kuruluk', yol: ihtiyac + '-nemsizlik-kuruluk' },
  { ad: 'Derin Kırışıklık ve Kuruluk', yol: ihtiyac + '-derin-kirisiklik-kuruluk' },
  { ad: 'İlk Kırışıklıklar/İnce Kırışıklıklar', yol: ihtiyac + '-ilk-kirisikliklar' },
  { ad: 'Sarkma/Elastikiyet/Sıkılık Kaybı', yol: ihtiyac + '-sarkma-elastikiyet-sikilik-kaybi' },
  { ad: 'Akne/Gözenek/Siyah Nokta', yol: ihtiyac + '-akne-gozenek-siyah-nokta' },
  { ad: 'Kızarıklık/Hassasiyet', yol: ihtiyac + '-kizariklik-hassasiyet' },
  { ad: 'Yağlı Görünüm/Yağlanma', yol: ihtiyac + '-yagli-gorunum-yaglanma' },
]
const ciltTipiBaglantilari: KesifBaglantisi[] = [
  { ad: 'CİLT TİPİNE GÖRE', yol: cilt },
  { ad: 'Normal Cilt', yol: cilt + '-normal-cilt' },
  { ad: 'Karma Cilt', yol: cilt + '-karma-cilt' },
  { ad: 'Kuru Cilt', yol: cilt + '-kuru-cilt' },
  { ad: 'Hassas Cilt', yol: cilt + '-hassas-cilt' },
  { ad: 'Akneye Eğilimli Cilt', yol: cilt + '-akneye-egilimli-cilt' },
  { ad: 'Olgun Ciltler', yol: cilt + '-olgun-ciltler' },
  { ad: 'Yağlı Cilt', yol: cilt + '-yagli-cilt' },
]
// Referans sitedeki seri sayfalarının yerelde karşılığı olmadığı için en yakın kategori açılır.
export const seriBaglantilari: KesifBaglantisi[] = [
  { ad: 'BOTANİK SAÇ BAKIMI', yol: '/kategori/sac' },
  { ad: 'EL BAKIM ÜRÜNLERİ', yol: '/kategori/el-bakimi' },
  { ad: 'BİTKİSEL VÜCUT BAKIMI', yol: '/kategori/vucut-nemlendiricileri' },
  { ad: 'BİTKİSEL AYAK BAKIMI', yol: '/kategori/ayak-bakim-kremi' },
  { ad: 'MONOI DE TAHITI', yol: '/kategori/monoi-bakimi' },
  { ad: 'NATURELLE', yol: '/kategori/parfum' },
  { ad: 'PEAU PARFAITE BB KREM', yol: '/kategori/bb-krem' },
  { ad: "SECRET D'ESSENCE", yol: '/kategori/edp-parfumler' },
]

/** Sayfanın altındaki "Daha Fazlasını Keşfedin!" bağlantıları. En fazla sekiz kutu gösterilir. */
export function ciltKesifBaglantilari(slug: string): KesifBaglantisi[] {
  const yol = '/kategori/' + slug
  if (anaBaglantilar.some(baglanti => baglanti.yol === yol)) return anaBaglantilar.filter(baglanti => baglanti.yol !== yol)
  const liste = yol.startsWith(ihtiyac) ? ihtiyacBaglantilari
    : yol.startsWith(cilt) ? ciltTipiBaglantilari
      : yol.startsWith(seri) ? seriBaglantilari
        : tipBaglantilari
  return (liste === seriBaglantilari ? liste : liste.filter(baglanti => baglanti.yol !== yol)).slice(0, 8)
}

/** Fiyat dışındaki filtre düğmeleri, referans sitedeki sırayla. */
export function ciltFiltreSirasi(slug: string): CiltFiltresi[] {
  const yol = '/kategori/' + slug
  if (yol.startsWith(seri + '-') || slug === 'cilt-bakim-setleri') return []
  if (yol === cilt || yol === cilt + '-yagli-cilt') return ['tip', 'ihtiyac', 'cilt', 'seri']
  if (yol === cilt + '-olgun-ciltler') return ['tip', 'ihtiyac']
  if (yol.startsWith(ihtiyac) || yol.startsWith(cilt) || slug === 'goz-makyaj-temizleyici') return ['tip', 'ihtiyac', 'cilt']
  return ['tip', 'ihtiyac', 'seri', 'cilt']
}

/** Menüde yer almayan ama Keşfedin alanından açılan sayfaların bağlı olduğu grup. */
export const menuDisiCiltSayfalari: Readonly<Record<string, string>> = {
  'cilt-bakim-setleri': '/kategori/cilt-bakimi',
  'cilt-bakimi-aksesuarlari': tip,
  'cilt-bakimi-cilt-tipine-gore-olgun-ciltler': cilt,
}

export const ciltTanitimMetinleri: Readonly<Record<string, { baslik: string, metin: string }>> = {
  'cilt-bakim-setleri': {
    baslik: 'Cilt Bakım Setleri',
    metin: 'Dış görünüşünüzde oldukça önemli bir yere sahip olan cildinizin kusursuz yapısı her gün düzenli bir uzman bakıma ihtiyaç duyar. Doğru bir cilt bakımının ilk aşaması, cildi derinlemesine temizlemektir. Göz makyaj temizleyicileri, yüz temizleme jelleri, süt veya köpükle derinlemesine temizlenen cilt, ardından tonik uygulamasıyla gündüz veya gece bakımına hazırlanır. Cildin ihtiyacına göre, günlük bakım kremi öncesi serum ile konsantre bakım uygulanabilir. Cilde gündüz veya gece bakımı uygulanırken, göz çevresine özel bakım uygulanmalıdır. Günlük bakımın yanı sıra, haftalık bakım olarak, cildi ölü hücrelerden arındırmak için peelingler, cilde derinlemesine bakım yapmak için maskeler kullanılabilir. Yves Rocher’de, günlük ve haftalık kullanıma uygun birçok cilt bakım setlerini bulabilirsiniz. Seçeceğiniz ürünler, cilt tipinize ve ihtiyacınıza uygun olmalıdır. Beyaz Meyankökü Tozu, Afloya Yaprağı, Anta Baklası gibi çeşitli bitki özlerini formülünde bulunduran cilt bakım setleri ile cildiniz korunurken aynı zamanda gençleşir. İhtiyaç ve isteklerinize uygun, zamanı durdurmayı başaran bitkisel formüllü cilt bakım setlerimizi keşfedin!',
  },
  'cilt-bakimi': {
    baslik: 'CİLT BAKIMI',
    metin: '',
  },
  'cilt-bakimi-urun-tipine-gore': {
    baslik: 'ÜRÜN TİPİNE GÖRE',
    metin: 'Yves Rocher cilt bakım ürünleri her cilt tipine ve ihtiyacına uygun şekilde bitkisel formüller içerir. Cildinizin nem ihtiyacını karşılayan gündüz kremleri, geceleri cildinizin bakım ve onarım ihtiyacını karşılayan gece kremleri, cildinizi bakıma hazırlayan serumlar, cildinizi derinlemesine temizleyip arındıran peelingler, maskeler, cildinizi kir ve makyajdan arındırıp temizleyen ürünler ve daha fazlası... Hepsi bitkisel içerikleriyle cildinize saygılı ve ambalajlarıyla doğa dostu.',
  },
  'yuz-temizleyiciler': {
    baslik: 'Yüz Temizleme Jeli ve Yağı',
    metin: '',
  },
  'goz-makyaj-temizleyici': {
    baslik: 'Göz Makyaj Temizleyici',
    metin: '',
  },
  'micellar-su-ve-tonik': {
    baslik: 'Micellar Su ve Tonik',
    metin: '',
  },
  'yuz-maskeleri': {
    baslik: 'Yüz Maskesi ve Peeling',
    metin: '',
  },
  'yuz-nemlendiricileri': {
    baslik: 'Nemlendirici Gündüz Kremi',
    metin: '',
  },
  'nemlendirici-gece-kremi': {
    baslik: 'Nemlendirici Gece Kremi',
    metin: '',
  },
  'yuz-serumlari': {
    baslik: 'Cilt Bakım Serumu',
    metin: '',
  },
  'goz-kremi': {
    baslik: 'Göz Kremi',
    metin: '',
  },
  'gunes-koruyucu-krem-ve-losyon': {
    baslik: 'Güneş Koruyucu Krem ve Losyon',
    metin: '',
  },
  'bb-krem': {
    baslik: 'BB Krem',
    metin: '',
  },
  'cilt-bakimi-aksesuarlari': {
    baslik: 'Cilt Bakımı Aksesuarları',
    metin: 'Aksesuarlar, temizleme ve uygulama adımlarını kolaylaştıran yardımcı ürünlerdir. Bu kategoride şu anda ürün bulunmuyor. Diğer bakım kategorilerine yukarıdaki bağlantılardan ulaşabilirsiniz.',
  },
  'cilt-bakimi-ihtiyaca-gore': {
    baslik: 'İHTİYACA GÖRE',
    metin: 'Her cilt farklıdır ve cildin ihtiyacına yönelik bakım ürünü kullanmak çok önemlidir. Her cilt tipi farklı ihtiyaca sahiptir. Normal ve kuru ciltlerin nemlendirici özelliğe, hassas ciltlerin yatıştırıcı özelliğe, karma ve yağlı ciltlerin için mat bir görünüme, akneli ve sivilceli bir ciltlerin kusur giderici özelliğe ihtiyaçları vardır. Her ihtiyaca yönelik ürünleri Bitkisel Kozmetik Laboratuarlarında uzmanlarıyla geliştiren Yves Rocher, size en uygun tedavi ve uzman bakımı sunuyor.',
  },
  'cilt-bakimi-ihtiyaca-gore-nemsizlik-kuruluk': {
    baslik: 'Nemsizlik/Kuruluk',
    metin: '',
  },
  'cilt-bakimi-ihtiyaca-gore-akne-gozenek-siyah-nokta': {
    baslik: 'Akne/Gözenek/Siyah Nokta',
    metin: 'Karma cilt ve/veya yağlı cilt bakımı için cildin yağ dengesini düzenlerken aynı zamanda cildi kurutmayan, cildi fazla yağdan kurtarırken ihtiyacı olan nemi sağlayan ürünler kullanılmalıdır. Yves Rocher karma cilt ve yağlı ciltlere özel yeni bitkisel içerikli ürünleriyle cilt bakımınıza en etkili çözümleri sunar. Karma cilt ve yağlı cilt serisindeki ürünlerin içeriğinde, cildi sebum fazlasından arındıran ve matlık sağlayan %100 Bitkisel Boreal Çay Tozu bulunur. Cildi yağlandırmadan nemlendiren, gözenekleri sıkılaştırıp mat bir görüntü sağlayan ürünler ile günlük cilt bakımınızı kolayca tamamlayabilirsiniz. Yves Rocher’nin özel yeni bitkisel formülleriyle karma cilt ve/veya yağlı cildinize en uygun ve en etkili uzman bakım ürünlerini keşfedin!',
  },
  'cilt-bakimi-ihtiyaca-gore-yagli-gorunum-yaglanma': {
    baslik: 'Yağlı Görünüm/Yağlanma',
    metin: '',
  },
  'cilt-bakimi-ihtiyaca-gore-ilk-kirisikliklar': {
    baslik: 'İlk Kırışıklıklar/İnce Kırışıklıklar',
    metin: 'Gençlik İksiri uzman bakım serisi, cildinize eski canlılığını kazandırırken, sağlıklı görünümüyle kırışıkların arasına gizlenen güzelliğinizi yeniden ortaya çıkarır. Serideki kırışıklık kreminin yanısıra kırışıklık karşıtı göz kremi, gece kremi, gündüz kremi, serum ve maske uzman cilt bakımınıza dair tüm ihtiyacınızı karşılamaya yeter. Ciltteki kolajen miktarını artıran bitkisel formülüyle cildin gençlik enerjisini yeniden harekete geçirir. Cildi yaşlanmaya neden olacak etkilerden korur, cildi yatıştırır, detoks etkisi yapar. Mucizevi Gençlik İksiri formüllü kırışıklık kremi ile cildinizin yeniden canlanmasını sağlayın. Yves Rocher Bitkisel Kozmetik Laboratuvarlarında cilt tipinize özel olarak geliştirilmiş Gençlik İksiri cilt bakım serisini keşfedin!',
  },
  'cilt-bakimi-ihtiyaca-gore-sarkma-elastikiyet-sikilik-kaybi': {
    baslik: 'Sarkma/Elastikiyet/Sıkılık Kaybı',
    metin: '',
  },
  'cilt-bakimi-ihtiyaca-gore-kizariklik-hassasiyet': {
    baslik: 'Kızarıklık/Hassasiyet',
    metin: 'Hassas ciltler özel bakıma ihtiyaç duyarlar. Hassas cilt bakımı için doğal içerikli ürünler tercih edilmeli ve bu ürünler cildi yatıştırıcı ve dış etkenlere karşı koruyucu nitelikte olmalıdır. Yves Rocher, hassasiyet problemine karşı en etkin çözümü sunabilmek için formüllerini, Yüksek Tolerans Kuralları’na uygun olarak dermatologların iş birliği ile geliştirmiştir, dermatolojik ve oftalmolojik kontrol altında test etmiştir ve alerjik tepkime teslerinden geçirmiştir. Formüller paraben, parfüm, tahriş edici madde ve renklendirici içermez.Yves Rocher Hassas Ciltler serisi size yatışmış, yumuşak ve ferah bir cilde kavuşmanız için gerekli olan uzman bakımı sunar.',
  },
  'cilt-bakimi-ihtiyaca-gore-yogunluk-hacim-kaybi-kirisiklik': {
    baslik: 'Yoğunluk/Hacim Kaybı ve Kırışıklık',
    metin: 'Yves Rocher benzersiz bitkisel formülüyle, yaşla birlikte gelen kırışıkların en aza indirilmesine ve cildinizin yeniden canlanmasına yardımcı olan uzman bakım ürünlerini sizlere sunuyor. Kırışıklık giderici krem, kırışıklık karşıtı göz kremi, gece kremi, serum, maske ve gündüz kremleri cildinizi gençleştirip yeniliyor. Bitkisel Kozmetik Araştırmacılarımız, cildi yenileme özelliğine sahip, tomurcukların kalbinde yer alan değerli Bitki Tomurcuğu Nektarını seçmişlerdir. Bitki Tomurcuğu Nektarı ciltte, 72 saat boyunca hücre yenilenmesini sağlar ve hücreler arasındaki sirkülasyonu destekler. Anti - Age global serisi 8 farklı yaşlanma karşıtı etki sunar. Kırışık karşıtı - dolgunluk - sıkılaşma - leke karşıtı - ışıltı - canlılık - yenilenme - güçlenme... Yves Rocher Bitkisel Kozmetik Laboratuvarlarında cilt tipinize özel olarak geliştirilen cilt gençleştirici ve yenileyici kırışıklık kremleri ile siz de cildinizin yenilenmesine yardımcı olun! Yves Rocher’nin cilt gençleştirici ve yenileyici serisiyle daha genç bir cilde sahip olmak için cildinizdeki yenilenmeye ilk adımı atabilirsiniz.',
  },
  'cilt-bakimi-ihtiyaca-gore-derin-kirisiklik-kuruluk': {
    baslik: 'Derin Kırışıklık ve Kuruluk',
    metin: 'Yves Rocher yaşlanma karşıtı cilt bakım ürünleri, yaşlanmanın etkileriyle savaşan bitkisel formüller içerir. Her yaştan kadının gereksinim duyduğu uzman cilt bakımını kolaylıkla uygulamanızı sağlayan ürünlerle, yaşlanmanın etkilerinden korunup cildinizde daha genç bir görünüm elde edebilirsiniz. Yves Rocher bitkisel içerikli yaşlanma karşıtı bakım serileri ile yaşlanmanın tüm izlerine karşı savaşıp, cildinizin gençliğini ve sağlığını bitkisel özlerle koruyabilirsiniz. Daha genç, sağlıklı ve ışıltılı bir cilt için, cildinizin tipine ve ihtiyacına göre ışıltı veren, sıkılaştırıcı, sarkma karşıtı, derin kırışıkları besleyici bakım ürünlerini keşfedin!',
  },
  'cilt-bakimi-ihtiyaca-gore-leke-ton-esitsizligi': {
    baslik: 'Leke/Ton Eşitsizliği',
    metin: 'Yves Rocher, leke karşıtı bitkisel formülü ile cildin canlanmasını ve genç bir görünüm kazanmasını sağlayan benzersiz bir anti-aging bakım serisi sunuyor. Leke kremine eşlik eden kırışıklık karşıtı göz kremi, gündüz kremi, gece kremi, serum ve maskelerle cildiniz lekelerden arınıp gençleşir. Yves Rocher Bitkisel Kozmetik Laboratuvarları, leke kremlerini geliştirirken cildin üzerinde birleşerek doğal bir şekilde lekeleri gideren ve gençlik kazandıran iki bitki özü keşfetti: Lekeleri gidermeye yardımcı olan Beyaz Meyankökü Tozu ve kırışıkları gideren Beyaz Acı Bakla Özü. Leke karşıtı gençleştirici bakım serisinin içeriğinde bulunan bu mucizevi bitkiler, cildinizin ihtiyaç duyduğu uzman bakımı sağlıyor. Daha genç ve lekesiz bir cilde sahip olmak için ilk adımınızı atıp, cildinizin canlılığının ve berraklığının keyfini çıkarın!',
  },
  'cilt-bakimi-cilt-tipine-gore': {
    baslik: 'CİLT TİPİNE GÖRE',
    metin: 'Cilt bakımınızı yaparken dikkat etmeniz gereken en önemli noktalardan biri cilt tipinize uygun ürünler seçebilmektir. Cilt bakımının her aşamasında farklı cilt tiplerine ve cilt ihtiyacına göre farklı ürünler gerekebilir. Normal/kuru cilt, karma/yağlı ciltler, akneli/siyah noktalı cilt ve hassas cilt gibi cilt tipleri birbirinden çok farklı bakım ürünlerine ihtiyaç duyabilirler. Yves Rocher sizin için cilt temizliğinden başlayarak, cildinizin ihtiyacına göre farklı ürünler sunar. Tüm Yves Rocher ürünleri gibi bitkisel içerikli olan bu ürünler, uzman cilt bakımınızı kolaylıkla gerçekleştirmenizi sağlar. Normal/kuru ciltler, karma/yağlı ciltler, hassas ciltler ve akneli/siyah noktalı ciltlere özel uzman cilt bakım serileriyle cilt temizleyici, gündüz ve gece bakım ürünlerini keşfedin! Bitkisel içerikli Yves Rocher ürünleri her cilt tipinin ihtiyacına cevap verir ve sizi istediğiniz sağlıklı ve canlı bir cilde kavuşturur.',
  },
  'cilt-bakimi-cilt-tipine-gore-kuru-cilt': {
    baslik: 'Kuru Cilt',
    metin: 'Her cilt tipi farklı bakım ürünlerine ihtiyaç duyar. Normal ciltler ve kuru ciltler, diğer cilt tiplerine göre daha fazla nemlendirmeye ihtiyaç duyarlar. Yves Rocher’nin normal cilt ve kuru ciltlere özel cilt bakım serisinde, bu cilt tipinin yaşadığı problemlere çözüm sunacak bitkisel içerikli ürünler yer alır. Cilt kuruluğu için cilt temizliği aşamasından başlayarak, normal/kuru ciltlerin ihtiyaç duyduğu nemi sağlayan ürünler özel olarak geliştirilmiştir. Normal cilt ve/veya kuru cilt tipine sahipseniz, bitkisel içerikli Yves Rocher kuru ciltler için maske, temizleme jeli, peeling, nemlendirici krem sayesinde cildinizi rahatlatabilir, cildinizin nem dengesini uzun süre korumasını sağlayabilirsiniz.',
  },
  'cilt-bakimi-cilt-tipine-gore-akneye-egilimli-cilt': {
    baslik: 'Akneye Eğilimli Cilt',
    metin: 'Yves Rocher uzmanlarının, Pure System serisini daha da etkili hale getirmek üzere yaptıkları çalışmalar sonunda geliştirilen, tamamen yenilenmiş Sebo Pure Vegetal serisi sizlerle! Serinin bitkisel içeriği,Kanada ormanlarının derinlerinde bulunan %100 bitkisel Boreal Çay Tozu, sebum üretimini dengeler, böylece cilt parlamalarının önüne geçilir. Cildin hücresel yenilenme süresini uyararak ciltteki akne, sivilce ve siyah noktaların hızla yok olmasını sağlar. Sadece Yves Rocher ürünlerinde kullanılan antibakteriyel özelliğe sahip, keklik üzümü yaprağından elde edilen % 100 Bitkisel Salisilik Asit sayesinde ise; cildiniz arınırken, kusurlarınızda gözle görülür azalma sağlar. Temizleme jeli ve tonik ile arınan ve matlaşması sağlanan cilt, bakım kremi ile sivilce ve siyah noktalardan, rahatsız edici izlerden kurtulur. Seride yer alan, haftada 1 veya 2 defa kullanımı önerilen yeni kömür maskesi de gözenekleri derinlemesine arındırır. Normal cilt, 28 günde yenilenmesini tamamlarken, yağlı ve akneli (sivilceli) cilt gözeneklerin tıkanıklığı nedeniyle bu yenilenmesini daha geç tamamlar. Sebo Pure Vegetal serimiz sayesinde tıkanık gözenekler açılır, cildiniz arınır ve yenilenme süresi hızlanırken cildiniz nefes alır. Yeni serimiz ile fazla yağdan ve cilt kusurlarından arınmış, matlaşmış ve dengeye kavuşmuş bir cilde merhaba deyin !',
  },
  'cilt-bakimi-cilt-tipine-gore-yagli-cilt': {
    baslik: 'Yağlı Cilt',
    metin: '',
  },
  'cilt-bakimi-cilt-tipine-gore-karma-cilt': {
    baslik: 'Karma Cilt',
    metin: '',
  },
  'cilt-bakimi-cilt-tipine-gore-hassas-cilt': {
    baslik: 'Hassas Cilt',
    metin: 'Hassas ciltler özel bakıma ihtiyaç duyarlar. Hassas cilt bakımı için doğal içerikli ürünler tercih edilmeli ve bu ürünler cildi yatıştırıcı ve dış etkenlere karşı koruyucu nitelikte olmalıdır. Yves Rocher, hassasiyet problemine karşı en etkin çözümü sunabilmek için formüllerini, Yüksek Tolerans Kuralları’na uygun olarak dermatologların iş birliği ile geliştirmiştir, dermatolojik ve oftalmolojik kontrol altında test etmiştir ve alerjik tepkime teslerinden geçirmiştir. Formüller paraben, parfüm, tahriş edici madde ve renklendirici içermez.Yves Rocher Hassas Ciltler serisi size yatışmış, yumuşak ve ferah bir cilde kavuşmanız için gerekli olan uzman bakımı sunar.',
  },
  'cilt-bakimi-cilt-tipine-gore-normal-cilt': {
    baslik: 'Normal Cilt',
    metin: 'Cilt bakımınızı yaparken dikkat etmeniz gereken en önemli noktalardan biri cilt tipinize uygun ürünler seçebilmektir. Cilt bakımının her aşamasında farklı cilt tiplerine ve cilt ihtiyacına göre farklı ürünler gerekebilir. Normal/kuru cilt, karma/yağlı ciltler, akneli sivilceli /siyah noktalı cilt ve hassas cilt gibi cilt tipleri birbirinden çok farklı bakım ürünlerine ihtiyaç duyabilirler. Yves Rocher sizin için cilt temizliğinden başlayarak, cildinizin ihtiyacına göre farklı ürünler sunar. Tüm Yves Rocher ürünleri gibi bitkisel içerikli olan bu ürünler, uzman cilt bakımınızı kolaylıkla gerçekleştirmenizi sağlar. Normal/kuru ciltler, karma/yağlı ciltler, hassas ciltler ve akneli/siyah noktalı ciltlere özel uzman cilt bakım serileriyle cilt temizleyici, gündüz ve gece bakım ürünlerini keşfedin! Bitkisel içerikli Yves Rocher ürünleri her cilt tipinin ihtiyacına cevap verir ve sizi istediğiniz sağlıklı ve canlı bir cilde kavuşturur.',
  },
  'cilt-bakimi-cilt-tipine-gore-olgun-ciltler': {
    baslik: 'Olgun Ciltler',
    metin: 'Olgun ciltler zamanla daha kuru ve ince hissedilebilir. Besleyici dokular ve düzenli güneş koruması cildin bakımlı görünmesini destekler. Yüz bakımına eller ve boyun gibi sık ihmal edilen bölgeleri de ekleyebilirsiniz.',
  },
  'cilt-bakimi-seriye-gore': {
    baslik: 'SERİYE GÖRE',
    metin: 'Dış görünüşünüzde oldukça önemli bir yere sahip olan cildinizin kusursuz yapısı her gün düzenli bir uzman bakıma ihtiyaç duyar. Doğru bir cilt bakımının ilk aşaması, cildi derinlemesine temizlemektir. Göz makyaj temizleyicileri, yüz temizleme jelleri, süt veya köpükle derinlemesine temizlenen cilt, ardından tonik uygulamasıyla gündüz veya gece bakımına hazırlanır. Cildin ihtiyacına göre, günlük bakım kremi öncesi serum ile konsantre bakım uygulanabilir. Cilde gündüz veya gece bakımı uygulanırken, göz çevresine özel bakım uygulanmalıdır. Günlük bakımın yanı sıra, haftalık bakım olarak, cildi ölü hücrelerden arındırmak için peelingler, cilde derinlemesine bakım yapmak için maskeler kullanılabilir. Yves Rocher’de, günlük ve haftalık kullanıma uygun birçok cilt bakım ürünü bulabilirsiniz. Seçeceğiniz ürünler, cilt tipinize ve ihtiyacınıza uygun olmalıdır. Her cilt tipine ve ihtiyacına göre hazırlanan serilerimiz: Anti Age Global, Sebo Vegetal, Sebo Pure Vegetal, Serum Vegetal, Riche Creme, Hydra Vegetal, Sensitive, White Botanical ile her cilde uygun uzman bakım ürünlerini bulabilirsiniz.',
  },
}
