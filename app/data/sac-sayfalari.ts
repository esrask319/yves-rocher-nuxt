import type { KesifBaglantisi } from '~/types/urun'

const sac = '/kategori/sac'
const urun = sac + '-urune-gore'
const ihtiyac = sac + '-ihtiyaca-gore'
const sacTipi = sac + '-sac-tipine-gore'
const erkek = sac + '-erkek-sac-bakimi'

const anaBaglantilar: KesifBaglantisi[] = [
  { ad: 'SAÇ', yol: sac },
  { ad: 'İHTİYACA GÖRE', yol: ihtiyac },
  { ad: 'SAÇ TİPİNE GÖRE', yol: sacTipi },
  { ad: 'Saç Bakım Setleri', yol: '/kategori/sac-bakim-setleri' },
  { ad: 'ÜRÜNE GÖRE', yol: urun },
  { ad: 'ERKEK SAÇ BAKIMI', yol: erkek },
]
const urunBaglantilari: KesifBaglantisi[] = [
  { ad: 'ÜRÜNE GÖRE', yol: urun },
  { ad: 'Saç Bakım Rutinleri', yol: '/kategori/sac-bakim-rutinleri' },
  { ad: 'Saç Kremi', yol: '/kategori/sac-kremleri' },
  { ad: 'Şampuan', yol: '/kategori/sampuanlar' },
  { ad: 'Uzman Saç Bakımı', yol: '/kategori/sac-serumlari' },
  { ad: 'Saç Maskesi', yol: '/kategori/sac-maskeleri' },
  { ad: 'Saç Problemlerine Özel', yol: '/kategori/sac-problemlerine-ozel' },
  { ad: 'Katı Şampuan', yol: '/kategori/kati-sampuan' },
  { ad: 'Durulanan Saç Sirkesi', yol: '/kategori/durulanan-sac-sirkesi' },
]
const ihtiyacBaglantilari: KesifBaglantisi[] = [
  { ad: 'İHTİYACA GÖRE', yol: ihtiyac },
  { ad: 'Parlaklık Veren Saç Bakımı', yol: ihtiyac + '-parlaklik-veren' },
  { ad: 'Hacim Saç Bakımı', yol: ihtiyac + '-hacim' },
  { ad: 'Kepek Önleyici Saç Bakımı', yol: ihtiyac + '-kepek-onleyici' },
  { ad: 'Arındırıcı Saç Bakımı', yol: ihtiyac + '-arindirici' },
  { ad: 'Saç Dökülmesine Karşı Saç Bakımı', yol: ihtiyac + '-sac-dokulmesine-karsi' },
  { ad: 'Onarıcı Saç Bakımı', yol: ihtiyac + '-onarici' },
  { ad: 'Besleyici Saç Bakımı', yol: ihtiyac + '-besleyici' },
  { ad: 'Yatıştırıcı/Elektriklenme Karşıtı Bakımı', yol: ihtiyac + '-yatistirici-elektriklenme-karsiti' },
]
const sacTipiBaglantilari: KesifBaglantisi[] = [
  { ad: 'SAÇ TİPİNE GÖRE', yol: sacTipi },
  { ad: 'İnce Telli Saçlar için Saç Bakımı', yol: sacTipi + '-ince-telli' },
  { ad: 'Yağlı Saçlar için Saç Bakımı', yol: sacTipi + '-yagli' },
  { ad: 'Yıpranmış Saçlar için Saç Bakımı', yol: sacTipi + '-yipranmis' },
  { ad: 'Normal Saçlar için Saç Bakımı', yol: sacTipi + '-normal' },
  { ad: 'Boyalı Saçlar için Saç Bakımı', yol: sacTipi + '-boyali' },
  { ad: 'Kuru Saçlar için Saç Bakımı', yol: sacTipi + '-kuru' },
  { ad: 'Cansız Saçlar için Saç Bakımı', yol: sacTipi + '-cansiz' },
  { ad: 'Kıvırcık Saçlar için Saç Bakımı', yol: sacTipi + '-kivircik' },
]
const erkekBaglantilari: KesifBaglantisi[] = [
  { ad: 'ERKEK SAÇ BAKIMI', yol: erkek },
  { ad: 'Erkekler İçin Uzman Saç Bakımı', yol: '/kategori/erkekler-icin-uzman-sac-bakimi' },
  { ad: 'Erkek Şampuan', yol: '/kategori/erkek-sampuan' },
]

/** Sayfanın altındaki "Daha Fazlasını Keşfedin!" bağlantıları. En fazla sekiz kutu gösterilir. */
export function sacKesifBaglantilari(slug: string): KesifBaglantisi[] {
  const yol = '/kategori/' + slug
  const liste = anaBaglantilar.some(baglanti => baglanti.yol === yol) ? anaBaglantilar
    : yol.startsWith(ihtiyac) ? ihtiyacBaglantilari
      : yol.startsWith(sacTipi) ? sacTipiBaglantilari
        : erkekBaglantilari.some(baglanti => baglanti.yol === yol) ? erkekBaglantilari
          : urunBaglantilari
  return liste.filter(baglanti => baglanti.yol !== yol).slice(0, 8)
}

/** Fiyat dışındaki filtre düğmeleri, referans sitedeki sırayla. */
export function sacFiltreSirasi(slug: string): string[] {
  const yol = '/kategori/' + slug
  if (['sac-problemlerine-ozel', 'sac-bakim-rutinleri', 'sac-bakim-setleri'].includes(slug)) return []
  if (yol === ihtiyac + '-sac-dokulmesine-karsi') return ['tip']
  if (yol.startsWith(ihtiyac + '-') && !yol.endsWith('-elektriklenme-karsiti')) return ['tip', 'sac']
  if (slug === 'erkekler-icin-uzman-sac-bakimi' ||
    (yol.startsWith(sacTipi + '-') && !yol.endsWith('-kivircik') && !yol.endsWith('-asi-ve-kabarik'))) return ['tip', 'ihtiyac']
  return ['tip', 'sac', 'ihtiyac']
}

/** Menüde yer almayan ama Keşfedin alanından açılan sayfaların bağlı olduğu grup. */
export const menuDisiSacSayfalari: Readonly<Record<string, string>> = {
  'sac-bakim-rutinleri': urun,
  'sac-bakim-setleri': sac,
}

/** Kısa tanıtım yazıları. Uzun yazılar `uzun-tanitimlar.json` dosyasındadır. Metni olmayan sayfalarda referans sitedeki gibi yalnızca başlık gösterilir. */
export const sacTanitimMetinleri: Readonly<Record<string, string>> = {
  sac: '',
  sampuanlar: '',
  'sac-kremleri': '',
  'sac-ihtiyaca-gore-kepek-onleyici': '',
  'sac-ihtiyaca-gore-sac-dokulmesine-karsi': '',
  'sac-sac-tipine-gore-yagli': '',
  'sac-sac-tipine-gore-yipranmis': '',
  'sac-sac-tipine-gore-boyali': '',
  'sac-sac-tipine-gore-kivircik': '',
  'sac-urune-gore': 'Herkes için sağlıklı ve canlı saçlar güzel görünmenin önemli bir parçasıdır. Bu sebeple doğru saç bakımı ve doğru ürün kullanımı büyük önem taşır. Düzenli ve bilinçli ürün kullanımı saçlarınızın canlılığını geri kazandırırken, sağlıklı ve parlak saçlarınızla tüm gözler üstünüzde olsun! Saç serimizin bitkisel içeriği Organik Agav ile saç derisindeki kan dolaşımı artarken* kökten uca sağlıklı saçlar artık hayal değil! Saç bakımı en başta doğru şampuan seçimiyle başlar. Saçınızın ve saç derinizin ihtiyacına göre en uygun şampuanı kullandıktan sonra, bakımınızı saç kremleri ve saç maskeleriyle tamamlayabilir; saçınızın ihtiyacına göre saç serumları, saç yağları, saç iksiri(sirkesi), saç peelingi, ve saç kürüyle saçınızın tüm ihtiyacına yönelik uzman bakım sağlayabilirsiniz. Size değer veren ve doğadan ilham alan Yves Rocher ürünleri ile sizde saçlarınıza gerektiği özeni gösterin! *In Vitro Test Sonucu',
  'sac-maskeleri': 'Cildiniz gibi saçınız da hem günlük hem de haftalık bakıma ihtiyaç duyar. Zamanla sağlığını kaybetmiş,cansızlaşmış saçlar için günlük bakımın yanında haftalık uygulayacağınız saç maskesi ile saçınızı eski sağlığına daha hızlı kavuşturun. İçeriğindeki bitkisel yağlar ve bitkilerin mucizesiyle saçlarınız ışıltısını geri kazansın. Size en uygun ürünü bulmak için saç maskelerimize göz atın!',
  'durulanan-sac-sirkesi': 'Yves Rocher\'den her saçın ihtiyacına yönelik saç sirkeleri ! Frambuazlı saç sirkesi ile parlak ve sağlıklı saçlara sahip olun!',
  'sac-serumlari': 'Her saç özeldir ve özel bakımı hak eder. Cildiniz için özenle seçtiğiniz bakım ürünleriniz gibi güzelliğinizi tamamlayan saçlarınızı da şımartın. Yves Rocher laboratuarlarında botanik bilimcilerimizin çalışmaları sonucu bitkilerden ilham alınarak hazırlanan saç peelingimiz saç derinizi yumuşacık yaparken, saç serumlarımız saçınıza eşsiz bir parlaklık sunacak. Saçınızı yağlandırmadan bakım yapan saç yağlarımız ise; saça kaybettiği nemini geri kazandıracak. Saç dökülmesi problemleminize destek olarak saç oluşumunu destekleyen kürümüz ile saçlarınız daha dolgun ve etkileyici olacak. Saçınıza en uygun uzman bakım ürünlerimizi inceleyin!',
  'sac-problemlerine-ozel': 'Herkesin zaman zaman başına gelen saç dökülmesi ve kepek probleminin çözümünü doğada arayan Yves Rocher uzmanları size özel bitkisel içeriklerden oluşan serileri hazırladı. Çevresel faktörler, kullanılan kimyasal ürünler, stres, hava şartları gibi sebeplerle oluşabilen bu problemlerin önüne geçmek artık hayal değil. Saç serimizin içeriğindeki Organik Agav, saç derisindeki kan dolaşımını arttırarak* kökten uca beslenmiş, sağlıkla uzayan saçlara kavuşmanızı sağlar. Saç oluşumunu destekleyen şampuanımız, saç kremimiz ve saç bakım kürümüz ile sağlıklı ve canlı saçlara sahip olabilir, saç dökülmesinin önüne geçebilirsiniz. Kepek önleyici şampuan ve saç kremi sayesinde ise; saç derisi yatışır, arınır ve kepek oluşumu önlenir. Uzman bakım saç ürünlerimizle saçınıza iyilik yapın! *In Vitro Test Sonucu',
  'sac-bakim-rutinleri': 'Bakım rutini, birbirini tamamlayan ürünlerin düzenli sırayla kullanılmasıdır. Bu kategoride şu anda ürün bulunmuyor. Aynı ihtiyaca yönelik şampuan, saç kremi ve maskeyi bir araya getirerek kendi rutininizi oluşturabilirsiniz.',
  'sac-bakim-setleri': 'Herkes için sağlıklı ve canlı saçlar güzel görünmenin önemli bir parçasıdır. Bu sebeple doğru saç bakımı ve doğru ürün kullanımı büyük önem taşır. Saç bakım setleri düzenli ve bilinçli ürün kullanımı saçlarınızın canlılığını geri kazandırırken, sağlıklı ve parlak saçlarınızla tüm gözler üstünüzde olsun! Saç serimizin bitkisel içeriği Organik agav, saç köklerinin derinlemesine beslenmesine yardımcı olur. Saç bakımı en başta doğru şampuan seçimiyle başlar. Saçınızın ve saç derinizin ihtiyacına göre en uygun şampuanı kullandıktan sonra, bakımınızı saç kremleri ve maskeleriyle tamamlayabilir; saçınızın ihtiyacına göre saç serumları, saç yağları, saç iksiri(sirkesi), saç peelingi, ve saç kürüyle saçınızın tüm ihtiyacına yönelik saç bakım setleri ile uzman bakım sağlayabilirsiniz. Size değer veren ve doğadan ilham alan Yves Rocher ürünleri ile sizde saçlarınıza gerektiği özeni gösterin!',
  'kati-sampuan': 'Yves Rocher\'den doğa dostu katı şampuanlar! Sağlıklı saçlara sahip olmanız için özel olarak üretilen katı şampuanlar ile daha az plastik! Sıfır atık hedefiyle üretilen bu şampuanların 1 tanesi 300 ml miktarındaki 2 sıvı şampuana eşit yıkama sağlar. Sülfatsız şampuan arayanlar için de ideal olan katı şampuan, yoğun köpüren dokusu ve %99 doğada çözünebilen formülü ile keyifli bir kullanım sağlar. Saçlarınızın parlak, yumuşak ve sağlıklı olmasına yardımcı olur.',
  'sac-ihtiyaca-gore': 'Her cilt farklıdır ve cildin ihtiyacına yönelik bakım ürünü kullanmak çok önemlidir. Her cilt tipi farklı ihtiyaca sahiptir. Normal ve kuru ciltlerin nemlendirici özelliğe, hassas ciltlerin yatıştırıcı özelliğe, karma ve yağlı ciltlerin için mat bir görünüme, akneli ve sivilceli bir ciltlerin kusur giderici özelliğe ihtiyaçları vardır. Her ihtiyaca yönelik ürünleri Bitkisel Kozmetik Laboratuarlarında uzmanlarıyla geliştiren Yves Rocher, size en uygun tedavi ve uzman bakımı sunuyor.',
  'sac-ihtiyaca-gore-besleyici': 'Bitkisel içeriği yenilenmiş serimizle, saçlarınız nemini ve sağlığını geri kazansın! Saç derisinin yetersiz yağ salgılaması gibi iç etkenler, uzun süreli güneşlenme gibi dış etkenler saçlarda kuruluğa yol açabilir. Perma ve boya gibi kimyasal işlemler de saçta cansızlık ve kuruluğa neden olabilir. Dengeli beslenmek, doğru tarama ve uygun bakımı sağlamak saçlara ihtiyaç duyulan canlılığı, parlaklığı ve nemi sağlayacaktır. Yves Rocher, saç bakımı önce saç derisinden başlar ilkesiyle geliştirdiği, formülündeki Agav bitkisi ile saç derisindeki kan dolaşımını arttırıp* uzman bakımda yeni bir devir başlattı. Bitkisel içeriğindeki Avokado yağı, kuru saçların ihtiyacı olan nemi geri kazandırır, saçı derinlemesine besler. Şampuan ve saç kreminin yanısıra yeni günlük saç bakım kremi ve saç maskesi ürünlerini geliştiren Yves Rocher ile sağlıklı saçların ihtiyacı olan doğal bakımı keşfedin! *In Vitro Testi Sonucu',
  'sac-ihtiyaca-gore-onarici': 'Yıpranmış saçların ihtiyacı, günlük bakımın yanında saç bakım yağları, saç maskesi gibi özel ürünlerle yapılan yoğun bakımdır. Bu sayede saçlar, eski hallerine dönerek canlılık ve doğallık kazanırlar. Saç yıpranmasında en önemli etken saçın nemini kaybetmesidir. Saç tellerinde,gerekli miktarda su bulunmaması halinde elastikiyetini kaybeder ve zayıflar. Sağlığını kaybeden saç teli kopar. Kırılma olayı saç telinin incelmesi ve kopması şeklinde olur. Uygun ürünler kullanılmadığı taktirde saç kestirilse dahi kırılma devam edebilir. Dolayısıyla kırılmaya yatkın saçın öncelikle nem ve protein ihtiyacı giderilmelidir. Saçlar en çok taranırken, fön-maşa gibi ısı yardımıyla saça şekil verilirken kırılmaya maruz kalır. Kırıkları önlemek için saçların nemliyken geniş dişli taraklarla taranması, taramaya saçın uçlarından başlanarak açıldıkça yavaş yavaş yukarı doğru çıkılması tavsiye edilir. Yves Rocher, yıpranmış saçlar için geliştirdiği yenilenen bitkisel bakım ürünleri ile saçların ihtiyacı olan nazik ve uzman bakımı mümkün kılar. Agav, saç derisine nüfuz ederek kan dolaşımını arttırırken, Jojoba yağı ise; yıpranan saçların ihtiyacı olan nemi ve bakımı sağlar. Saç onarıcı yağ ve saç bakım maskesi gibi bitkisel ürünler sayesinde hızla onarılan saçlar, maruz kaldığı yıpranmadan korunarak yeniden canlı ve sağlıklı bir görünüme kavuşur.',
  'sac-ihtiyaca-gore-parlaklik-veren': 'Saçlarımız, yaşam ve beslenme biçiminizden, duygusal durumunuzdan, kullandığınız şampuan ve bakım ürünlerinden kolayca etkilenebilirler. Görünüşünüzün etkileyici duruşunu borçlu olduğunuz saçlarınıza, sağlıklı bir bakım yapmak ve doğru ürünleri kullanmak bu nedenle oldukça önemlidir. Doğada çözünebilen bitkisel formüllere sahip, silikon içermeyen yenilenen Yves Rocher ürünleriyle normal saçlarınıza, ihtiyacına göre sağlık, canlılık, parlaklık, yumuşaklık ve hacim kazandırabilirsiniz, kolayca şekil verebilirsiniz. Güzel saçlar, sağlıklı saç derisiyle başlar. Serilerimizin yeni mucize bitkisel içeriği Agav , saç derisine işleyerek kan dolaşımını arttırır. * Böylece sağlıklı saç köklerinin oluşmasına yardımcı olur. Derinlemesine beslenen, yumuşak, parlak ve kolay taranan sağlıklı saçlara Yves Rocher’de rahatlıkla sahip olabilirsiniz. *In Vitro Test Sonucu',
  'sac-ihtiyaca-gore-arindirici': 'Saçlarımız, güzelliğimizi ve görünüşümüzü tamamlayan en önemli aksesuarımız. Saç derisinin sağlıklı olması için şampuan seçimi doğru yapılmalıdır. Yves Rocher’nin yenilenmiş bitkisel içerikli, dermatolojik olarak test edilen yağlı saçlara özel şampuanı, saç bakımınız için en doğru seçim. Saç kökünde bulunan yağ keseciklerinin görevi, saç derisinde dış etkenlere ve mikroorganizmalara karşı koruyucu bir tabaka oluşturmaktır. Ancak bu keseciklerin çok fazla büyümesi ya da salgısının artması sonucunda çok daha kalın bir yağ tabakası oluşur. Bu durumda saç derisi olumsuz etkilenir. Aşırı yağlanma beraberinde kepeklenme, saç tellerinde zayıflama ve dökülme getirebilir. Saçlardaki yağlanmada, genetik faktörler, yaş, beslenme, metabolizma, stres ve hormonal denge önemli faktörlerdir. Yağlanmayı geciktirmek için yağlı yiyeceklerden oluşan beslenme şeklinden kaçınmak gerekir. Yağlı saçlar için özel olarak geliştirilmiş, saçlardaki yağı kontrol altına alan şampuanlar da yağlanma problemlerinde etkilidir. Ayrıca yağlanmayı önlemek için gün içinde saçlarınıza sık dokunmamaya ve saçlarınızı çok sıcak suyla yıkamamaya dikkat etmelisiniz. Yeni bitkisel içeriğimiz Agav Otu, saç derisine işleyerek kan dolaşımını arttırır* ve size yağlanmanın saç derisine olan olumsuz etkilerini ortadan kaldırır. Daha sağlıkı saç köklerinin oluşumunu sağlar. Yves Rocher’nin yağlı saçlar için geliştirilen şampuan ve saç maskesi ile, tamamen organik olarak kullanılan Isırgan Otu, saç diplerinin derinlemesine temizlenmesinde etkilidir, saçları arındırır, saç köklerinin beslenip güçlenmesine, saç derisinde üretilen sebum miktarını dengelemeye yardımcıdır. Bu sayede yağlanmayı önler, arınmış saçlarınız canlanır, parlar ve sağlık kazanır.',
  'sac-ihtiyaca-gore-hacim': 'Saç bakımı saç derisinden başlar ilkesiyle geliştirilen bitkisel içeriğindeki Agav ile saç derisindeki kan dolaşımı hızlanırken*, Organik Kinoa ile saçınıza dolgunluk ve hacim kazandıran yeni serimiz karşınızda! Göz alıcı, hacimli ve parlak saçlara sahip olmak birçok insanın hayalidir. Saçlarınızın yapısını kendiniz seçemeseniz de doğru şampuan ve bakım ürünlerini kullanarak, sağlıklı ve canlı bir görünüme kavuşmalarını sağlayabilirsiniz. İnce telli saçlar özel bir bakıma gereksinim duyar. Doğru şampuanı seçmek, zararlı kimyasallar içermeyen, saçları ağırlaştırmayan ve saç derisini besleyerek canlandıran ürünler kullanmak oldukça önemlidir. İnce telli saçlar için hacim kazandıran bir şampuan kullanılmalıdır. Saç dibine masaj yapmak ve saçları öne doğru eğerek içten fırçalamak da saçlara hacim kazandırmaya yardımcı olacaktır. Yves Rocher’nin yeni bitkisel içerikli, saçı kökten uca besleyen ve yenileyen, dermatolojik kontrol altında test edilerek geliştirilen ince telli saçlara özel hacim veren saç spreyi ve hacim veren şampuanını keşfedin!',
  'sac-sac-tipine-gore': 'Her saç tipi özel bakıma ihtiyaç duyar. Yves Rocher uzmanları, size en uygun bakımı sağlamak için doğadan ilham aldı. Birbirinden değerli bitkileri formülize ederek size özel serileri hazırladı. Canlı,parlak ve sağlıklı saçlara sahip olmak için saçınızın tüm ihtiyacını karşılamak üzere geliştirilen saç ürünlerimiz, saçı kökten uca besleyerek, yenilenmesine ve sağlıkla uzamasına yardımcı olur.Yenilenen serimizin yıldız bitkisel içeriği Organik Agav,saç derisindeki kan dolaşımını 2 kat arttırarak, daha iyi beslenmiş saç köklerinin oluşmasına yardımcı olur. * Agavın yanı sıra,saça mükemmel bakım yapan ikincil bitkisel içeriklerle harmanlanmış serimiz ile saçınızı beslerken,kuru saçlara avokadonun mucizesiyle nemini geri kazandıracak, acai üzümü ile boyalı saçlarınızın rengini uzun süre koruyacaksınız. Kinoa içeren ürünlerimizle saçlarınıza hacim katarken, organik sefa çiçeğinin mucize yenilemesiyle yumuşacık saçlara sahip olacaksınız. Canlılığını kaybetmiş saçlarınıza en uygun saç peelingi,maskesi ve kürleriyle uzman bakım yaparak, mükemmel saçlara merhaba deyin ! Çevresel faktörler, saç şekillendirme yöntemleri,saç boyası gibi saçı yıpratan etkilere karşı mükemmel sonuç sağlayan serimiz siz ve sevdikleriniz için ideal saç bakımını sunuyor. Her saç tipine uygun şampuan,saç kremi,saç maskesi ve bakım kremleri ile saçınızdaki bitkisel dokunuşun keyfini çıkarın! *In Vitro Test Sonucu',
  'sac-sac-tipine-gore-normal': 'Saçlarımız, yaşam ve beslenme biçiminizden, duygusal durumunuzdan, kullandığınız şampuan ve bakım ürünlerinden kolayca etkilenebilirler. Görünüşünüzün etkileyici duruşunu borçlu olduğunuz saçlarınıza, sağlıklı bir bakım yapmak ve doğru ürünleri kullanmak bu nedenle oldukça önemlidir. Doğada çözünebilen bitkisel formüllere sahip, silikon içermeyen yenilenen Yves Rocher ürünleriyle normal saçlarınıza, ihtiyacına göre sağlık, canlılık, parlaklık, yumuşaklık ve hacim kazandırabilirsiniz, kolayca şekil verebilirsiniz. Güzel saçlar, sağlıklı saç derisiyle başlar. Serilerimizin yeni mucize bitkisel içeriği Agav , saç derisine işleyerek kan dolaşımını arttırır. * Böylece sağlıklı saç köklerinin oluşmasına yardımcı olur. Derinlemesine beslenen, yumuşak ve kolay taranan sağlıklı saçlara Yves Rocher’de rahatlıkla sahip olabilirsiniz. *In Vitro Test Sonucu',
  'sac-sac-tipine-gore-ince-telli': 'Saç bakımı saç derisinden başlar ilkesiyle geliştirilen bitkisel içeriğindeki Agav ile saç derisindeki kan dolaşımı hızlanırken*, Organik Kinoa ile saçınıza dolgunluk ve hacim kazandıran yeni serimiz karşınızda! Göz alıcı, hacimli ve parlak saçlara sahip olmak birçok insanın hayalidir. Saçlarınızın yapısını kendiniz seçemeseniz de doğru şampuan ve bakım ürünlerini kullanarak, sağlıklı ve canlı bir görünüme kavuşmalarını sağlayabilirsiniz. İnce telli saçlar özel bir bakıma gereksinim duyar. Doğru şampuanı seçmek, zararlı kimyasallar içermeyen, saçları ağırlaştırmayan ve saç derisini besleyerek canlandıran ürünler kullanmak oldukça önemlidir. İnce telli saçlar için hacim kazandıran bir şampuan kullanılmalıdır. Saç dibine masaj yapmak ve saçları öne doğru eğerek içten fırçalamak da saçlara hacim kazandırmaya yardımcı olacaktır. Yves Rocher’nin yeni bitkisel içerikli, saçı kökten uca besleyen ve yenileyen, dermatolojik kontrol altında test edilerek geliştirilen ince telli saçlara özel hacim veren saç spreyi ve hacim veren şampuanını keşfedin!',
  'sac-sac-tipine-gore-kuru': 'Bitkisel içeriği yenilenmiş serimizle, saçlarınız nemini ve sağlığını geri kazansın! Saç derisinin yetersiz yağ salgılaması gibi iç etkenler, uzun süreli güneşlenme gibi dış etkenler saçlarda kuruluğa yol açabilir. Perma ve boya gibi kimyasal işlemler de saçta cansızlık ve kuruluğa neden olabilir. Dengeli beslenmek, doğru tarama ve uygun bakımı sağlamak saçlara ihtiyaç duyulan canlılığı, parlaklığı ve nemi sağlayacaktır. Yves Rocher, saç bakımı önce saç derisinden başlar ilkesiyle geliştirdiği, formülündeki Agav bitkisi ile saç derisindeki kan dolaşımını arttırıp* uzman bakımda yeni bir devir başlattı.Bitkisel içeriğindeki Avokado yağı, kuru saçların ihtiyacı olan nemi geri kazandırır, kuru saçlara özel saç bakım kürü ile saçı derinlemesine besler. Şampuan ve saç kreminin yanısıra yeni günlük saç bakım kremi ve saç maskesi ürünlerini geliştiren Yves Rocher ile sağlıklı saçların ihtiyacı olan doğal bakımı keşfedin! *In Vitro Testi Sonucu',
  'sac-sac-tipine-gore-cansiz': 'Çevresel faktörler,ısıyla yapılan saç şekilendirmeler(fön,maşa vs), yaz aylarında deniz,havuz ve güneşe maruz kalan saçlar canlılığını yitirir ve matlaşır. Kötü saç günlerini geride bırakmak için size özel saç bakım serilerimizi geliştirdik. Saçınıza ihtiyacı olan parlaklığı ve sağlığı geri kazandırmak için ürünlerimizle saçınıza detoks etkisi yaratın. Cansız saçlar için çevrenin zararlı etkilerinden saçınızı korurken, hem saç tellerinize hem de saç derinize uzman bakım yaparak eski canlılığını,parlaklığını geri kazandırın!',
  'sac-erkek-sac-bakimi': 'Erkeklere özel saç bakım ürünleri Yves Rocher\'de! Erkeklere özel şampuanlar, saç kremleri, saç bakım kürlerini bulabilirsiniz. Saç dökülmesi, saçların cansızlaşması ve incelmesi gibi birçok nedenden dolayı ortaya çıkan bir sorundur. Erkeklerde saç dökülmesi, saç oluşumunu destekleyen hormonların kadınlara göre daha erken zayıflaması nedeniyle daha genç yaşta meydana gelir.Yves Rocher’nin yeni bitkisel formüllü ürünleri,doğru saç bakımının saç derisinden başladığı ilkesiyle geliştirildi. Serinin bitkisel içeriğinde bulunan, Organik Agav, saç derisindeki kan dolaşımını arttırarak,saç oluşumunu ve beslenmeyi güçlendirir. Erkekler için şampuanlar, saç maskeleri, bakım kürlerini keşfedin!',
  'erkek-sampuan': 'Şaç bakımı doğru şampuan seçimi ile başlar. Her saç türünün ve saç derisinin farklı ihtiyacı vardır. Yves Rocher olarak biz, bitkisel içerikli şampuanlarımızla doğanın iyileştirici mucizesini saçlarınıza taşıdık. Her saç tipine uygun olarak üretilen şampuanlarımızla size en doğru bakımı sunmak için çalışan uzmanlarımız, saçınıza ihtiyacı olan nemi, parlaklığı ve sağlığı geri kazandırmak için yaptıkları çalışmaları saç serilerimize aktardı. Tüm şişelerimizde geri dönüştürülebilen ürünler kullanırken, doğaya ve size saygı duyuyoruz.',
  'erkekler-icin-uzman-sac-bakimi': 'Yves Rocher’de günlük cilt bakımınızın destekleyicisi uzman bakım ürünleriyle, cildinizin ihtiyaç duyduğu bakımı sağlayabilirsiniz. Cilt tipinize ve ihtiyacınıza uygun ürünlerle bitkisel gücün ilk uygulamadan itibaren farkını hissedeceksiniz. Cilt gençleştirici ve yenileyici seriden Gençleştirici ve Yenileyici Kür cildinizin yenilenmesine yardımcı olur. Leke karşıtı gençleştirici bakım serisinden Leke Giderici Uzman Bakım ürünü ise bitkisel yollarla lekelerin önüne geçer, yaşlanma karşıtı bakımınıza katkıda bulunur. Daha fazlası için tüm uzman bakım ürünlerimizi keşfedin.',
}
