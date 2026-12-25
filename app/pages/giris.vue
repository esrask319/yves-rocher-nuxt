<script setup lang="ts">
import { computed, ref } from 'vue'
import Simge from '~/components/atoms/Simge.vue'
import KimlikFormu from '~/components/molecules/KimlikFormu.vue'
import { useKimlikFormu } from '~/composables/useKimlikFormu'
import type { KimlikBilgileri } from '~/types/kimlik'

definePageMeta({ layout: 'kimlik', middleware: 'guest' })
useSeoMeta({ title: 'Giriş yap', description: 'Telefon numaranla veya e-posta adresinle hesabına giriş yap.', ogTitle: 'Giriş yap', ogDescription: 'Telefon numaranla veya e-posta adresinle hesabına giriş yap.' })

const { islem, islemeGec, kimlikStore, devamSorgusu, gonderiliyor, hata, bilgi, gonder } = useKimlikFormu('telefon')
const basliklar = { kod: 'Doğrulama Kodu', ad: 'Hoş geldiniz!', giris: 'E-posta ile Giriş' }
const adim = computed(() => islem.value === 'kod' || islem.value === 'ad' || islem.value === 'giris' ? islem.value : null)
/** Hata yazısı, kullanılan formun altında çıksın diye tutulur. */
const kayittan = ref(false)

function telefonuGonder(bilgiler: KimlikBilgileri, kayitFormu: boolean) {
  kayittan.value = kayitFormu
  return gonder(bilgiler)
}
</script>

<template>
  <div>
    <section v-if="adim" class="kimlik-adimi">
      <h1>
        <button v-if="adim !== 'ad'" type="button" aria-label="Telefonla girişe dön" @click="islemeGec('telefon')"><Simge ad="ileri" /></button>
        {{ basliklar[adim] }}
      </h1>
      <p v-if="adim === 'kod'">Telefonunuza gönderilen doğrulama kodunu giriniz.</p>
      <p v-if="adim === 'ad'">Bu numarayla ilk girişiniz. Hesabınız için adınızı ve soyadınızı yazın.</p>
      <p v-if="bilgi" role="status" class="kimlik-bilgisi">{{ bilgi }}</p>
      <KimlikFormu :key="adim" :islem="adim" :devre-disi="kimlikStore.durum !== 'hazir'" :gonderiliyor="gonderiliyor" @gonder="gonder" />
      <p v-if="hata" role="alert">{{ hata }}</p>
      <nav v-if="adim === 'giris'" class="kimlik-baglantilari" aria-label="Hesap işlemleri">
        <NuxtLink :to="{ path: '/sifre-sifirla', query: devamSorgusu }">Şifremi unuttum</NuxtLink>
        <NuxtLink :to="{ path: '/kayit', query: devamSorgusu }">E-posta ile hesap oluştur</NuxtLink>
      </nav>
    </section>
    <template v-else>
      <section class="telefon-girisi">
        <h1>Giriş Yap</h1>
        <p v-if="kimlikStore.durum === 'baglanti-yok'" role="status">
          Firebase Authentication bağlantısı henüz ayarlanmamış.
        </p>
        <KimlikFormu islem="telefon" aciklama="Siparişinizle ilgili bir sorun olursa müşteri hizmetleri size bu numaradan ulaşır"
          :devre-disi="kimlikStore.durum !== 'hazir'" :gonderiliyor="gonderiliyor" @gonder="telefonuGonder($event, false)" />
        <p v-if="hata && !kayittan" role="alert">{{ hata }}</p>
      </section>
      <section class="telefon-kaydi">
        <h2>Hesap Oluştur</h2>
        <p>Mevcut üyeliğiniz varsa bilgileriniz otomatik gelir, yoksa numaranızı doğrulayarak hesabınızı kolayca oluşturabilirsiniz.</p>
        <KimlikFormu islem="telefon" dugme-metni="HESAP OLUŞTUR" sade
          :devre-disi="kimlikStore.durum !== 'hazir'" :gonderiliyor="gonderiliyor" @gonder="telefonuGonder($event, true)" />
        <p v-if="hata && kayittan" role="alert">{{ hata }}</p>
        <p class="gizlilik-notu">
          <svg viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="18.300" /><circle cx="18.500" cy="13" r="6" /><path d="M8.500 29.500c0-6 4-9 10-9 2.500 0 4.500.5 6 1.500M8.500 29.500H22M27.500 21.500l5 1.800c0 4-1.500 6.500-5 8.200-3.500-1.700-5-4.200-5-8.200ZM25.300 26l1.700 1.700 3-3.200" /></svg>
          <span>Gizlilik politikamız doğrultusunda bilgileriniz yalnızca bu ders projesindeki deneme hesabınız için kullanılır.
            <NuxtLink to="/gizlilik-politikasi">Gizlilik metnini</NuxtLink> okudum, anladım.</span>
        </p>
        <button type="button" class="eposta-secenegi" @click="islemeGec('giris')">E-posta ve şifre ile giriş yap</button>
      </section>
    </template>
  </div>
</template>

<style scoped>
.kimlik-adimi h1 { justify-content: flex-start; gap: 10px; }
.kimlik-adimi h1::before, .kimlik-adimi h1::after { display: none; }
h1 button { display: grid; padding: 4px; border: 0; background: none; color: #000; cursor: pointer; }
h1 svg { width: 18px; height: 18px; transform: rotate(180deg); }
.kimlik-bilgisi { padding: 12px 14px; background: #f1f9f2; font-weight: 600; }
.telefon-girisi .kimlik-formu { gap: 32px; margin: 32px 6px 0; }
.telefon-girisi + .telefon-kaydi { margin-top: 44px; }
.telefon-kaydi > h2 { margin-bottom: 14px; }
.kimlik-karti section.telefon-kaydi > p:not([role]) { margin: 0; color: #222; font-size: 17px; line-height: 20px; }
.telefon-kaydi .kimlik-formu { gap: 13px; margin: 20px 0 24px; }
.kimlik-karti section.telefon-kaydi > p.gizlilik-notu { display: flex; align-items: center; gap: 12px; color: #333; font-size: 11px; font-weight: 300; line-height: 13px; }
.gizlilik-notu svg { flex: none; width: 38px; height: 38px; fill: none; stroke: #222; stroke-width: 1.2; }
.gizlilik-notu a { color: inherit; }
.eposta-secenegi { display: block; margin: 26px auto 0; padding: 6px 10px; border: 0; background: none; color: #014e2e; font: inherit; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
</style>
