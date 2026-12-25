<script setup lang="ts">
import { nextTick, ref, useTemplateRef, watch } from 'vue'
import Simge from '~/components/atoms/Simge.vue'
import AsistanUrunKarti from '~/components/molecules/AsistanUrunKarti.vue'
import { ciltIhtiyaclari, ciltOnerileri, ciltRutini, ciltSorulari, ciltTipleri, mesajiAnla, type CiltIhtiyaci, type CiltTipi } from '~/data/cilt-asistani'
import { useSepetStore } from '~/stores/sepet'
import type { KatalogKarti, KatalogYaniti } from '~/types/katalog'

interface Secenek { ad: string, sec: () => void | Promise<void> }
interface Mesaj {
  id: number
  kullanicidan?: boolean
  metin: string
  secenekler?: Secenek[]
  urunler?: KatalogKarti[]
  baglanti?: { ad: string, yol: string }
}

/** Mağaza arama sayfasında yalnızca WhatsApp düğmesi görünür. */
const props = defineProps<{ yalnizWhatsapp?: boolean }>()

const sepet = useSepetStore()
const acik = ref(false)
const izinKutusu = ref(false)
const izinVerildi = ref(false)
const mesajlar = ref<Mesaj[]>([])
const yaziyor = ref(false)
const yeniMesaj = ref('')
const akis = useTemplateRef<HTMLElement>('akis')
watch(() => props.yalnizWhatsapp, gizli => { if (gizli) acik.value = false })
let ciltUrunleri: KatalogKarti[] = []
let siradaki = 0
let oturum = 0

const anaSecenekler: Secenek[] = [
  { ad: 'Kişiselleştirilmiş ürün önerileri istiyorum 🧴', sec: () => tipSor('oneri') },
  { ad: 'Cilt tipimi öğrenmek istiyorum 🔍', sec: fotografSor },
  { ad: 'Cilt bakım rutinimi oluşturmak istiyorum 📝', sec: () => tipSor('rutin') },
  { ad: 'Fotoğraf çekerek cilt analizi yapmak istiyorum 📸', sec: fotografYok },
]
const menuyeDon: Secenek = { ad: 'Ana menü', sec: () => yanitla('Başka nasıl yardımcı olabilirim?', { secenekler: anaSecenekler }) }

async function enAlta() {
  await nextTick()
  akis.value?.scrollTo({ top: akis.value.scrollHeight })
}

function ekle(mesaj: Omit<Mesaj, 'id'>) {
  mesajlar.value = [...mesajlar.value, { ...mesaj, id: ++siradaki }]
  return enAlta()
}

async function yanitla(metin: string, ek: Pick<Mesaj, 'secenekler' | 'urunler' | 'baglanti'> = {}) {
  const buOturum = oturum
  yaziyor.value = true
  enAlta()
  await new Promise(bitti => setTimeout(bitti, 600))
  if (buOturum !== oturum) return
  yaziyor.value = false
  await ekle({ metin, ...ek })
}

function kullaniciYazdi(metin: string) {
  mesajlar.value = mesajlar.value.map(({ secenekler: _, ...mesaj }) => mesaj)
  return ekle({ kullanicidan: true, metin })
}

async function sec(secenek: Secenek) {
  if (yaziyor.value) return
  await kullaniciYazdi(secenek.ad)
  await secenek.sec()
}

function basla() {
  if (!izinKutusu.value) return
  izinVerildi.value = true
  sec({ ad: 'Kabul Ediyorum', sec: () => yanitla('Cildin için sana özel bakım yolculuğuna hoş geldin! 🤖 🚀', { secenekler: anaSecenekler }) })
}

async function urunleriAl() {
  if (!ciltUrunleri.length) {
    ciltUrunleri = (await $fetch<KatalogYaniti<KatalogKarti>>('/api/kategoriler/cilt-bakimi/urunler', { query: { limit: 100 } })).urunler
  }
  return ciltUrunleri
}

async function urunleGoster(metin: string, bul: (urunler: KatalogKarti[]) => KatalogKarti[]) {
  try {
    const urunler = bul(await urunleriAl())
    await yanitla(urunler.length ? metin : 'Buna uygun, stokta bir ürün bulamadım.', { urunler, secenekler: [menuyeDon] })
  } catch {
    await yanitla('Ürünlere şu anda ulaşamıyorum. Biraz sonra tekrar deneyebilirsin.', { secenekler: [menuyeDon] })
  }
}

function tipSor(amac: 'oneri' | 'rutin') {
  return yanitla('Cilt tipin hangisi?', {
    secenekler: [
      ...(Object.keys(ciltTipleri) as CiltTipi[]).map(tip => ({ ad: ciltTipleri[tip].ad, sec: () => amac === 'rutin' ? rutinGoster(tip) : ihtiyacSor(tip) })),
      { ad: 'Bilmiyorum', sec: () => ciltSorusu() },
    ],
  })
}

function ihtiyacSor(tip: CiltTipi) {
  return yanitla('Cildinde en çok neye çözüm arıyorsun?', {
    secenekler: (Object.keys(ciltIhtiyaclari) as CiltIhtiyaci[]).map(ihtiyac => ({ ad: ciltIhtiyaclari[ihtiyac].ad, sec: () => oneriGoster(tip, ihtiyac) })),
  })
}

function oneriGoster(tip?: CiltTipi, ihtiyac?: CiltIhtiyaci) {
  const secimler = [tip && ciltTipleri[tip], ihtiyac && ciltIhtiyaclari[ihtiyac]].filter(secim => !!secim)
  return urunleGoster(`Seçimlerine uyan ürünler (${secimler.map(({ ad }) => ad).join(', ')}):`,
    urunler => ciltOnerileri(urunler, secimler.map(({ slug }) => slug)))
}

function rutinGoster(tip: CiltTipi) {
  return urunleGoster(`${ciltTipleri[tip].ad} ciltler için sırayla: temizle, serum uygula, nemlendir ve gündüz güneşten koru.`,
    urunler => ciltRutini(urunler, tip))
}

function fotografSor() {
  return yanitla('Daha detaylı bir cilt analizi için fotoğraf çekmek ister misin? 📸', {
    secenekler: [{ ad: 'Evet', sec: fotografYok }, { ad: 'Hayır', sec: () => ciltSorusu() }],
  })
}

function fotografYok() {
  return yanitla('Bu ders projesinde kamera açılmıyor ve fotoğraf analizi yapılmıyor. Cilt tipini iki kısa soruyla bulabiliriz.', {
    secenekler: [{ ad: 'Sorularla devam et', sec: () => ciltSorusu() }, menuyeDon],
  })
}

function ciltSorusu(sira = 0, tip: CiltTipi = 'normal'): Promise<void> {
  const soru = ciltSorulari[sira]
  if (soru) {
    return yanitla(soru.metin, {
      secenekler: soru.secenekler.map(secenek => ({ ad: secenek.ad, sec: () => ciltSorusu(sira + 1, 'tip' in secenek ? secenek.tip : tip) })),
    })
  }
  return yanitla(`Yanıtlarına göre cildin ${ciltTipleri[tip].ad.toLocaleLowerCase('tr-TR')} görünüyor. ${ciltTipleri[tip].oneri} Bu bir sağlık değerlendirmesi değil.`, {
    secenekler: [{ ad: 'Ürün öner', sec: () => ihtiyacSor(tip) }, { ad: 'Bakım rutini oluştur', sec: () => rutinGoster(tip) }, menuyeDon],
  })
}

async function gonder() {
  const metin = yeniMesaj.value.trim()
  if (!metin || yaziyor.value) return
  yeniMesaj.value = ''
  await kullaniciYazdi(metin)

  const istek = mesajiAnla(metin)
  if (istek.siparis) return yanitla('Sipariş, teslimat ve iade yanıtları yardım sayfasında.', { baglanti: { ad: 'Sıkça Sorulan Sorular', yol: '/sss' }, secenekler: [menuyeDon] })
  if (istek.rutin) return istek.ciltTipi ? rutinGoster(istek.ciltTipi) : tipSor('rutin')
  if (istek.ciltTipi || istek.ihtiyac) return oneriGoster(istek.ciltTipi, istek.ihtiyac)
  if (istek.tipSorusu) return ciltSorusu()
  if (istek.selam) return yanitla('Merhaba! Nasıl yardımcı olabilirim?', { secenekler: anaSecenekler })
  return yanitla('Bunu tam anlayamadım. Cilt tipini veya ihtiyacını yazabilir ya da aşağıdan seçebilirsin.', { secenekler: anaSecenekler })
}

function kapat() {
  oturum++
  acik.value = false
  izinKutusu.value = izinVerildi.value = yaziyor.value = false
  mesajlar.value = []
  yeniMesaj.value = ''
}
</script>

<template>
  <div class="cilt-asistani" :class="{ 'cilt-asistani--acik': acik }">
    <section v-if="acik" class="sohbet" aria-label="Cilt asistanı" @keydown.esc="acik = false">
      <header>
        <span class="sohbet-logosu" aria-hidden="true">YVES<br />ROCHER<small>FRANCE</small></span>
        <h2>Yves Rocher Cilt Asistanı</h2>
        <button type="button" aria-label="Küçült" @click="acik = false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16" /></svg></button>
        <button type="button" aria-label="Sohbeti bitir" @click="kapat"><Simge ad="kapat" /></button>
      </header>

      <div ref="akis" class="sohbet-akisi" aria-live="polite">
        <div class="sohbet-satiri">
          <div class="sohbet-balonu">
            <p>Cilt bakım yolculuğuna hoş geldin! 🤖 🚀</p>
            <p>Cilt tipini bulmana, ürün seçmene ve bakım rutini oluşturmana yardım ederim. Yanıtlarım gerçek bir yapay zekâdan değil, projede hazırlanan kurallardan gelir. ✨</p>
          </div>
        </div>
        <form v-if="!izinVerildi" class="sohbet-satiri" @submit.prevent="basla">
          <div class="sohbet-balonu">
            <p>Verdiğin yanıtlar yalnızca bu sohbette kullanılır ve kaydedilmez. Fotoğraf ya da biyometrik veri alınmaz.</p>
            <label><input v-model="izinKutusu" type="checkbox" />Yanıtlarımın ürün önermek için kullanılmasına izin veriyorum.</label>
            <button type="submit" class="sohbet-kabul" :disabled="!izinKutusu">Kabul Ediyorum</button>
          </div>
        </form>
        <div v-for="mesaj in mesajlar" :key="mesaj.id" class="sohbet-satiri" :class="{ kullanici: mesaj.kullanicidan }">
          <div class="sohbet-balonu">
            <p>{{ mesaj.metin }}</p>
            <NuxtLink v-if="mesaj.baglanti" :to="mesaj.baglanti.yol">{{ mesaj.baglanti.ad }}</NuxtLink>
            <AsistanUrunKarti v-for="urun in mesaj.urunler" :key="urun.id" :urun="urun" :eklenebilir="sepet.eklenebilir(urun)"
              @incele="acik = false" @sepete-ekle="sepet.sepeteEkle" />
            <button v-for="secenek in mesaj.secenekler" :key="secenek.ad" type="button" class="sohbet-secenegi" @click="sec(secenek)">{{ secenek.ad }}</button>
          </div>
        </div>
        <div v-if="yaziyor" class="sohbet-satiri"><div class="sohbet-balonu yaziyor" role="status" aria-label="Asistan yazıyor"><i /><i /><i /></div></div>
      </div>

      <form v-if="izinVerildi" class="sohbet-yazma" @submit.prevent="gonder">
        <input v-model="yeniMesaj" type="text" maxlength="200" aria-label="Sorunuz" placeholder="Sorularınızı yazın..." />
        <button type="submit" aria-label="Gönder"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" /></svg></button>
      </form>
    </section>

    <button v-if="!acik && !yalnizWhatsapp" type="button" class="yuvarlak" aria-label="Cilt asistanını aç" title="Cilt asistanı" @click="acik = true">
      <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 13V8M12 13h24a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-3v6l-7-6H12a4 4 0 0 1-4-4V17a4 4 0 0 1 4-4ZM8 21H5v7h3M40 21h3v7h-3M17 28c4 3.500 10 3.500 14 0" /><circle cx="24" cy="6.500" r="2" /><circle cx="17.500" cy="21.500" r="2.500" /><circle cx="30.500" cy="21.500" r="2.500" /></svg>
    </button>
    <a class="yuvarlak yuvarlak--whatsapp" href="https://api.whatsapp.com/send/?phone=908507551959&text=Merhaba&type=phone_number&app_absent=0"
      target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ile yaz (yeni sekmede açılır)" title="WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
    </a>
  </div>
</template>

<style scoped>
.cilt-asistani { position: fixed; z-index: 10; inset: auto 20px 20px auto; display: grid; justify-items: end; gap: 14px; font-family: Montserrat, Arial, sans-serif; }
/* Açıkken site başlığının üstünde durur. */
.cilt-asistani--acik { z-index: 1000; }
.yuvarlak { display: grid; width: 62px; height: 62px; padding: 0; place-items: center; border: 0; border-radius: 50%; background: #23492f; box-shadow: 0 4px 14px rgb(0 0 0 / 18%); color: #fff; cursor: pointer; }
.yuvarlak:hover { transform: translateY(-2px); }
.yuvarlak svg { width: 46px; fill: none; stroke: currentcolor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.yuvarlak--whatsapp { background: #25d366; }
.yuvarlak--whatsapp svg { width: 34px; fill: currentcolor; stroke: none; }

.sohbet { position: absolute; inset: auto 0 72px auto; display: flex; flex-direction: column; box-sizing: border-box; width: min(450px, calc(100vw - 24px)); height: min(675px, calc(100dvh - 120px)); padding: 10px; border-radius: 12px; background: #fff; box-shadow: 0 6px 28px rgb(0 0 0 / 22%); font-size: 15px; }
header { display: flex; flex: none; align-items: center; gap: 10px; min-height: 56px; padding: 0 12px 0 9px; border-radius: 14px; background: #23492f; color: #fff; }
.sohbet-logosu { display: grid; flex: none; width: 38px; height: 38px; place-content: center; border-radius: 50%; background: #fff; color: #23492f; font-size: 7px; font-weight: 800; line-height: 1.05; text-align: center; }
.sohbet-logosu small { font-size: 4.5px; }
h2 { flex: 1; margin: 0; font-size: 16px; }
header button { display: grid; width: 32px; height: 32px; padding: 0; place-items: center; border: 0; background: none; color: #fff; cursor: pointer; }
header svg { width: 24px; height: 24px; fill: none; stroke: currentcolor; stroke-width: 2; stroke-linecap: round; }
.sohbet-akisi { flex: 1; min-height: 0; overflow-y: auto; padding: 16px 6px; }
.sohbet-satiri { max-width: 365px; margin-bottom: 18px; }
.sohbet-satiri.kullanici { margin-inline-start: auto; }
.sohbet-balonu { display: grid; gap: 10px; padding: 14px; border: 1px solid #e8e8e8; border-radius: 8px; line-height: 1.35; overflow-wrap: anywhere; }
.kullanici .sohbet-balonu { background: #f9f9f9; }
p { margin: 0; }
.sohbet-balonu > a { color: #23492f; font-weight: 600; }
label { display: grid; grid-template-columns: 26px 1fr; align-items: center; gap: 12px; }
label input { width: 24px; height: 24px; accent-color: #23492f; }
.sohbet-kabul { justify-self: end; min-height: 42px; padding: 0 20px; border: 0; border-radius: 21px; background: #23492f; color: #fff; font: inherit; font-weight: 600; cursor: pointer; }
.sohbet-kabul:disabled { background: #d3d3d3; cursor: default; }
.sohbet-secenegi { min-height: 48px; padding: 8px 18px; border: 1px solid #e3e3e3; border-radius: 28px; background: #fff; color: #000; font: inherit; cursor: pointer; }
.sohbet-secenegi:is(:hover, :focus-visible) { border-color: #23492f; background: #ebedeb; }
.yaziyor { display: inline-flex; gap: 5px; }
.yaziyor i { width: 7px; height: 7px; border-radius: 50%; background: #23492f; animation: yaziyor .9s infinite alternate; }
.yaziyor i:nth-child(2) { animation-delay: .2s; }
.yaziyor i:nth-child(3) { animation-delay: .4s; }
@keyframes yaziyor { from { opacity: .25; } }
.sohbet-yazma { display: flex; flex: none; align-items: center; margin-top: 8px; padding: 6px 8px 6px 18px; border: 1px solid #e3e3e3; border-radius: 28px; }
.sohbet-yazma:focus-within { border-color: #23492f; }
.sohbet-yazma input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; font: inherit; }
.sohbet-yazma button { display: grid; flex: none; width: 38px; height: 38px; padding: 0; place-items: center; border: 0; border-radius: 50%; background: #23492f; color: #fff; cursor: pointer; }
.sohbet-yazma svg { width: 22px; fill: none; stroke: currentcolor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }

@media (max-width: 1100px) {
  .yuvarlak { width: 55px; height: 55px; }
  .yuvarlak svg { width: 41px; }
  .yuvarlak--whatsapp svg { width: 30px; }
  .sohbet { bottom: 65px; }
}
@media (max-width: 700px) {
  .cilt-asistani { inset: auto 12px 12px auto; gap: 9px; }
  .yuvarlak { width: 52px; height: 52px; }
  .yuvarlak svg { width: 38px; }
  .yuvarlak--whatsapp svg { width: 29px; }
  .sohbet { bottom: 61px; }
}
@media (prefers-reduced-motion: reduce) { .yaziyor i { animation: none; } }
</style>
