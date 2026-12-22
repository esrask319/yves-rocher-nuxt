import makyajFiltreleri from './makyaj-filtreleri.json'
import makyajSiralari from './makyaj-siralari.json'
import kategoriVerisi from './kategoriler.json'
import type { MenuPaneliGrubu } from '~/types/menu-paneli'
import type { FiltreSecenegi } from '~/types/katalog'
import type { KesifBaglantisi } from '~/types/urun'

export const makyajYolu = '/kategori/makyaj'

const ten = '/kategori/ten-makyaji'
const dudak = '/kategori/dudak-makyaji'
const goz = '/kategori/goz-makyaji'
const tirnak = '/kategori/tirnak-makyaji'

export const makyajGruplari: MenuPaneliGrubu[] = [
  { ad: 'Ten makyajı', yol: ten },
  { ad: 'Dudak makyajı', yol: dudak },
  { ad: 'Göz makyajı', yol: goz },
  { ad: 'Tırnak makyajı', yol: tirnak },
].map(({ ad, yol }) => ({
  ad,
  yol,
  tumu: yol,
  baglantilar: kategoriVerisi
    .filter(kategori => 'ustSlug' in kategori && '/kategori/' + kategori.ustSlug === yol && !('menudeGizli' in kategori))
    .map(kategori => ({ ad: kategori.ad, yol: '/kategori/' + kategori.slug })),
}))

/** Menüde yer almayan ama Keşfedin alanından açılan sayfaların bağlı olduğu grup. */
export const menuDisiMakyajSayfalari: Readonly<Record<string, string>> = {
  'makyaj-setleri': makyajYolu,
  'dudak-makyaji-aksesuarlari': dudak,
  'tirnak-makyaji-aksesuarlari': tirnak,
}

const anaBaglantilar: KesifBaglantisi[] = [
  { ad: 'MAKYAJ', yol: makyajYolu },
  { ad: 'TEN MAKYAJI', yol: ten },
  { ad: 'TIRNAK MAKYAJI', yol: tirnak },
  { ad: 'DUDAK MAKYAJI', yol: dudak },
  { ad: 'Makyaj Setleri', yol: '/kategori/makyaj-setleri' },
  { ad: 'GÖZ MAKYAJI', yol: goz },
]
const altBaglantilar: KesifBaglantisi[][] = [
  [
    { ad: 'TEN MAKYAJI', yol: ten },
    { ad: 'Makyaj Fırçası ve Aksesuar', yol: '/kategori/makyaj-fircasi-ve-aksesuar' },
    { ad: 'Makyaj Temizleyici', yol: '/kategori/makyaj-temizleyici' },
    { ad: 'Kapatıcı', yol: '/kategori/kapatici' },
    { ad: 'Makyaj Bazı', yol: '/kategori/makyaj-bazi' },
    { ad: 'Allık', yol: '/kategori/allik' },
    { ad: 'Pudra ve Kontür', yol: '/kategori/pudra-ve-kontur' },
    { ad: 'Fondöten', yol: '/kategori/fondoten' },
    { ad: 'Aydınlatıcı', yol: '/kategori/aydinlatici' },
  ],
  [
    { ad: 'DUDAK MAKYAJI', yol: dudak },
    { ad: 'Dudak Kalemi', yol: '/kategori/dudak-kalemi' },
    { ad: 'Dudak Parlatıcı', yol: '/kategori/dudak-parlatici' },
    { ad: 'Aksesuarlar', yol: '/kategori/dudak-makyaji-aksesuarlari' },
    { ad: 'Ruj', yol: '/kategori/ruj' },
    { ad: 'Dudak Nemlendirici', yol: '/kategori/dudak-nemlendirici' },
  ],
  [
    { ad: 'GÖZ MAKYAJI', yol: goz },
    { ad: 'Kaş Kalemi ve Maskarası', yol: '/kategori/kas-kalemi-ve-maskarasi' },
    { ad: 'Fırça ve Aksesuar', yol: '/kategori/goz-makyaji-firca-ve-aksesuar' },
    { ad: 'Göz Farı', yol: '/kategori/goz-fari' },
    { ad: 'Maskara', yol: '/kategori/maskara' },
    { ad: 'Göz Kalemi', yol: '/kategori/goz-kalemi' },
    { ad: 'Göz Makyaj Paleti', yol: '/kategori/goz-makyaj-paleti' },
    { ad: 'Göz Makyaj Temizleyici', yol: '/kategori/goz-makyaji-temizleyicileri' },
    { ad: 'Eyeliner', yol: '/kategori/eyeliner' },
  ],
  [
    { ad: 'TIRNAK MAKYAJI', yol: tirnak },
    { ad: 'Oje', yol: '/kategori/oje' },
    { ad: 'Tırnak Bakımı', yol: '/kategori/tirnak-bakimi' },
    { ad: 'Oje Çıkarıcı', yol: '/kategori/oje-cikarici' },
    { ad: 'Aksesuarlar', yol: '/kategori/tirnak-makyaji-aksesuarlari' },
    { ad: 'Oje Bazı & Tırnak Parlatıcısı', yol: '/kategori/oje-bazi-ve-tirnak-parlaticisi' },
  ],
]

/** Sayfanın altındaki "Daha Fazlasını Keşfedin!" bağlantıları. */
export function makyajKesifBaglantilari(slug: string): KesifBaglantisi[] {
  const yol = '/kategori/' + slug
  const iceren = (liste: KesifBaglantisi[]) => liste.some(baglanti => baglanti.yol === yol)
  const liste = iceren(anaBaglantilar) ? anaBaglantilar : altBaglantilar.find(iceren) ?? anaBaglantilar
  return liste.filter(baglanti => baglanti.yol !== yol)
}

type MakyajFiltresi = keyof typeof makyajFiltreleri

const filtreleriFarkliSayfalar: Readonly<Record<string, MakyajFiltresi[]>> = {
  fondoten: ['Ürün Tipi', 'Bölge', 'Renk', 'Doku'],
  kapatici: ['Ürün Tipi', 'Bölge', 'Renk', 'Doku'],
  'pudra-ve-kontur': ['Ürün Tipi', 'Bölge', 'Renk', 'Doku'],
  'makyaj-temizleyici': [],
  'makyaj-fircasi-ve-aksesuar': [],
  'makyaj-bazi': ['Ürün Tipi'],
  aydinlatici: ['Bölge', 'Renk'],
  ruj: ['Ürün Tipi', 'Bölge', 'Renk', 'Etki'],
  'dudak-nemlendirici': ['Ürün Tipi', 'Bölge'],
  maskara: ['Ürün Tipi', 'Bölge'],
  'goz-fari': ['Ürün Tipi', 'Bölge', 'Renk', 'Etki'],
  'goz-makyaj-paleti': ['Ürün Tipi', 'Bölge'],
  'goz-makyaji-temizleyicileri': ['Ürün Tipi'],
  'goz-makyaji-firca-ve-aksesuar': ['Ürün Tipi'],
  'tirnak-makyaji': ['Ürün Tipi', 'Bölge'],
  oje: ['Ürün Tipi', 'Bölge'],
  'oje-bazi-ve-tirnak-parlaticisi': ['Ürün Tipi', 'Bölge'],
  'tirnak-bakimi': ['Ürün Tipi', 'Bölge'],
  'oje-cikarici': ['Ürün Tipi', 'Bölge'],
}
const renkKodlari: Readonly<Record<string, string>> = {
  Bej: '#e5d8bc', Siyah: '#000', Mavi: '#005bbf', Kahverengi: '#84683d', Bakır: 'linear-gradient(135deg, #a5623c, #d3a88f 55%, #a5623c)',
  Altın: 'linear-gradient(135deg, #94813c, #d0c27a 55%, #94813c)', Yeşil: '#82b061', Gri: '#898989', Turuncu: '#ff9032', Pembe: '#ff4a9f',
  Mor: '#8f42b8', Kırmızı: '#df0505', Gümüş: 'linear-gradient(135deg, #8b8b8b, #f4f4f4 50%, #8b8b8b)', Şeffaf: 'transparent', Beyaz: '#fff',
}

/** Fiyat dışındaki filtre düğmeleri, referans sitedeki sırayla. */
export function makyajFiltreSirasi(slug: string): string[] {
  return filtreleriFarkliSayfalar[slug] ?? ['Ürün Tipi', 'Bölge', 'Renk']
}

/** Yalnızca sayfadaki ürünlerden en az birini gösteren seçenekleri verir. */
export function makyajFiltreSecenekleri(filtre: MakyajFiltresi, slug: string): FiltreSecenegi[] {
  const sayfadakiler = new Set((makyajSiralari as Record<string, string[]>)[slug])
  return Object.entries(makyajFiltreleri[filtre] as Record<string, string[]>)
    .filter(([, kodlar]) => kodlar.some(kod => sayfadakiler.has(kod)))
    .map(([ad]) => ({ ad, kategori: filtre + ': ' + ad, renk: filtre === 'Renk' ? renkKodlari[ad] : undefined }))
}

/** Kısa tanıtım yazıları. Uzun yazılar `uzun-tanitimlar.json` dosyasındadır. */
export const makyajTanitimMetinleri: Readonly<Record<string, string>> = {
  makyaj: '',
  'ten-makyaji': 'Makyaj yaparken siz bir ressamsınız ve teniniz de sizin tuvaliniz. Tuval lekeli ya da hasarlı olduğunda yaptığınız resmin asla mükemmel olmayacağını bilirsiniz. Aynı sebepten teninizin de makyaj sırasında mükemmel olması gerekir. Yves Rocher gerek bakım ürünleriyle gerekse besleyici özelliği olan makyaj malzemeleriyle bu mükemmelliği sizlere zaten sunmaktadır. Ancak ten, yapısı itibariyle gün içinde gerilip genleşebilir ve renk değişimleri ile karşılaşabilir. Bunun için kusursuz ten makyajı ile makyajınıza hazırlık yapmalısınız! Ten makyajınız için fondöten, kapatıcı (concealer), pudra ve allık seçiminizin tam olarak cildinizin yapısına ve rengine uygun olması gerekir. Yves Rocher\'nin makyaj uzmanları ve dermatologlar ile birlikte geliştirilen fondöten çeşitleri cildinizin ihtiyaç duyduğu vitamin ve mineralleri verirken ten renginizi eşitler; kapatıcı (concealer) çeşitleri cildinizdeki kusurları pürüzsüzce kapatır, pudra çeşitleri teninize pürüzsüz bir görünüm verir ve cildinizi nemlendirir; allık çeşitleri ise yüz hatlarınızı belirginleştirirken cildinizin parlamasını önler. Size ise sadece bu seçenekler arasından cilt tipinize ve rengine uygun ürünü seçmek kalır.',
  kapatici: 'Bakımlı bir kadın güne daima hazır görünmeyi Yves Rocher’nin kapatıcı (concealer) serisiyle rahatlıkla başarabilir. Kapatıcı göz altı morluklarının yanı sıra cilt lekeleri, çizgilerin ve köşelerin etrafındaki kızarıklıklar (burun kanatlarının yanlarındaki kırmızı bölgeler gibi) ve diğer ufak tefek cilt kusurlarını kapatmak için de kullanılabilir. Üstelik Yves Rocher’nin, cilt üzerinde kayan ve kolayca yayılan kapatıcı (concealer) çeşitleri, yüzde herhangi bir tabaka oluşturmaz, aksine cilde ipeksi ve doğal bir görünüm katar. Bunu yaparken bir yandan da cildinizin ihtiyacı olan vitamin ve mineralleri sağlayan Yves Rocher göz altı kapatıcısı cildinizi nemlendirir ve renk değişimleriyle yorgunluk izlerini giderir. Hem anında dinç ve kusursuz bir cilt görünümü sağlar hem de bu görüntüyü makyajsız da koruyabilmeniz için ihtiyacınız olan bakımı yapar. Üstelik her tür cilde uygun içerik ve renk seçeneği ile birlikte…',
  'pudra-ve-kontur': 'Makyaja başlamadan önce, üstün nitelikli bir pudra ile cildinizde mükemmel porselen görüntüsünü yakalamalısınız. Merak etmeyin, Yves Rocher sizin için en iyi pudra seçeneklerini hazırladı. Pudra, kusurları kapatan fondötenin üzerine uygulanır ve cildi matlaştırır. Aynı zamanda dudaklara ve göz kapaklarına sürüldüğünde makyajın kalıcılığını da artırmaya yarar. Seçtiğiniz tona göre pudra sayesinde cildinize bronzluk, ışıltı ve/veya aydınlık katabilirsiniz. Cildinizin herhangi bir renk değişimine uğramamasını, yalnızca matlığa ve pürüzsüz bir görünüme sahip olmasını istiyorsanız transparan pudra kullanabilirsiniz. Yves Rocher’nin bakımına düşkün kadınlar için özel olarak hazırladığı en iyi pudra çeşitleri yalnızca cildinize pürüzsüz görünüm kazandırması açısından değil, besleyici özler içermesi ve hoş kokuları ile de tercih sebebidir. Paraben içermeyen pudralar ve aksesuarlar için sayfadaki ürünlere göz gezdirmeyi unutmayın!',
  allik: '',
  aydinlatici: '',
  'makyaj-temizleyici': 'Cilt temizliğinin amacı, cildinizi makyaj kalıntılarından, terden, ölü deriden ve çevresel etkenlerin yol açtığı kirlerden doğru ürünleri kullanarak arındırmak; cildinizin sağlığını ve canlılığını uzun yıllar korumasını sağlamaktır. Cilt temizliğinin etkili olabilmesi için, cilt tipine ve özelliklerine uygun cilt ve makyaj temizleyici ürünlerin seçilmesi büyük önem taşır. Yves Rocher’nin her cilt tipine uygun şekilde ve bitkisel içeriklerle formüle edilmiş cilt ve makyaj temizleme ürünleri cildinizde kusursuz bir temizlik ve arınma sağlarken, cildinize ihtiyacı olan bakımı ve tazeliği sunar. Kullanım tercihinize ve cilt tipinize uygun seçeceğiniz yüz yıkama jelleri, tonikler, yüz temizleme sütleri ve mendilleri ile cilt bakımınızı keyifle gerçekleştirebilirsiniz. Göz makyaj temizleyicilerini de incelemeyi unutmayın!',
  'makyaj-fircasi-ve-aksesuar': 'Profesyonel makyaj sanatçıları, makyaj aksesuarlarının kalitesinin, en az makyaj, malzemesininki kadar önemli olduğunu düşünüyorlar. Yves Rocher de uzmanların bu görüşünden yola çıkarak, makyaj uygulamanızı mükemmelleştirmek üzere makyaj aksesuarlarını sizlere sunuyor. Kullanım alanına göre sentetik ya da hayvan kılından üretilen fondöten fırçası, eyeliner fırçası, aplikatör, allık fırçası, pudra fırçası ve sünger çeşitleri ile kullandığınız makyaj malzemelerinin eşit dağılımından ve keskinliğinden emin olabilirsiniz. Örneğin, makyajın temelini oluşturan fondöten, uygulamada kullandığınız fırça ya da süngere göre yüzünüzde farklı bir doku oluşturur. Yves Rocher, makyaj uzmanları ile birlikte, likit fondöten sürdüğünüzde yüzünüzün porselen gibi pürüzsüz görünmesini sağlayacak fondöten fırçasını üretmiştir. Öte yandan allık fırçası, gölgeli bir görünüm ve yumuşak geçişler için keçi kılından üretilmiştir. Siz de kullandığınız makyaj malzemesine en uygun Yves Rocher aksesuarını bulmak için ürünlerimize göz gezdirmeyi unutmayın!',
  'makyaj-bazi': 'Profesyonel ve başarılı bir makyajın daha kalıcı ve daha kusursuz görünümünü destekleyecek bazı ürünler vardır. Bunların içinde öne çıkanlardan biri de Makyaj Bazı ya da Primer olarak adlandırılan üründür. Makyaj bazı sayesinde ciltte bulunan siyah nokta, akne ve leke gibi kusurların fondöten ile kapatılmasında katkıda bulunmak için cildi pürüzsüzleştiren, ten makyajını sabitlemek amacıyla ve başarılı bir makyaj öncesinde kullanılması gereken harika bir üründür. Ayrıca makyaj bazı üzerine uygulanan ürünlerin cilde daha dengeli dağılmasını sağlayarak homojen bir görünüm elde edilmesini sağlar',
  'dudak-makyaji': 'Dinleyin! Dudaklarınız size ne fısıldıyor? Dolgun, göz alıcı, parıltılı, capcanlı yoğun renklerde ve en önemlisi bakımlı görünmek istiyorlar! Dudaklarınıza kulak verin. Artık hepimiz dudak bakımının en az cilt bakımı kadar önemli olduğunun farkındayız. Cildimiz nasıl gün içerisinde hava kirliliği ve güneşin zararlı etkilerine maruz kalıyorsa, dudaklarımız da aynı etkiler altında. Dudaklarımıza yapacağımız bakım ve göstereceğimiz özen, dudak makyajımızın daha göz alıcı, çekici ve daha parlak olmasına katkı sağlayacak. İzin verin dudaklarınız arzu ettiğiniz renk tonlarında, en kalıcı parlaklık ve yoğunlukla, ışıl ışıl parlasın. İhtiyaçlarınıza uygun en geniş yelpazede dudak balsamları, dudak parlatıcıları, dudak kalemleri ve rujları keşfedin!',
  ruj: '',
  'dudak-parlatici': 'Tam olarak biz kadınların istediği gibi daha kısa sürede ve daha etkili dudaklara sahip olmak için pratik ama olmazsa olmaz olan dudak parlatıcıları, kadınların en temel kurtarıcısıdır. Dudaklara yoğun parlaklıkla ışıltı kazandıran ve dudakların baştan çıkartıcı etkisini eğlenceli ve çekici bir şekilde ortaya seren, kullanımı pratik ama etkisi mucizevi olan parlatıcılar, ufak bir dokunuşla doğal güzelliğe ve etkileyici dudaklara sahip olmak isteyen kadınların vazgeçilmez makyaj malzemesi. Yves Rocher, doğanın renkleri koleksiyonundan birbirinden eğlenceli ve etkileyici parlatıcılarıyla kadınların imdadına koşuyor. Bitkisel formülündeki Kiraz Yağı ile besleyici özelliğe sahiptir. Yapışkan olmayan dokusu ile tek bir hamlede dudakları renklendirir ve parlatır. Silikon ve paraben içermez',
  'dudak-kalemi': 'Sınırlarınızı çizmeye ne dersiniz? Yves Rocher dudak kalemleri ile kalıcı dudak makyajının temeli sağlamlaştırılıyor. Evet hatlar önemlidir ve dudak hatlarını belirginleştiren renk seçenekleri ile güzelliğinize güzellik katacak dudak kalemleri Yves Rocher\'den. Kalıcı bir dudak makyajının temeli ve kusursuz dudaklar için farklı seçenekleriyle Yves Rocher biz kadınların farkını ortaya çıkartıyor. Baştan çıkarıcı ve dolgun dudakların vazgeçilmezi dudak kalemleri ile tarzınız, sizi yansıtmaya devam ediyor. Makyajınıza en uygun dudak kalemini seçmek için ürünlerimizi inceleyin ve dudakların baştan çıkarıcı farkını çıkarmaya şimdi başlayın!',
  'dudak-nemlendirici': '',
  'dudak-makyaji-aksesuarlari': 'Bu kategoride şu anda ürün bulunmuyor. Diğer dudak makyajı ürünlerine yukarıdaki bağlantılardan ulaşabilirsiniz.',
  'goz-makyaji': 'Göz makyajı, makyajın en önemli ve zor kısmıdır. Ruhun aynası olarak bilinen gözler için elbette biraz emek harcamak gerekir ancak renklerin ve çizgilerin uyumu kadar kullanılan malzemelerin nitelikleri de son derece önemlidir. Özene bezene yaptığınız göz makyajınızın birkaç saat sonra dağılmış, karışmış ve akmış hale gelmesini istemezsiniz. Öyle değil mi? Yves Rocher’nin tüm eyeliner, göz kalemi, maskara ve far çeşitlerinin oftalmolojik testler sonucu göz sağlığınıza zarar vermediği kanıtlanmıştır. Hatta içerdiği doğal mineral ve vitaminler sayesinde göz çevrenizi besleyen ipeksi far çeşitleri, kirpiklerin makyajsız olduğunda dahi dolgun görünmesini sağlayan maskara çeşitleri ve bambu özleriyle satensi bir görünüm veren eyeliner çeşitleri ile hem makyajınızı hem günlük bakımınızı yapmış olursunuz. Smokey makyajda, doğal makyajda ve günlük makyajda kullanabileceğiniz göz makyaj ürünlerimizi keşfedin!',
  maskara: '',
  'goz-kalemi': '',
  eyeliner: '',
  'goz-fari': 'Göz makyajının en eğlenceli ve cazip kısmı, tüm kadınları bir ressama dönüştürebilen göz farlarıdır. Gölgelendirme, tonlama, renk geçişleri, kadife dokunuşlu bir görünüm, buğulu bakışlar. Hangisini yaşamak ve yansıtmak istiyorsunuz? Hepsi elinizin altında. Bir elinizde çoklu renk seçeneklerini barındıran far paleti veya özelleştirilmiş renklere odaklanmış tek renkli farlar; diğer elinizde bir kez daha sektördeki liderliğini kanıtlayan Yves Rocher “ilk çift taraflı fırçası” veya açılı ince kesimli fırçalar. Hepsi ihtiyaçlarınıza uyarlanabilecek şekilde geliştirildi. Yves Rocher’de özel fırçalar, göz farlarıyla bütünleşebilecek uyum içinde, yoğun ya da hafif, buğulu ya da gölgeli her uygulamaya göre şekillendirilmiş ürün yelpazesi ile beğeninize sunuluyor. Sedefli renk tonları ile ipeksi dokunuşa sahip göz farları, far paleti ve fırçalarımızda; aradığınız pırıltılı görünüşe, pratik uygulamanın rahatlığına, dolgunluk ve kapatıcı özelliklerine ve aradığınız kalıcı göz makyajına sahip olacaksınız. İhtiyaçlarınıza uygun makyaj aksesuarları, göz farları, far paleti ve fırça modellerimizi incelemek için kategorilerimize bakabilirsiniz.',
  'goz-makyaj-paleti': 'Makyaj malzemeleri ile sık sık haşır neşir olan kadınların en büyük sorunlarından biri makyaj malzemelerinin sürekli kaybolmasıdır. İkinci sorun ise renklerin ve seçeneklerin daima yetersiz olması… Bu sorunları tamamen ortadan kaldırmak için Yves Rocher’nin çok renkli makyaj paletine göz gezdirin! Onlarca farklı renkten oluşan far paleti, dudaklarınızı anında ön plana çıkaracak gloss paleti ve allıklarla birlikte sunulan makyaj paleti, dilediğinizde sadece ihtiyacınız olan kısmını ayırıp yanınızda taşıyabileceğiniz modüler bir bütün halinde sizlere sunuluyor. Artık kolay ve hızlı bir şekilde rengarenk makyaj paleti ile tüm Yves Rocher güzelliğine tek kutunun içinde sahip olabilirsiniz! Üstelik gloss, allık ve far paleti üzerinde bulunan bütün ürünlerin Yves Rocher güvencesi ile, doğal malzemeler kullanılarak üretildiğini de bilerek…',
  'kas-kalemi-ve-maskarasi': 'Kaşlarınız, gözlerinizin güzelliğini ve ifadenizi tamamlar. Belirgin gözler kadar, belirgin kaşlar da etkileyici göz makyajının püf noktalarından biri. Kaş kalemlerimiz, farklı saç renkleriyle uyumlu doğal tonları, yumuşak dokularıyla kolayca kaşlarınızı doldurmanızı sağlar. Özel fırçası kaşlarınızı tararken, rengin eşit miktarda yayılmasına yardımcı olur. Kaş maskarası ise; hafif dokusuyla kaşlarınızın kolayca doldurulmasını sağlarken,kaşlarınıza doğal bir görünüm kazandırır,daha kalıcı bir görünüm sağlar.',
  'goz-makyaji-temizleyicileri': '',
  'goz-makyaji-firca-ve-aksesuar': 'Profesyonel makyaj sanatçıları, makyaj aksesuarlarının kalitesinin, en az makyaj, malzemesininki kadar önemli olduğunu düşünüyorlar. Yves Rocher de uzmanların bu görüşünden yola çıkarak, makyaj uygulamanızı mükemmelleştirmek üzere makyaj aksesuarlarını sizlere sunuyor. Kullanım alanına göre sentetik ya da hayvan kılından üretilen fondöten fırçası, eyeliner fırçası, aplikatör, allık fırçası, pudra fırçası ve makyaj süngeri çeşitleri ile kullandığınız makyaj malzemelerinin eşit dağılımından ve keskinliğinden emin olabilirsiniz. Örneğin, makyajın temelini oluşturan fondöten, uygulamada kullandığınız fırça ya da süngere göre yüzünüzde farklı bir doku oluşturur. Yves Rocher, makyaj uzmanları ile birlikte, likit fondöten sürdüğünüzde yüzünüzün porselen gibi pürüzsüz görünmesini sağlayacak fondöten fırçasını üretmiştir. Öte yandan allık fırçası ve far fırçası gölgeli bir görünüm ve yumuşak geçişler için keçi kılından üretilmiştir. Siz de kullandığınız makyaj malzemesine en uygun Yves Rocher makyaj fırçalarını ve aksesuarları bulmak için ürünlerimize göz gezdirmeyi unutmayın!',
  'tirnak-makyaji': 'Çekici kadının vazgeçilmez detayı: Tırnaklar! Güzel ve bakımlı tırnaklara sahip olmak kolay değil! Hem besleyici, hem güçlendirici, hem kırılmaya karşı hem de uzun süre güzelliğini ilk günkü gibi koruyacak ürünlerle ancak bunu başarabilirsiniz. Yves Rocher\'nin bitkisel kozmetik laboratuvarlarında sizler için doğal olarak üretilen birbirinden farklı seçenekleriyle tırnak bakım ürünleri, güzelliğinize güzellik katmaya devam ediyor. Çekici renk seçenekleriyle ojeler, Fransız manikür ojeleri, tırnak bakım ürünleri ile tırnak güzelliğiniz Yves Rocher\'ye emanet. Size en uygun tırnak bakım ürünlerini seçmek için ürünlerimizi inceleyin ve bu önemli detayı Yves Rocher farkıyla yaşayın!',
  oje: '',
  'oje-bazi-ve-tirnak-parlaticisi': 'Günlük yaşamda çeşitli nedenlerle yıpranan el ve tırnaklarımız sizce de en iyi bakımı hak etmiyor mu? Yves Rocher Bitkisel Kozmetik Laboratuvarları, doğal olarak ürettiği Tırnak Bakımı ürünlerini size ve doğaya duyduğu saygı ile birleştirerek sunuyor. Uzun süre göz kamaştırıcılığını koruyan, sağlıkla parlayan ve organik badem yağları ile besleyerek onaran tırnak bakım ürünleri tamamen bitkisel formüller içeriyor. Çekiciliğinizin en renkli parçası tırnaklarınızın ihtiyacı olan tırnak bakım ürünlerini keşfedin! El ve Ayak Tırnak Bakımı Püf Noktalarını sizin için hazırladık: Tırnak Bakımı için ideal zaman ılık bir duş sonrasıdır. Ayak tırnakları el tırnaklarımıza göre biraz daha sert olduğundan, ılık suda biraz beklettikten sonra ayak bakımı uygulamalıyız. Tırnak çevresindeki etlere düzenli bakım yapıp tırnak bakımı için yüzey koruyucu, parlatıcı, kuvvetlendirici uygulamalıyız. Oje çıkarıcılarda aseton içemeyen formüller tercih etmeliyiz. Tırnak bakımı yaparken, tek bir açıdan ve sadece yatay olarak törpü yapmayı tercih etmeliyiz. Güneş, klor ve sert temizlik deterjanları tırnaklarımızı zedeleyip hassaslaştırdığından, nemlendirici kremleri tercih edip bulaşık eldiveni kullanmayı alışkanlık haline getirilmeliyiz. Potasyum, Demir, Kalsiyum ve B vitamini açısından zengin besinlere günlük diyetimizde yer vermeli, tırnak bakımı ürünlerinde, B vitaminli ürünlere öncelik vermeli, oje bazı ve tırnak parlatıcısı seçerken de bitkisel içerikli ürünleri tercih etmelisiniz.',
  'tirnak-bakimi': 'Günlük yaşamda çeşitli nedenlerle yıpranan el ve tırnaklarımız sizce de en iyi bakımı hak etmiyor mu? Yves Rocher Bitkisel Kozmetik Laboratuvarları, doğal olarak ürettiği Tırnak Bakımı ürünlerini size ve doğaya duyduğu saygı ile birleştirerek sunuyor. Uzun süre göz kamaştırıcılığını koruyan, sağlıkla parlayan ve organik badem yağları ile besleyerek onaran tırnak bakım ürünleri tamamen bitkisel formüller içeriyor. Çekiciliğinizin en renkli parçası tırnaklarınızın ihtiyacı olan tırnak bakım ürünlerini keşfedin! El ve Ayak Tırnak Bakımı Püf Noktalarını sizin için hazırladık: Tırnak Bakımı için ideal zaman ılık bir duş sonrasıdır. Ayak tırnakları el tırnaklarımıza göre biraz daha sert olduğundan, ılık suda biraz beklettikten sonra ayak bakımı uygulamalıyız. Tırnak çevresindeki etlere düzenli bakım yapıp tırnak bakımı için yüzey koruyucu, parlatıcı, kuvvetlendirici uygulamalıyız. Oje çıkarıcılarda aseton içemeyen formüller tercih etmeliyiz. Tırnak bakımı yaparken, tek bir açıdan ve sadece yatay olarak törpü yapmayı tercih etmeliyiz. Güneş, klor ve sert temizlik deterjanları tırnaklarımızı zedeleyip hassaslaştırdığından, nemlendirici kremleri tercih edip bulaşık eldiveni kullanmayı alışkanlık haline getirilmeliyiz. Potasyum, Demir, Kalsiyum ve B vitamini açısından zengin besinlere günlük diyetimizde yer vermeli, tırnak bakımı ürünlerinde B vitaminli ürünlere öncelik vermeliyiz.',
  'oje-cikarici': 'Tırnak Bakımı için ideal zaman ılık bir duş sonrasıdır. Ayak tırnakları el tırnaklarımıza göre biraz daha sert olduğundan, ılık suda biraz beklettikten sonra ayak bakımı uygulamalıyız. Tırnak çevresindeki etlere düzenli bakım yapıp tırnak bakımı için koruyucu, parlatıcı, kuvvetlendirici uygulamalıyız. Oje çıkarıcılarda aseton içemeyen formüller tercih etmeliyiz. Tırnak bakımı yaparken, tek bir açıdan ve sadece yatay olarak törpü yapmayı tercih etmeliyiz. Asetonsuz oje çıkarıcı ile tırnaklarınıza zarar vermeden, kolayca ojenizi çıkarabilirsiniz. Süngerli oje çıkarıcı ile tek hareketle en koyu renk ojenizi dahi kolayca çıkarabilirsiniz.',
  'makyaj-setleri': 'Sevdiğiniz makyaj ürünlerini sizler için bir araya getirdik ve sizlere özel makyaj setleri oluşturduk. Bu makyaj setlerinde rujlar ve dudak kalemleri, maskaralar ve suya dayanıklı -waterproof göz kalemleri gibi bir çok makyaj setlerini inceleyebilirsiniz.',
}
