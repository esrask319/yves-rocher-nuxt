import parfumFiltreleri from './parfum-filtreleri.json'
import parfumSiralari from './parfum-siralari.json'
import type { MenuPaneliGrubu } from '~/types/menu-paneli'
import type { FiltreSecenegi } from '~/types/katalog'
import type { KesifBaglantisi } from '~/types/urun'

export const parfumYolu = '/kategori/parfum'

const kadin = '/kategori/kadin-parfum'
const seri = '/kategori/parfum-serisine-gore'
const aile = '/kategori/koku-ailesine-gore'
const erkek = '/kategori/erkek-parfumleri'

const baglanti = (ad: string, slug: string) => ({ ad, yol: '/kategori/' + slug })

export const parfumGruplari: MenuPaneliGrubu[] = [
  {
    ad: 'Kadın parfüm', yol: kadin, tumu: kadin, baglantilar: [
      baglanti('Eau de Parfum - EDP', 'edp-parfumler'),
      baglanti('Eau de Toilette - EDT', 'edt-parfumler'),
      baglanti('Kadın Parfüm Setleri', 'kadin-parfum-setleri'),
      baglanti('Parfümlü Duş Jeli ve Vücut Sütü', 'parfumlu-dus-jeli-ve-vucut-sutu'),
      baglanti('Parfümlü Saç ve Vücut Spreyleri', 'parfumlu-sac-ve-vucut-spreyleri'),
    ],
  },
  {
    ad: 'Parfüm serisine göre', yol: seri, tumu: seri, baglantilar: [
      baglanti('Comme une Evidence', 'comme-une-evidence'),
      baglanti('Granit Bleu', 'granit-bleu'),
      baglanti('Monoi', 'monoi-parfumleri'),
      baglanti('La Collection', 'eaux-fraiches'),
      baglanti('Pleines Natures', 'pleines-natures'),
      baglanti('Bois de Sauge', 'bois-de-sauge'),
      baglanti('Hoggar', 'hoggar'),
    ],
  },
  {
    ad: 'Koku ailesine göre', yol: aile, tumu: aile, baglantilar: [
      baglanti('Ferahlık Veren Kokular', 'ferahlik-veren-kokular'),
      baglanti('Çiçeksi Kokular', 'ciceksi-kokular'),
      baglanti('Meyveli Kokular', 'meyveli-kokular'),
      baglanti('Duyusal Kokular', 'duyusal-kokular'),
      baglanti('Odunsu Kokular', 'odunsu-kokular'),
    ],
  },
  {
    ad: 'Erkek parfüm', yol: erkek, tumu: erkek, baglantilar: [
      baglanti('Eau de Toilette - EDT', 'erkek-edt-parfumler'),
      baglanti('Erkek Parfüm Seti', 'erkek-parfum-seti'),
      baglanti('Parfümlü Duş Jeli', 'erkek-parfumlu-dus-jeli'),
    ],
  },
]

/** Menüde yer almayan ama Keşfedin alanından açılan sayfaların bağlı olduğu grup. */
export const menuDisiParfumSayfalari: Readonly<Record<string, string>> = {
  'parfum-setleri': parfumYolu,
  'la-collection-pleines-nature': seri,
  aromakoloji: seri,
  'erkek-edp-parfumler': erkek,
}

/** Referans sitede kendi metni ve filtreleri olmayan seri sayfaları. */
const seriVitrinleri = ['eaux-fraiches', 'pleines-natures', 'bois-de-sauge', 'hoggar']

const kesifListeleri: KesifBaglantisi[][] = [
  [
    { ad: 'PARFÜM', yol: parfumYolu },
    { ad: 'KOKU AİLESİNE GÖRE', yol: aile },
    { ad: 'PARFÜM SERİSİNE GÖRE', yol: seri },
    { ad: 'ERKEK PARFÜM', yol: erkek },
    { ad: 'Kadın Parfüm', yol: kadin },
    baglanti('Parfüm Setleri', 'parfum-setleri'),
  ],
  [
    { ad: 'Kadın Parfüm', yol: kadin },
    baglanti('Parfümlü Duş Jeli ve Vücut Sütü', 'parfumlu-dus-jeli-ve-vucut-sutu'),
    baglanti('Parfümlü Saç ve Vücut Spreyleri', 'parfumlu-sac-ve-vucut-spreyleri'),
    baglanti('Kadın Parfüm Setleri', 'kadin-parfum-setleri'),
    baglanti('Eau de Parfum - EDP', 'edp-parfumler'),
    baglanti('Eau de Toilette - EDT', 'edt-parfumler'),
  ],
  [
    { ad: 'PARFÜM SERİSİNE GÖRE', yol: seri },
    baglanti('La Collection / Pleines Nature', 'la-collection-pleines-nature'),
    baglanti('Comme une Evidence', 'comme-une-evidence'),
    baglanti('Aromakoloji', 'aromakoloji'),
    baglanti('Granit Bleu', 'granit-bleu'),
    baglanti('Monoi', 'monoi-parfumleri'),
  ],
  [
    { ad: 'KOKU AİLESİNE GÖRE', yol: aile },
    baglanti('Çiçeksi Kokular', 'ciceksi-kokular'),
    baglanti('Duyusal Kokular', 'duyusal-kokular'),
    baglanti('Odunsu Kokular', 'odunsu-kokular'),
    baglanti('Meyveli Kokular', 'meyveli-kokular'),
    baglanti('Ferahlık Veren Kokular', 'ferahlik-veren-kokular'),
  ],
  [
    { ad: 'ERKEK PARFÜM', yol: erkek },
    baglanti('Eau de Toilette - EDT', 'erkek-edt-parfumler'),
    baglanti('Parfümlü Duş Jeli', 'erkek-parfumlu-dus-jeli'),
    baglanti('Erkek Parfüm Seti', 'erkek-parfum-seti'),
    baglanti('Eau de Parfum - EDP', 'erkek-edp-parfumler'),
  ],
]

/** Sayfanın altındaki "Daha Fazlasını Keşfedin!" bağlantıları. */
export function parfumKesifBaglantilari(slug: string, seriBaglantilari: KesifBaglantisi[]): KesifBaglantisi[] {
  if (seriVitrinleri.includes(slug)) return seriBaglantilari
  const yol = '/kategori/' + slug
  const liste = kesifListeleri.find(baglantilar => baglantilar.some(aday => aday.yol === yol)) ?? []
  return liste.filter(aday => aday.yol !== yol)
}

type ParfumFiltresi = keyof typeof parfumFiltreleri

const gizliFiltreler: Readonly<Record<string, ParfumFiltresi[]>> = {
  'parfumlu-sac-ve-vucut-spreyleri': ['Seri'],
  'comme-une-evidence': ['Seri'],
  'meyveli-kokular': ['Seri'],
  'granit-bleu': ['Seri'],
  'monoi-parfumleri': ['Ürün Tipi', 'Seri'],
}

/** Fiyat dışındaki filtre düğmeleri, referans sitedeki sırayla. */
export function parfumFiltreSirasi(slug: string): string[] {
  if (seriVitrinleri.includes(slug)) return []
  const filtreler: ParfumFiltresi[] = ['Ürün Tipi', 'Nota', 'Seri', 'Cinsiyet']
  return filtreler.filter(filtre => !gizliFiltreler[slug]?.includes(filtre))
}

/** Yalnızca sayfadaki ürünlerden en az birini gösteren seçenekleri verir. */
export function parfumFiltreSecenekleri(filtre: ParfumFiltresi, slug: string): FiltreSecenegi[] {
  const sayfadakiler = new Set((parfumSiralari as Record<string, string[]>)[slug])
  return Object.entries(parfumFiltreleri[filtre] as Record<string, string[]>)
    .filter(([, kodlar]) => kodlar.some(kod => sayfadakiler.has(kod)))
    .map(([ad]) => ({ ad, kategori: filtre + ': ' + ad }))
}

/** Seri vitrinlerinde referans sitedeki gibi tanıtım alanı bulunmaz. */
export function parfumTanitimi(slug: string, baslik: string) {
  return seriVitrinleri.includes(slug) ? undefined : { baslik, metin: tanitimMetinleri[slug] }
}

/** Kısa tanıtım yazıları. Uzun yazılar `uzun-tanitimlar.json` dosyasındadır. */
const tanitimMetinleri: Readonly<Record<string, string>> = {
  'kadin-parfum-setleri': 'Sevdiklerinize hediye almak istiyorsanız Yves Rocher kadın parfüm setleri tam da size göre! Harika kokuları ve doğal aromalarıyla muhteşem hisler uyandıran parfümler, duş jelleri ve vücut sütlerinden oluşan setler sayesinde sevdiklerinizi mutlu edebilir ve onlara kendilerini özel hissettirebilirsiniz.',
  'parfumlu-dus-jeli-ve-vucut-sutu': 'Duş almayı ve rahatlamayı seviyorsanız en iyi duş jeli ile temizlenme fikrini de seveceksiniz. Üstelik egzotik aromaları ve özellikleri ile duş keyfinizi bir üst seviyeye taşıyacak olan Yves Rocher parfümlü duş jelleri ile… Yves Rocher’nin onlarca farklı aroma ve özelliğe sahip duş jelleri ile hem üstün nitelikli ve doğal temizliğin tadını çıkarırsınız, hem de enfes kokular ve özlerle huzur ve enerji dolarsınız. pH seviyesi cildinizle uyumlu duş jelleri sayesinde bakımınızı da ihmal etmemiş olursunuz. Ayrıca farklı aromalara sahip bitkisel duş jelleri ile taze ve dinç bir vücuda kavuşabilirsiniz. Size ve sevdiklerinize en iyi duş jeli serilerini hazırlamak için çalışan Yves Rocher dermatologları ve etnobotanik uzmanları sayesinde kusursuz temizliğe ve vücut bakımına sahip olmak çok kolay! Yapmanız gereken tek şey, içinde kaybolmak istediğiniz aromayı seçmek… Geri kalan her şeyi Yves Rocher duş jelleri sizler için zaten yapacaktır. Erkeklere özel parfümlü duş jellerine de göz atabilirsiniz.',
  'parfumlu-sac-ve-vucut-spreyleri': 'Vücudunuzun ve saçlarınızın gün boyu harika kokmasını sağlayacak vücut spreyleri Yves Rocher’de! Günlük kullanıma uygun olan vücut spreyleri (body mist) her yerde ve her zaman kullanım kolaylıği sağlar. Gençlere hitap eden, enerjik kokulu ve renkli tasarımlı vücut spreyleri ile kendinizi çok daha iyi hissedeceksiniz. Vanilya, hindistan cevizi ve mango kişnişin uyumlu kokuları sizi enerji dolu hissettirecek. Favori duş jelinizin kokusuyla uyumlu ve duş jelinizin daha fazla kalıcı olmasını sağlayan vücut spreyleri (body mist) ile iz bırakın.',
  'parfum-serisine-gore': 'Uçsuz bucaksız botanik dünyasında baş döndürücü, çarpıcı ve en kalıcı kokuya sahip parfüm serilerini ancak bitkisel kozmetik dünyasının yıldızları keşfedip sizlere sunabilir. Yves Rocher 50 yılı aşkın tecrübesiyle, konusunda uzman kadrosu ile bitkilerden meyvelere; siz istemedikçe sizi terk etmeyecek kadar kalıcı ve sadık, en büyüleyici, çarpıcı parfüm serilerini; farklı zevk ve tarzdaki siz değerli kullanıcılarına hitap edecek şekilde beğeninize sunmaya devam ediyor. Kadın parfümleri serilerinde; muhteşem Paçuliden baharı müjdeleyen Müge Çiçeğine, aşk notası çalan Şam Gülünden eşsiz Yasemin özüne kadar farklı seçenekleriyle tercihlerinize sunuyor. Erkek parfüm serilerinde maskülen, dengeli, etkileyici, ferahlatıcı ve baştan çıkarıcı seçenekleriyle her tarza ayak uydurabilecek, size cezbedici bir güç katacak şekilde tasarlanıp üretilen çeşitlerimiz beğeniyle tüketilmeye devam ediyor. En çok tercih edilen kadın ve erkek parfüm serilerine; kalite ve parfüm fiyatları konusunda sektördeki üstünlüğünü koruyarak devam etmenin ve değerli tercihlerinizin karşılığını sizlere sunmanın memnuniyetini duyuyoruz. Parfüm, duş jeli ve vücut sütleriyle de bütünleştirdiğimiz zengin ürün yelpazesine sol tarafta kategoriler bölümünden ulaşabilirsiniz.',
  'comme-une-evidence': 'Çiçeklerin büyülü dünyasından sizlere özel bir seri… Etkileyici Isparta Gülü, ve çekici paçuli ile zarif, Hint yasemini ile sofistik,portakal çiçeği ile daha taze hissedin. Zarefet ve uyumun birleşimiyle her anınıza özel bir Comme une Evidence kadın parfümü ile gittiğiniz her yerde kokunuzu bırakın. Erkeklere özel seriyi ise; “Narenciye notaları, baharatlı çiçek notaları ve klasik odunsu notaların arasında mükemmel bir denge…”olarak tanımlamış Comme Une Evidence Homme parfümün yaratıcısı Antoine Maisondieu. Farklı kokuların birleşimini tercih eden dengeli erkeklerin seçimi…',
  'granit-bleu': 'Doğanın en saf ve güçlü elementlerini bir araya getiren Mineral Mavi, deniz esintisinin ferahlığını ve odunsu vetiverin sıcak dokunuşunu teninizde hissettiriyor. Bergamotun tazeleyici enerjisiyle açılan bu eşsiz parfüm, deniz yosununun mineral dokusuyla birleşerek derin ve maskülen bir karakter kazanıyor. Suyun yüzeyinden okyanusun diplerine uzanan bir yolculuğa çıkın. Bretanya algi ve iyotlu notalar, cildinizde ferah bir deniz esintisi bırakırken, odunsu vetiver sıcak ve bağımlılık yaratan bir his yaratıyor. İlk anda canlandırıcı mineral notalar hissedilirken, derinlerde yoğun odunsu dokunuşlar sizi sarıyor. Kendinizi keşfedin, benliğinizi ortaya çıkarın! Mineral Mavi ile doğanın gücünü ve okyanusun derinliklerini teninizde hissedin. Ana Notalar: Bergamot – Bretanya Algi – Vetiver',
  'monoi-parfumleri': 'Hindistan cevizi ve Tiare çiçeğinin inanılmaz birleşimiyle yazı cildinizde taşıyın. Egzotik kokusuyla sizi her an deniz kenarında güneşin keyfini çıkardığınız anlara taşıyan Monoi serisi, gün boyu size yaz canlılığını verir.',
  'la-collection-pleines-nature': 'La Collection ve Pleines Nature, doğadan ilham alan kokuları bir araya getirir. Bu kategoride şu anda ürün bulunmuyor. Serinin ürünlerine menüdeki Pleines Natures başlığından ulaşabilirsiniz.',
  'koku-ailesine-gore': 'Parfümler farklı kokularıyla farklı hislere hitap ederler. Mevsime, cilt tipinize, kişiliğinize, ortama veya ruh halinize göre farklı kokular tercih edebilirsiniz. Parfüm güzelliğinizi tamamlar, kokunuz imzanızdır. Çiçek kokulu parfümler, bir buket çiçek gibi, romantik ve ilkbahar gibi ferah kokmanızı sağlar. Özellikle bahar ve yaz ayları için çok uygundurlar. Her tene ve zevke uygun bir çiçek kokulu parfüm bulmak mümkündür. Tazelik hissi veren çiçek kokulu parfümler, Yves Rocher parfüm koleksiyonunun vazgeçilmezidir. Ferah, hafif, çiçek kokulu, meyveli ve duyusal parfümlerin yaratıcısı olan Yves Rocher sizler için doğadaki en nadide bitkilerden elde edilmiş bir parfüm serisi sunuyor. Baharın yumuşak romantizmini teninizde taşımak için size düşen yalnızca hangi çiçek gibi kokmak istediğinize karar vermeniz. Müge, Gül, Leylak veya Kiraz Çiçeği; hepsi birbirinden özel ve birisi mutlaka sizin için...',
  'ferahlik-veren-kokular': 'Ferahlık veren kokular ve parfümler farklı kokularıyla farklı hislere hitap ederler. Mevsime, cilt tipinize, kişiliğinize, ortama veya ruh halinize göre farklı kokular tercih edebilirsiniz. Parfüm güzelliğinizi tamamlar, kokunuz imzanızdır. Çiçek kokulu ve size ferahlık veren parfümler, bir buket çiçek gibi, romantik ve ilkbahar gibi ferah kokmanızı sağlar. Özellikle bahar ve yaz ayları için çok uygundurlar. Her tene ve zevke uygun bir çiçek kokulu parfüm bulmak mümkündür. Tazelik hissi veren çiçek kokulu parfümler, Yves Rocher parfüm koleksiyonunun vazgeçilmezidir. Ferah, hafif, çiçek kokulu parfümlerin yaratıcısı olan Yves Rocher sizler için doğadaki en nadide çiçeklerden elde edilmiş bir parfüm serisi sunuyor. Baharın yumuşak romantizmini teninizde taşımak için size düşen yalnızca hangi çiçek gibi kokmak istediğinize karar vermeniz. Müge, Yeşil Çay veya Kiraz Çiçeği; hepsi birbirinden özel ve birisi mutlaka sizin için.',
  'meyveli-kokular': 'Meyveli koku ailesinden ferah, dinamik, canlı kokular… Vücudunuzun ve saçlarınızın gün boyu harika kokmasını sağlayacak vücut spreyleri Yves Rocher’de! Günlük kullanıma uygun olan vücut spreyleri (body mistler )her yerde ve her zaman kullanım kolaylıği sağlar. Gençlere hitap eden, enerjik kokulu ve renkli tasarımlı vücut spreyleri ile kendinizi çok daha iyi hissedeceksiniz. Vanilya, hindistan cevizi ve mango kişnişin uyumlu kokuları sizi enerji dolu hissettirecek. Favori duş jelinizin kokusuyla uyumlu ve duş jelinizin daha fazla kalıcı olmasını sağlayan vücut spreyleri ile iz bırakın.',
  'duyusal-kokular': 'Duyusal koku ailesinden zarif, tutkulu, romantik kokularla bezenen kadın parfümleri… İris Çiçeği, İtalya\'dan Mandarin, Endonezya\'dan Paçuli ve Haiti\'den Vetiver, Duyusal ve derin vanilya, Papua Yeni Gine\'den Tahiti Vanilyası, Fildişi Sahili\'nden Kakao, Brezilya’dan Kahve, Mauritius\'tan Pembe Karabiber gibi doğanın eşsiz kokuları bi araya getiriyor. La Collection serisinden Cuir de Nuit ve Sable Fauve ve Elixir ile duyusal kokular...',
  'odunsu-kokular': 'Odunsu koku ailesinden zarif, tutkulu, romantik kokularla bezenen kadın parfümleri… İris Çiçeği, İtalya\'dan Mandarin, Endonezya\'dan Paçuli ve Haiti\'den Vetiver, Duyusal ve derin vanilya, Papua Yeni Gine\'den Tahiti Vanilyası, Fildişi Sahili\'nden Kakao, Brezilya’dan Kahve, Mauritius\'tan Pembe Karabiber gibi doğanın eşsiz kokuları bi araya getiriyor. La Collection serisinden Cuir de Nuit ve Sable Fauve ve Elixir ile odunsu kokular...',
  'erkek-edt-parfumler': 'Yves Rocher\'den her zevk ve isteğe göre edt ve edp leri bulabilirsiniz. Eau de toilette parfum seçenekleri ile hem kadın hem de erkeklere özel serilerimizi keşfedebilirsiniz. Eau de toilette doğru kullanmak, temiz cilde uygulamak etkili ve güzel sonuç almak açısından önemlidir. Özellikle boyun, ense, kulak arkası, saçlar, bilek içleri ve diz arkası kokunun kalıcılığını sağlayan bölgelerdir. Kıyafetlerimiz üzerine sıkmak istiyorsak; belirli bir mesafeden uygulamalıyız ve aynı kıyafeti tekrar giydiğimizde, farklı bir parfüm kullanırsak hoş olmayan kokuların ortaya çıkabileceğini hatırlamalıyız. O yüzden ister cildimize ister kıyafetimize olsun, parfüm kesinlikle temiz bir bölgeye uygulanmalıdır. Fransa’nın 1 numaralı bitkisel kozmetik markası Yves Rocher’nin Bitkisel Kozmetik Laboratuvarlarında, seçkin uzmanlar tarafından üretilen en iyi bayan ve erkek edt ve edp beğeninize sunulmuştur.',
  'erkek-parfum-seti': 'Bir insanı diğerine bağlayan en önemli etken kokudur. Kokumuz bizi ve kimliğimizi yansıtır. Koşuşturmaca içerisinde geçirdiğimiz bir günün sonunda bile, temiz kokmak, ferahlık duygusu içerisinde olmak özgüvenimiz ve saygınlığımız açısından önemlidir. Bilimsel araştırmalar; her türlü görüşmemizde kokumuzun, karşı tarafın tanışma, karar verme, güven duygularını harekete geçirdiğini ve süreci olumlu ya da olumsuz olarak etkilediğini ortaya koymaktadır. Yves Rocher 1959’dan bugüne dünya kozmetik sektörüne, bitkisel ürünleri ve erkek parfüm önerileri ile damgasını vurmuş olan bir markadır. Kendi Bitkisel Kozmetik Laboratuarları’nda, seçkin uzmanlar tarafından, doğaya saygılı, bitkisel olarak üretilen erkek parfümleri beğeninize sunulmuştur. Gün boyu temiz, ferah hissetmek, her türlü iletişimde olumlu duygular uyandırarak bir adım öne geçmek için, erkek parfümlerimiz içerisinden teninize en uygun olanını hemen seçebilirsiniz',
  'erkek-parfumlu-dus-jeli': 'Parfümlü duş jeli ile canlı ve rahatlatıcı kokusunun tadını duş altında çıkarın. Kremsi ve köpüklü yapıdaki duş jeli, hoş kokusu eşliğinde cildinizi yumuşakça temizler. Rahatlatıcı banyo keyfi artık parfümlü duş jelleriyle daha keyifli…',
  'erkek-edp-parfumler': 'Daha yoğun ve kalıcı kokuları sevenler bu sayfadaki seçenekleri inceleyebilir. Uygulamadan önce cildi nemlendirmek kokunun daha uzun süre hissedilmesine yardımcı olur.',
  'parfum-setleri': 'Sevdiklerinize hediye almak istiyorsanız Yves Rocher parfüm setleri tam da size göre! Harika kokuları ve doğal aromalarıyla muhteşem hisler uyandıran parfümler, duş jelleri ve vücut sütlerinden oluşan setler sayesinde sevdiklerinizi mutlu edebilir ve onlara kendilerini özel hissettirebilirsiniz.',
  parfum: '',
  'edp-parfumler': '',
  'edt-parfumler': '',
  'ciceksi-kokular': '',
}
