export interface ProductItem {
  id: string
  code: string
  name: string | null
  category?: string
  lineName?: string
  volume?: string | null
  price: number | null
  currency: 'TRY'
  rating?: number | null
  reviewCount?: number
  promotion?: string | null
  imageUrl: string
}

export const products: ProductItem[] = [
  {
    id: 'product_63158',
    code: '63158',
    name: 'Güçlendirici Yoğunlaştırıcı Arjinin Niasinamid Kür - Saç Dökülmesine Karşı - Vegan',
    category: 'sac',
    lineName: 'BOTANİK SAÇ BAKIMI',
    volume: '195 ml',
    price: 2599.9,
    currency: 'TRY',
    rating: 4.5,
    reviewCount: 101,
    promotion: '2 adet ve üzeri %20 indirim!',
    imageUrl: 'https://medias.yvesrocher.com.tr/medias/63158-01-28092026.jpg?context=bWFzdGVyfGltYWdlc3wzODEzNjV8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oZWIvaGIzLzEwMzg4MjUyNDI2MjcwLzYzMTU4XzAxXzI4MDkyMDI2LmpwZ3wzYTdjOTMwOWY3YTkyN2NhODEyOTdkNzZmOTk1YjllOTZiODBhYjdhM2M0NjFjOGY3ODY2MzZkYWVjZTE3NmYz&twic=v1/resize=468/background=white'
  },
  {
    id: 'product_63005',
    code: '63005',
    name: 'Güçlendirici Prebiyotik Şampuan - Saç Dökülmesine Karşı - SLS, SLES İçermez, Tuzsuz, Vegan',
    category: 'sac',
    lineName: 'BOTANİK SAÇ BAKIMI',
    volume: '300 ml',
    price: 799.9,
    currency: 'TRY',
    rating: 4.7,
    reviewCount: 3799,
    promotion: '2 adet ve üzeri %20 indirim!',
    imageUrl: 'https://medias.yvesrocher.com.tr/medias/63005-01-28092026.jpg?context=bWFzdGVyfGltYWdlc3w0NDM3MzN8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oYmUvaGRlLzEwMzg4MjUxMzEyMTU4LzYzMDA1XzAxXzI4MDkyMDI2LmpwZ3w2NDllODQ3ZjdjMzExZGFlYmRiNTIxZjFjOTA1NjkzZTkxOTI3OTAyZmQwYTdmYTJkYTA4Njg3ZGFkNDlmMWQz&twic=v1/resize=468/background=white'
  },
  {
    id: 'product_63098',
    code: '63098',
    name: 'Güçlendirici Prebiyotik Saç Kremi - Saç Dökülmesine Karşı - Vegan',
    category: 'sac',
    lineName: 'BOTANİK SAÇ BAKIMI',
    volume: '200 ml',
    price: 799.9,
    currency: 'TRY',
    rating: 4.7,
    reviewCount: 568,
    promotion: '2 adet ve üzeri %20 indirim!',
    imageUrl: 'https://medias.yvesrocher.com.tr/medias/63098-01-28092026.jpg?context=bWFzdGVyfGltYWdlc3w0MjQzODR8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oZWYvaGQ0LzEwMzg4MjUxMDUwMDE0LzYzMDk4XzAxXzI4MDkyMDI2LmpwZ3xhOWJjYmNkYTJkZmJiNGVkYjNkMDNjMjZlMWQ3NDA4MjYwOWM0MjkyN2UyYjI4NDBmZjBiMThlYTcxOTllNjUx&twic=v1/resize=468/background=white'
  },
  {
    id: 'product_63218',
    code: '63218',
    name: 'Güçlendirici Prebiyotik Ginseng Serum - Saç Dökülmesine Karşı - Vegan',
    category: 'sac',
    lineName: 'BOTANİK SAÇ BAKIMI',
    volume: '50 ml',
    price: 1399.9,
    currency: 'TRY',
    rating: 5.0,
    reviewCount: 2,
    promotion: '2 adet ve üzeri %20 indirim!',
    imageUrl: 'https://medias.yvesrocher.com.tr/medias/63218-01-28092026.jpg?context=bWFzdGVyfGltYWdlc3wzMzg2MDZ8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oYzQvaGFjLzEwMzg4MjUyNjU1NjQ2LzYzMjE4XzAxXzI4MDkyMDI2LmpwZ3xlMThkZTIwNGY1ZGQwMmNmNzc5MzIwOTA0MzY4ZTk2OGY0ZTBkNzU2ZmUzOTAyZjVjOGRjYjUwZTdmNGY5MDFl&twic=v1/resize=468/background=white'
  },
  {
    id: 'product_44242',
    code: '44242',
    name: 'Güçlendirici Prebiyotik Refill Şampuan - Saç Dökülmesine Karşı - SLS, SLES İçermez, Tuzsuz, Vegan',
    category: 'sac',
    lineName: 'BOTANİK SAÇ BAKIMI',
    volume: '600 ml',
    price: 1439.9,
    currency: 'TRY',
    rating: 5.0,
    reviewCount: 3,
    promotion: '2 adet ve üzeri %30 indirim!',
    imageUrl: 'https://medias.yvesrocher.com.tr/medias/44242-01-28092026.jpg?context=bWFzdGVyfGltYWdlc3w1NDg3NTJ8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oMjYvaGUyLzEwMzg4MjUxNDEwNDYyLzQ0MjQyXzAxXzI4MDkyMDI2LmpwZ3xlZDkxYWI4NGJlNjIzZjBhN2M0YjJiOTA2ZGM5ZjM3ZGJhMDUzMDlkMzQzMzE2ZDNmY2UxMzNkZjQ3MzMxMWI4&twic=v1/resize=468/background=white'
  },
  {
    id: 'product_75587',
    code: '75587',
    name: 'Güçlendirici Prebiyotik Seyahat Boy Şampuan - Saç Dökülmesine Karşı - SLS, SLES İçermez, Tuzsuz, Vegan',
    category: 'sac',
    lineName: 'BOTANİK SAÇ BAKIMI',
    volume: '100 ml',
    price: 369.9,
    currency: 'TRY',
    rating: null,
    reviewCount: 0,
    promotion: '2 adet ve üzeri %20 indirim!',
    imageUrl: 'https://medias.yvesrocher.com.tr/medias/75587-01-28092026.jpg?context=bWFzdGVyfGltYWdlc3wzNzgyMjJ8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oMWMvaDQwLzEwMzg4MjUzNzA0MjIyLzc1NTg3XzAxXzI4MDkyMDI2LmpwZ3w2MGFmNWM4OGJjZTZiNDMyZmQ4ZjdlZTdiNzJmYWQyMTNkOWFhYWEwZGE3YzM5MDUzMTI1ZGM2ZTFjMjM4YTQ1&twic=v1/resize=468/background=white'
  },
  {
    id: 'product_9999278',
    code: '9999278',
    name: 'Işıltı Veren Renkli Makyaj Seti - Serum Fondöten 30ml & Serum 30 ml - Pembe 50',
    category: 'setler',
    lineName: 'COULEURS NATURE',
    volume: null,
    price: 2650.0,
    currency: 'TRY',
    rating: null,
    reviewCount: 0,
    promotion: null,
    imageUrl: 'https://medias.yvesrocher.com.tr/medias/9999278-01-21072026.jpg?context=bWFzdGVyfGltYWdlc3wxNzA1MjF8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oMzkvaDE4LzEwMzQxNDAzMDY2Mzk4Lzk5OTkyNzhfMDFfMjEwNzIwMjYuanBnfGZlYzBmZTFkMmIxN2UxNTNhYzJmMjQ1OGRmY2Y2YWJmNmI3NWM2ZDNlNzE0YTA3ZDAxMDdiZGYyNDlkMWIxOGE&twic=v1/resize=468/background=white'
  },
  {
    id: 'product_39435',
    code: '39435',
    name: 'Krem Allık - Lip & Cheek 2’si 1 Arada - E Vitamini - Vegan',
    category: 'makyaj',
    lineName: 'COULEURS NATURE',
    volume: '2.5 g',
    price: 1099.9,
    currency: 'TRY',
    rating: 5.0,
    reviewCount: 3,
    promotion: '2 adet ve üzeri %20 indirim!',
    imageUrl: 'https://medias.yvesrocher.com.tr/medias/39435-01-25092026.jpg?context=bWFzdGVyfGltYWdlc3wyNTAyNDd8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oMmIvaDRjLzEwMzg4MjMyNjY3MTY2LzM5NDM1XzAxXzI1MDkyMDI2LmpwZ3wwMjdiYTAxMDY5ZDcwODE4NDljNTI1ZDA1Y2VkYmY2Y2JlMDcxNGNlZmNkNzFiMjQzOThjYjBmYzMzZGNhMjk0&twic=v1/resize=468/background=white'
  },
  {
    id: 'product_91777',
    code: '91777',
    name: 'Plein Soleil EDP',
    category: 'parfum',
    lineName: 'PLEINES NATURES',
    volume: '30 ml',
    price: 1995.0,
    currency: 'TRY',
    rating: null,
    reviewCount: 0,
    promotion: '2 adet ve üzeri %30 indirim!',
    imageUrl: 'https://medias.yvesrocher.com.tr/medias/91777-01-15092026.jpg?context=bWFzdGVyfGltYWdlc3wyNDI4NDd8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oMzUvaDAwLzEwMzc5MTIxMTk3MDg2LzkxNzc3XzAxXzE1MDkyMDI2LmpwZ3wwYzRjZGM4NGEzMTBmOTRkNDQxN2VjMDE5YjY5MjJlNjFiOWIxZWNlYTg5OTIyNjNlNTQ5ZDRlZWUwZjk3YjBh&twic=v1/resize=468/background=white'
  },
  {
    id: 'product_91989',
    code: '91989',
    name: 'Sable Fauve EDP',
    category: 'parfum',
    lineName: 'PLEINES NATURES',
    volume: '30 ml',
    price: 1995.0,
    currency: 'TRY',
    rating: 5.0,
    reviewCount: 1,
    promotion: '2 adet ve üzeri %30 indirim!',
    imageUrl: 'https://medias.yvesrocher.com.tr/medias/91989-01-15092026.jpg?context=bWFzdGVyfGltYWdlc3wyNjM2ODB8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oNzAvaDAyLzEwMzc5MTIxMjI5ODU0LzkxOTg5XzAxXzE1MDkyMDI2LmpwZ3xmMjE5NGI2ZWE3ZjJhYTUxYzc5ZjFkMjYzMjI3MWJlM2E2NjI3Yjk0YTlmMDdiNjM5MGRlMWEzNzUxZjZkOTc4&twic=v1/resize=468/background=white'
  },
  {
    id: 'product_64310',
    code: '64310',
    name: 'Konsantre Krem-Peptit',
    category: 'cilt bakimi',
    lineName: 'LIFT PRO COLLAGENE',
    volume: '75 ml',
    price: 3285.0,
    currency: 'TRY',
    rating: 3.2,
    reviewCount: 5,
    promotion: '2 adet ve üzeri %20 indirim!',
    imageUrl: 'https://medias.yvesrocher.com.tr/medias/64310-01-20082026.jpg?context=bWFzdGVyfGltYWdlc3wxNjA0MzR8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oNTcvaDIyLzEwMzYwMjI0NzEwNjg2LzY0MzEwXzAxXzIwMDgyMDI2LmpwZ3xmYmFlMjAwYjAzYmE4YzI0MGZhMmY4YmMwYWI2NmQ3NmEyM2Q5NmZlOTg0ZDFjMTNmMTM1YjhiMzY1YTFlNDhh&twic=v1/resize=468/background=white'
  },
  ...[
    { id: 'product_66380', code: '66380', imageUrl: 'https://medias.yvesrocher.com.tr/medias/66380-01-01102026.jpg?context=bWFzdGVyfGltYWdlc3wyOTc5NDN8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oMDkvaDdkLzEwMzkxOTY4MzUwMjM4LzY2MzgwXzAxXzAxMTAyMDI2LmpwZ3w5MjQyMDMyODY4OTg5MzZmODY1ZjUyZjA0MjgzMmY0ZWFlMDRkYTlhMDI5YzBhOTkzMmQxYzE4NGM4OWFkMDk2&twic=v1/resize=468/background=white' },
    { id: 'product_62894', code: '62894', imageUrl: 'https://medias.yvesrocher.com.tr/medias/62894-01-15092026.jpg?context=bWFzdGVyfGltYWdlc3wyODQyMTh8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oZGIvaDk1LzEwMzc5MTE5ODUzNTk4LzYyODk0XzAxXzE1MDkyMDI2LmpwZ3xkNGMyODE3NzM2MzdjZWEwOTM3Y2NlMjE4MWY2ZGVhZmFhNGVlNGQwOTNlM2RmNDllNWVhY2YxZjdlZmRiMTRm&twic=v1/resize=468/background=white' },
    { id: 'product_65886', code: '65886', imageUrl: 'https://medias.yvesrocher.com.tr/medias/65886-01-01102026.jpg?context=bWFzdGVyfGltYWdlc3wzMDIzNDR8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oZjgvaDc5LzEwMzkxOTY4Mjg0NzAyLzY1ODg2XzAxXzAxMTAyMDI2LmpwZ3w0OWFlYzA4MTk3ZTVjMjYzNDE5NWQ2NzM4OWRkYzI3YzNlM2JjNTYxYmQwNDU1ZmQ0OGEyZmMzNTE0YmU0NTEy&twic=v1/resize=468/background=white' },
    { id: 'product_17108', code: '17108', imageUrl: 'https://medias.yvesrocher.com.tr/medias/17108-01-24092026.jpg?context=bWFzdGVyfGltYWdlc3wyNTg1NzN8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oYWIvaDQwLzEwMzg1ODYzNDQyNDYyLzE3MTA4XzAxXzI0MDkyMDI2LmpwZ3wxZmMwNWQ1YjNiNTllNzgzMzYxNjI1NzhhZjQ5OGM1ZTYzZjhhOWNkNGRmZmZmOWY4ZWM5MjhiYTNlNWFkM2My&twic=v1/resize=468/background=white' },
    { id: 'product_91755', code: '91755', imageUrl: 'https://medias.yvesrocher.com.tr/medias/91755-01-01102026.jpg?context=bWFzdGVyfGltYWdlc3wzMjEzODR8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oYTAvaGU2LzEwMzkxOTY5MzMzMjc4LzkxNzU1XzAxXzAxMTAyMDI2LmpwZ3xiMGU0MDA1YjJjZjg1YjMxODAxZTg4NGYyYWVjYTUxYTQ2YjQwZDQ5YzFiOWI2OWVmODgzNTAyODkyMThmNGU0&twic=v1/resize=468/background=white' },
    { id: 'product_90155', code: '90155', imageUrl: 'https://medias.yvesrocher.com.tr/medias/90155-01-15092026.jpg?context=bWFzdGVyfGltYWdlc3wyNTY4MzN8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oNGQvaDZlLzEwMzc5MTIwMDE3NDM4LzkwMTU1XzAxXzE1MDkyMDI2LmpwZ3xhODIyMjhlNjhjOWFkZjNmM2E3YzA3NzJiZTdiYWJjMTRlNGU4YmFhOWNmNGUxZjU4YzkxNzMxNmEzYWM4ZjEz&twic=v1/resize=468/background=white' },
    { id: 'product_14567', code: '14567', imageUrl: 'https://medias.yvesrocher.com.tr/medias/14567-01-07072026.jpg?context=bWFzdGVyfGltYWdlc3wyOTU2Nzh8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oYmIvaGNkLzEwMzMyMzAyOTAxMjc4LzE0NTY3XzAxXzA3MDcyMDI2LmpwZ3xiZTg4NzZjM2IwYWUyNmQ3M2NhZWYzNDVhNWVkNjBmNWQ3YWY3MTQ0NThiZGNkYTVjNjBhZDllNDY3MDQ4MjYz&twic=v1/resize=468/background=white' },
    { id: 'product_16957', code: '16957', imageUrl: 'https://medias.yvesrocher.com.tr/medias/16957-01-17072026.jpg?context=bWFzdGVyfGltYWdlc3wyNDQxMTd8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oODcvaDE1LzEwMzM4MzcxOTI4MDk0LzE2OTU3XzAxXzE3MDcyMDI2LmpwZ3w1YmMxYTE3MDMyNzcwMmI3ZTA2ODYxODU3YjY0OThjMTFlMzkxMDQ4YmY1OGY4NTlhNmZiY2ZhMmJiZGJlYzAy&twic=v1/resize=468/background=white' },
    { id: 'product_00999', code: '00999', imageUrl: 'https://medias.yvesrocher.com.tr/medias/00999-01-23102025.jpg?context=bWFzdGVyfGltYWdlc3w0MTI5NDN8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oMDMvaGQ0LzEwMTcyNzM4MTQyMjM4LzAwOTk5XzAxXzIzMTAyMDI1LmpwZ3xkOTdlNzgxZGI5N2M3MjA2YzNiN2RjNzk2MmZiMmRlY2Q5Nzk2MTIzOGY1N2IxZjUyNTI2NTg2NGI1YzhmMmU4&twic=v1/resize=468/background=white' },
    { id: 'product_17097', code: '17097', imageUrl: 'https://medias.yvesrocher.com.tr/medias/17097-01-24092026.jpg?context=bWFzdGVyfGltYWdlc3wyMTIyNTZ8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oODQvaDM5LzEwMzg1ODYzNjcxODM4LzE3MDk3XzAxXzI0MDkyMDI2LmpwZ3wxOTU0YjM2ZmUwZmM3Mzc0NjE0ODY4MmU0ZjVmZWRhMGRjOTUzZTYzOTljYTBiNjhlNTZkMjExY2ZlNWJmMTk4&twic=v1/resize=468/background=white' },
    { id: 'product_17112', code: '17112', imageUrl: 'https://medias.yvesrocher.com.tr/medias/17112-01-17072026.jpg?context=bWFzdGVyfGltYWdlc3wyMTE4Nzl8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oMmUvaDE4LzEwMzM4MzcxODk1MzI2LzE3MTEyXzAxXzE3MDcyMDI2LmpwZ3wyNDYwMzYyNDljNmZjYmY0OGYyZmVlYzM4MjdmZWQ1ZTYxYWYwOWI2YzA0ZWQ5MGEzZmUzZDA5MWNjZjMyZWVm&twic=v1/resize=468/background=white' }
  ].map((item) => ({
    ...item,
    name: null,
    price: null,
    currency: 'TRY' as const
  }))
]