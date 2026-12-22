export interface BolumBanneri {
  gorsel: string
  /** Fotoğraflı kartların üstünde başlık bulunmaz. */
  baslik?: string
  etiketler: { ad: string, kategori: string, gorsel?: string }[]
}

const medya = 'https://medias.yvesrocher.com.tr/medias/'
const buyuk = '&twic=v1/resize=2592/background=white'
const kucuk = '&twic=v1/resize=225/background=white'

/** Bölüm ana sayfalarının üstündeki görsel ve kısa yollar, referans sitedeki sırayla. */
export const bolumBannerlari = {
  cilt: {
    gorsel: medya + '2026-TR-Brandbanner-Cilt-D.jpg?context=bWFzdGVyfGltYWdlc3wyMTMwMzR8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oNmEvaDY0LzEwMzY1Njg1ODU4MzM0LzIwMjYtVFItQnJhbmRiYW5uZXItQ2lsdC1ELmpwZ3w1NDQyOWJmNTMwZTBjNTdhZmQ0MDc5OWNjZTI5MGQ5MmZiOWM2NWIwMTUwMjVlN2NmNTkzYzQxN2Q3ZjVjNTNm' + buyuk,
    etiketler: [
      { ad: 'Sebo Active Clear', kategori: 'cilt-bakimi-seriye-gore-sebo-active-clear', gorsel: medya + 'TR-Tabs-10000-Tab4.jpg?context=bWFzdGVyfGltYWdlc3wxMTE1M3xpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2hmMy9oYWMvMTAzNjkyMzI5NjE1NjYvVFItVGFicy0xMDAwMC1UYWI0LmpwZ3w4MDE2NDU1Mjk4NzJlYzg4NDAxYTRmZmNlOTA1YzA4N2NjZTQ5MTUwYTM3YTljM2ZiMTM1OWUyNDkzOTdlYTIz' + kucuk },
      { ad: 'Hydra Water Plump', kategori: 'cilt-bakimi-seriye-gore-hydra-water-plump', gorsel: medya + 'TR-Tabs-10000-Tab2.jpg?context=bWFzdGVyfGltYWdlc3w0MTM2fGltYWdlL2pwZWd8c3lzX21hc3Rlci9pbWFnZXMvaDFkL2g3Yy8xMDM2NTY4NTE3MDIwNi9UUi1UYWJzLTEwMDAwLVRhYjIuanBnfGE0YTE2MzJhYzI2YWFlYjUzYzQ5NTkwMDM4ZjE0YTQwOGQ2YWNjYWQ2Mjc1ZDI1MGYyNTVkZDY3N2RkOWQxMzk' + kucuk },
      { ad: 'Anti-Age Global', kategori: 'cilt-bakimi-seriye-gore-anti-age-global', gorsel: medya + 'TR-Tabs-10000-Tab3.jpg?context=bWFzdGVyfGltYWdlc3w0NTExfGltYWdlL2pwZWd8c3lzX21hc3Rlci9pbWFnZXMvaDc2L2g3OS8xMDM2NTY4NTIwMjk3NC9UUi1UYWJzLTEwMDAwLVRhYjMuanBnfGRiYWRkYzczOTYyNWQ1ODBhODZhMjk3NWM4NzJiOGE5ZDEzMjhiM2FiYmExZjM1MDczNTRjYzJhMTgxZTg1YTc' + kucuk },
      { ad: 'Glow Energie', kategori: 'cilt-bakimi-seriye-gore-glow-energie', gorsel: medya + 'TR-Tabs-10000-Tab1.jpg?context=bWFzdGVyfGltYWdlc3w0Mjk4fGltYWdlL2pwZWd8c3lzX21hc3Rlci9pbWFnZXMvaDFmL2g3OS8xMDM2NTY4NTIzNTc0Mi9UUi1UYWJzLTEwMDAwLVRhYjEuanBnfGFhOTkwZWJiOTM3NjJhZmRlNTY5ZmY0MTAzOGY2NzJlNTBhODg3ODc2MzQ0YTY3MWY4OGNmYzNmODQ5Njk4ZTE' + kucuk },
    ],
  },
  sac: {
    gorsel: medya + '2026-TR-Brandbanner-Sac-D.jpg?context=bWFzdGVyfGltYWdlc3wxNDg1ODB8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oZmYvaDYzLzEwMzY1Njg1ODkxMTAyLzIwMjYtVFItQnJhbmRiYW5uZXItU2FjLUQuanBnfDc3NWM1MGMwYTYwNGUyODY2ODEwMTVhMmRlMjIwMDZlNWUzOTQxZWRhMjUyODYyZTc4NmZhZTYxYmMzOWZhMjI' + buyuk,
    baslik: 'Öne Çıkanlar',
    etiketler: [
      { ad: 'Arındırıcı', kategori: 'sac-ihtiyaca-gore-arindirici' },
      { ad: 'Hacim Veren', kategori: 'sac-ihtiyaca-gore-hacim' },
      { ad: 'Kepeğe Karşı', kategori: 'sac-ihtiyaca-gore-kepek-onleyici' },
      { ad: 'Katı Şampuan', kategori: 'kati-sampuan' },
      { ad: 'Saç Dökülmesine Karşı', kategori: 'sac-ihtiyaca-gore-sac-dokulmesine-karsi' },
      { ad: 'Besleyici', kategori: 'sac-ihtiyaca-gore-besleyici' },
      { ad: 'Bukle Belirginleştirici', kategori: 'sac-sac-tipine-gore-kivircik' },
      { ad: 'Renk Koruyucu', kategori: 'sac-sac-tipine-gore-boyali' },
      { ad: 'Onarıcı', kategori: 'sac-ihtiyaca-gore-onarici' },
    ],
  },
  makyaj: {
    gorsel: medya + '2026-TR-Brandbanner-Makyaj-D.jpg?context=bWFzdGVyfGltYWdlc3wxMjQyNzl8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oODgvaDBmLzEwMzY1Njg2MjE4NzgyLzIwMjYtVFItQnJhbmRiYW5uZXItTWFreWFqLUQuanBnfDdjYzBiNTc4OWFlMzVmM2UzNjY1NmFlZTQ5MDJlMDE5ODZmZDU3ZjRiODIwYjBhNTdiYTBhZWEyNjc0MTk4ZjI' + buyuk,
    baslik: 'Öne Çıkanlar',
    etiketler: [
      { ad: 'Dudak Makyajı', kategori: 'dudak-makyaji' },
      { ad: 'Tırnak Makyajı', kategori: 'tirnak-makyaji' },
      { ad: 'Ten Makyajı', kategori: 'ten-makyaji' },
      { ad: 'Göz Makyajı', kategori: 'goz-makyaji' },
    ],
  },
  parfum: {
    gorsel: medya + '2026-TR-Brandbanner-Parfum-D.jpg?context=bWFzdGVyfGltYWdlc3wxOTk5Mjh8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oODYvaDEyLzEwMzY1Njg2MTUzMjQ2LzIwMjYtVFItQnJhbmRiYW5uZXItUGFyZnVtLUQuanBnfDRlYjhjNDAwZmI4Y2Y4NTQwOWVjZDNkNWQ4ZjI0OGFiMDlkNzllMGQyMzUwMDA5ZmU3MjllM2RkZTU0MjhmN2I' + buyuk,
    baslik: 'Öne Çıkanlar',
    etiketler: [
      { ad: 'Pleines Natures', kategori: 'pleines-natures' },
      { ad: 'Parfümlü Saç ve Vücut Spreyi', kategori: 'parfumlu-sac-ve-vucut-spreyleri' },
      { ad: 'Erkek Parfüm', kategori: 'erkek-parfumleri' },
      { ad: 'Comme Une Evidence', kategori: 'comme-une-evidence' },
      { ad: 'Eaux Fraîches', kategori: 'eaux-fraiches' },
    ],
  },
  vucut: {
    gorsel: medya + '2026-TR-Brandbanner-Vucut-D.jpg?context=bWFzdGVyfGltYWdlc3wxMzAxNDh8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oMWUvaDBmLzEwMzY1Njg2MjUxNTUwLzIwMjYtVFItQnJhbmRiYW5uZXItVnVjdXQtRC5qcGd8ZDY2YjU2N2NhMjk2OTY1NmYzNmM4YzNlOGZmOWE2OGEzZjVlYTViYjRjYTE2NmExN2ExODc4NjA2NjE1ZGFiMA' + buyuk,
    baslik: 'Öne Çıkanlar',
    etiketler: [
      { ad: 'Vücut Sütleri ve Losyonları', kategori: 'vucut-nemlendiricileri' },
      { ad: 'Parfümlü Vücut ve Saç Spreyleri', kategori: 'vucut-sac-spreyleri' },
      { ad: 'Roll-on & Deodorantlar', kategori: 'roll-on-ve-deodorantlar' },
      { ad: 'Duş Jelleri', kategori: 'dus-jelleri' },
    ],
  },
  gunes: {
    gorsel: medya + '2026-TR-Brandbanner-Gunes-D.jpg?context=bWFzdGVyfGltYWdlc3wxNjk5OTZ8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oZWUvaDE1LzEwMzY1Njg2MDU0OTQyLzIwMjYtVFItQnJhbmRiYW5uZXItR3VuZXMtRC5qcGd8MTYxOWViYTU0OTlkYzE1ODBkYzYyNjgwYzk2ODA0MDM5YmNkZjI3ODZhYmFmMjE2NDhhOTI3NjA4NjJmZWE4ZA' + buyuk,
    etiketler: [],
  },
  erkek: {
    gorsel: medya + '2026-TR-Brandbanner-Erkek-D.jpg?context=bWFzdGVyfGltYWdlc3wxMTAyMzZ8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oNjgvaDY3LzEwMzY1Njg1NzkyNzk4LzIwMjYtVFItQnJhbmRiYW5uZXItRXJrZWstRC5qcGd8MmYwOGE1MTdkMWZmMTA1ZTQ0NjJjYzRmMTBkNWJkMjBkMDk4MTAwOWQ3ZDk0YWRlNmU1MmQ1N2QxMDU3ZTFkZQ' + buyuk,
    etiketler: [],
  },
  setler: {
    gorsel: medya + '2026-TR-Brandbanner-Setler-D.jpg?context=bWFzdGVyfGltYWdlc3wxNDYxMjV8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oZGQvaDEyLzEwMzY1Njg2MTIwNDc4LzIwMjYtVFItQnJhbmRiYW5uZXItU2V0bGVyLUQuanBnfDkzZjQ1MzY5ZDdmNDZiNGI4YWZlODA2Y2M3YzRiMDdmMDhlYTY1MzJkYTQ4ODY4MWE5MjAzZTY5YmEwYzljOWQ' + buyuk,
    etiketler: [],
  },
} satisfies Record<string, BolumBanneri>
