<script setup lang="ts">
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'
const baslik = 'YR Kart Avantajları'
const aciklama = 'YR Club üyelik seviyeleri ve avantajları.'
useSeoMeta({ title: baslik, description: aciklama, ogTitle: baslik, ogDescription: aciklama })

const gorseller = [
  {
    adres: 'https://medias.yvesrocher.com.tr/medias/2601013yrclub-01.jpg?context=bWFzdGVyfGltYWdlc3w0NTQ4OXxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2gxYS9oNjEvMTA0MDEzNzk1MTY0NDYvMjYwMTAxM3lyY2x1Yl8wMS5qcGd8NmYwYTNjZGY3YjFmOWY2NWRjNDJlNmYzMTVmZmU0ZTQ2MjYxYjBhZDRkZmY5ZTAwOWZiNDAxODk3MTAxZDEwOA',
    alt: 'Doğa kadar cömert, size özel bir dünya',
  },
  {
    adres: 'https://medias.yvesrocher.com.tr/medias/2601013yrclub-02.jpg?context=bWFzdGVyfGltYWdlc3wxOTA4Mzl8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oZGIvaDYxLzEwNDAxMzc5NTgxOTgyLzI2MDEwMTN5cmNsdWJfMDIuanBnfGY5MTg3OGI3MzY2M2NhMjY0ZjVmMDU3MjZiZDg5Y2IyMjhiODBmNzA3ZDk4NTIyNDQ2MDFhOWI1NmU4OTQ3MDI',
    alt: 'YR Club tanıtımı',
  },
  {
    adres: 'https://medias.yvesrocher.com.tr/medias/2601013yrclub-03.jpg?context=bWFzdGVyfGltYWdlc3wyNzk1OTR8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oZDkvaDY0LzEwNDAxMzc5NjQ3NTE4LzI2MDEwMTN5cmNsdWJfMDMuanBnfGI4ZmYxOGFlNTQ0NThkYzM2YTQzODEwNmRhZmNkYmI4Y2NhYmZiNmIzZDRhMzFkZmNmZWFmYjU2ZTNhODg3NmM',
    alt: 'Green Starter, Green Hero ve Green VIP üyelik seviyeleri',
  },
  {
    adres: 'https://medias.yvesrocher.com.tr/medias/2601013yrclub-04.jpg?context=bWFzdGVyfGltYWdlc3w4OTc4OHxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2gwMC9oNmMvMTA0MDEzNzk4NzY4OTQvMjYwMTAxM3lyY2x1Yl8wNC5qcGd8ODFhMWZiMWE4YzUxYjJmMjM3ZmI3YWU0MTBjODY5NWE5MDA5OTllNGZjODhmZjJlOTM1NTgyZTkzYTQ3MDE0ZA',
    alt: 'İlk alışverişe özel hoş geldiniz paketi',
  },
]

const sorular = [
  {
    soru: 'YR Kart nedir?',
    cevap: '<p>YR Kart 2000 yılından bu yana varolan Yves Rocher markasını ve ürünlerini tercih eden müşterilerimizi ödüllendiren avantajlı bir üyelik programıdır.</p>',
  },
  {
    soru: "YR Kart'ın avantajları nelerdir?",
    cevap: '<p>YR Kart sahibi olarak yalnızca size özel tanımlanan daha yüksek indirim oranları ve orijinal boy ürün hediyeleri gibi ayrıcalıklardan yararlanırsınız. Ayrıca yaptığınız alışverişlerden puan kazanır, bu puanlara karşılık gelen ürünleri dilediğiniz zaman mağazalarımızdan alabilirsiniz.</p>',
  },
  {
    soru: 'YR Club Nedir?',
    cevap: '<p>YR Club, Yves Rocher kart sahiplerine özel ayrıcalık programıdır. YR Club üyeleri, alışveriş yaptıkça puan kazanır ve biriktirdikleri puanları mağaza ve online alışverişlerinde indirim olarak kullanabilirler. Ayrıca üyelerin seviyelerine özel kazandıkları ayrıcalıklardan yararlanabilirler.</p>',
  },
  {
    soru: 'YR Club’a Nasıl Katılabilirim?',
    cevap: '<p>Mağaza veya online’dan açılan üyelikler için YR Club otomatik olarak etkinleştirilir.</p>',
  },
  {
    soru: 'YR Club Seviyeleri ve Koşulları Nedir?',
    cevap: '<p>Son 2 yıl içerisinde herhangi bir alışverişi bulunmayan müşteriler Green Starter seviyesine atanırlar. Her gün seviye kontrolü yapılır ve alışverişin ertesi günü ulaşılan seviyeye atanır.</p><p>Son 2 yıl içerisinde en az 1 alışverişi olan müşteriler Green Hero seviyesine atanırlar. Her gün seviye kontrolü yapılır ve son 6 ay içerisinde 7500TL ve üzeri alışveriş yapan müşteriler Green VIP seviyesine atanır. Son 2 yıl içerisinde alışveriş yapmayan müşteriler ise Green Starter seviyesine düşürülür.</p><p>Son 6 ay içerisinde 7500TL ve üzeri alışveriş yapan müşteriler Green VIP seviyesine atanırlar ve 6 ay boyunca ayrıcalıklardan faydalanabilirler.</p><p>6. ayın sonunda, son 6 aydaki alışverişlere göre seviye kontrolü yapılır ve Green VIP koşulları sağlanıyorsa aynı seviyede ayrıcalıklı alışverişi deneyimlemeye devam edilebilir. Eğer Green VIP koşulları sağlanmıyorsa seviye Green Hero olarak güncellenir.</p>',
  },
  {
    soru: 'Alışverişlerimden ne kadar puan kazanırım? Nasıl harcarım?',
    cevap: '<p>Mağaza, web sitesi, mobil uygulama üzerinden yapacağınız alışveriş tutarınızın %1’ini puan olarak geri kazanırsınız.</p><p><strong>1 ay, mağazalarımızda indirim olarak kullanabilirsiniz.</strong></p><p>İade veya değişim durumunda kullanılan puanlarınız iade/değişim tarihine göre geri yüklenir, kazanılan puanlar ise silinir.</p>',
  },
  {
    soru: 'Puanlarım ne kadar süre boyunca geçerlidir?',
    cevap: '<p>Kazanılan puanlar yüklendiği tarih itibariyle 1 yıl boyunca geçerlidir. Bir yıl içerisinde kullanmadığınız puanlar silinir.</p>',
  },
  {
    soru: 'Bana özel indirim, ayrıcalık, hediye ve fırsatlar nelerdir? Ne sıklıkta tanımlanır?',
    cevap: '<p>YR Kart açtığınız andan itibaren tarafınıza sadece size özel avantajlı kampanyalar tanımlanır. İletişim izinleriniz doğrultusunda sms veya e-mail ile kampanya hakkında bilgilendirmeler tarafınıza iletilmektedir. Kampanya kullanım koşulları ve detaylarını iletilecek olan bilgilendirmeler üzerinden veya mağazalarımızdan takip edebilirsiniz.</p>',
  },
  {
    soru: 'Doğum günü ayrıcalığım nedir? Kullanım koşulları nelerdir?',
    cevap: '<p>Doğum Günü kampanyanız belirlenen koşullar sağlandığında kartınıza tanımlanmakta ve iletişim izinleriniz doğrultusunda sms veya e-mail ile kampanya hakkında bilgilendirmeler tarafınıza iletilmektedir. Kampanya kullanım koşulları ve detaylarını iletilecek olan bilgilendirmeler üzerinden veya mağazalarımızdan takip edebilirsiniz.</p>',
  },
  {
    soru: 'Kimler YR Kart sahibi olabilir?',
    cevap: '<p>YR Kart sahibi olmak için herhangi bir koşul bulunmamaktadır, size ait bir cep telefonu numarasına sahip olmak yeterlidir.</p>',
  },
  {
    soru: 'Nasıl kart açarım?',
    cevap: '<p>Yves Rocher mağazalarından ve Yves Rocher Mobil Uygulaması üzerinden cep telefonu numarası bilginizle YR Kart açabilirsiniz. Kartınızı aktifleştirmek için numaranızı doğrulamanız yeterlidir. Ayrıca online mağazamızdan yapacağınız ilk alışverişinizde size özel kartınız otomatik olarak tanımlanır ve Yves Rocher mağazalarında geçerli avantajlardan hemen yararlanmaya başlarsınız.</p>',
  },
  {
    soru: 'Online mağazadan alışveriş yaptım. Otomatik tanımlanan YR Kartımı mağazalarda da kullanabilir miyim?',
    cevap: '<p>Evet. Mağazalarımızdaki uzmanlarımızdan bilgi ve destek alabilirsiniz.</p>',
  },
  {
    soru: 'Kartımı mağazadan açtım, online mağazanızdaki alışverişlerimde kullanabilir miyim?',
    cevap: '<p>Evet. Mağazada kart açılış esnasında kullandığınız cep telefonu veya e-posta adresini kullanarak online mağazada hesap açtığınız takdirde hesaplarınız eşleştirilecek ve puanlarınız mevcut kartınıza işlenecektir. Online hesabınız ve mağaza kartınızın eşleştirilmesiyle ilgili tüm soru ve sorunlarınız için mağazalarımızdan ya da Müşteri İlişkileri ekibimizden destek alabilirsiniz. Müşteri İlişkileri iletişim: 0850 755 19 59 (Her gün 09:00-19:00) veya musteriiletisim.merkezi@yrnet.com</p>',
  },
  {
    soru: 'Mağazadan kart açmıştım, online mağazadan da alışveriş yaptım, şimdi HESABIM sayfasında başka bir kart numarası görünüyor. Puanlarımı kaybetmeden kartlarımı nasıl birleştiririm?',
    cevap: '<p>Müşteri İlişkileri ekibimize ulaşarak kartlarınızla ilgili durumu öğrenebilir ve kartlarınızı birleştirebilirsiniz. Müşteri İlişkileri iletişim: 0850 755 19 59 (Her gün: 09:00-19:00) veya musteriiletisim.merkezi@yrnet.com</p>',
  },
  {
    soru: 'Verdiğim cep telefonu, e-posta, adres gibi bilgiler ne amaçla kullanılıyor?',
    cevap: '<p>İzin verdiğiniz bilgileri size özel tanımladığımız kampanyalardan haberdar olmanız için iletişim kurmakta kullanıyoruz. Kişisel Verilerin Korunması Kanunu ve Elektronik Ticaret ve Haberleşme Kanunu kapsamında kullanılan bu ve benzeri bilgilerin kullanım alanlarına üyelik koşulları sayfasından ulaşabilirsiniz, ayrıca tercihlerinizi mağazalarımıza uğrayarak veya Hesabım sayfasından yönetebilirsiniz. Müşteri İlişkileri iletişim: 0850 755 19 59 (Her gün: 09:00-19:00) veya musteriiletisim.merkezi@yrnet.com</p>',
  },
]
</script>

<template>
  <div>
    <main class="yr-club-sayfasi">
      <nav class="yr-club-ekmek" aria-label="Sayfa yolu">
        <NuxtLink to="/">Anasayfa</NuxtLink>
        <span aria-hidden="true">&gt;</span>
        <span aria-current="page">YR Kart Avantajları</span>
      </nav>
      <h1>YR CLUB</h1>
      <div class="yr-club-gorseller">
        <img v-for="(gorsel, index) in gorseller" :key="gorsel.alt" :src="gorsel.adres" :alt="gorsel.alt" :loading="index === 0 ? 'eager' : 'lazy'">
      </div>
      <section class="yr-club-sorular" aria-label="YR Kart ve YR Club hakkında sıkça sorulan sorular">
        <details v-for="(item, index) in sorular" :key="item.soru" class="yr-club-soru">
          <summary>
            <span>{{ item.soru }}</span>
            <span class="yr-club-soru-simge" aria-hidden="true"></span>
          </summary>
          <div class="yr-club-cevap" v-html="item.cevap"></div>
        </details>
      </section>
    </main>
    <KesifVeAvantajlar :baglantilar="[]" :kesif-goster="false" />
  </div>
</template>

<style scoped>
.yr-club-sayfasi {
  box-sizing: border-box;
  width: 100%;
  margin-inline: 0;
  padding-block: 12px 40px;
  background: #fff;
}
.yr-club-sayfasi :global(.alt-navigasyon) { border-top: 0; }
.yr-club-ekmek {
  box-sizing: border-box;
  width: min(960px, calc(100% - 32px));
  margin-inline: auto;
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
  font-size: 14px;
}
.yr-club-ekmek a { color: #014e2e; }
.yr-club-sayfasi h1 {
  box-sizing: border-box;
  width: min(1067px, 100%);
  margin: 10px auto 16px;
  padding-inline: 42.67px;
  color: #000;
  font-family: Montserrat, sans-serif;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.25;
}
.yr-club-sayfasi h1::before {
  display: block;
  width: 34px;
  height: 7px;
  margin-bottom: 8px;
  background: #014e2e;
  content: '';
}
.yr-club-gorseller {
  width: 65%;
  max-width: 1240px;
  margin-inline: auto;
}
.yr-club-gorseller img { display: block; width: 100%; height: auto; }
.yr-club-sorular {
  box-sizing: border-box;
  width: min(73%, 1400px);
  margin: 32px auto 0;
  padding: 0;
  background: #fff;
  font-family: Montserrat, sans-serif;
}
.yr-club-soru {
  border-bottom: 1px solid #d8d8d8;
}
.yr-club-soru summary {
  display: flex;
  min-height: 40px;
  padding: 8px 0;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  color: #000;
  cursor: pointer;
  list-style: none;
  font-family: Montserrat, sans-serif;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
}
.yr-club-soru summary::-webkit-details-marker { display: none; }
.yr-club-soru summary > span:first-child { min-width: 0; }
.yr-club-soru-simge {
  position: relative;
  display: block;
  width: 14px;
  height: 14px;
  flex: 0 0 14px;
}
.yr-club-soru-simge::before,
.yr-club-soru-simge::after {
  position: absolute;
  top: 6px;
  left: 1px;
  width: 12px;
  height: 2px;
  background: #000;
  content: '';
}
.yr-club-soru-simge::after { transform: rotate(90deg); }
.yr-club-soru[open] .yr-club-soru-simge::after { transform: rotate(0); }
.yr-club-cevap {
  padding: 0 24px 16px 0;
  color: #222;
  font-size: 14px;
  line-height: 1.6;
}
.yr-club-cevap :first-child { margin-top: 0; }
.yr-club-cevap :last-child { margin-bottom: 0; }
.yr-club-cevap p { margin-block: 0 12px; }
.yr-club-cevap strong { font-weight: 700; }
@media (max-width: 760px) {
  .yr-club-ekmek { width: calc(100% - 32px); }
  .yr-club-sayfasi h1 { padding-inline: 16px; }
  .yr-club-gorseller { width: calc(100% - 32px); }
  .yr-club-sorular { width: calc(100% - 32px); margin-top: 24px; }
  .yr-club-soru summary { gap: 12px; }
}
</style>
