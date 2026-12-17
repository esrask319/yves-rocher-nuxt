const fiyat = 7500
const indirimYuzdesi = 30
const kampanyaAdedi = 2

export const adventCalendarUrun = {
  id: '18722',
  ad: 'Yılbaşı Advent Calendar Set',
  fiyat,
  gorsel:
    'https://medias.yvesrocher.com.tr/medias/18722-01-11112026.jpg?context=bWFzdGVyfGltYWdlc3w1MTg3MzJ8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oYjMvaDE4LzEwNDI1NjYyNDA2Njg2LzE4NzIyXzAxXzExMTEyMDI2LmpwZ3w2OGQ2NGVhYWQ1OTI1ZWJhMDFlODliNzMyZWNkZmM4NWFjOWQzMTMyNTNlZmMzZjUwMjcwODU3MjRiYWJlMmVi&twic=v1/resize=1038/background=white',
  urunAdresi: import.meta.env.BASE_URL + 'advent-calendar',
  kategori: 'Yılbaşı Özel Koleksiyonu',
  seri: 'Advent Calendar',
  stokta: true,
  yeni: true,
  fiyatEtiketi: `${kampanyaAdedi} adet ve üzeri %${indirimYuzdesi} indirim`,
  kampanyaAdedi,
  kampanyaliFiyat: fiyat * (100 - indirimYuzdesi) / 100,
}
