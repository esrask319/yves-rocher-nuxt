export function kimlikDevamYolu(deger: unknown): string | undefined {
  if (typeof deger !== 'string') return
  if (['sepet', 'sepet-onay', 'odeme', 'favorilerim', 'yorumlarim', 'siparislerim', 'puanlarim', 'AdventCalendar'].includes(deger)) return '/' + deger
  if (/^\/urun\/[A-Za-z0-9_-]{1,64}$/.test(deger)) return deger
}
