/** Türkiye'deki günün adı. Sunucuda bir kez hesaplanır, tarayıcı aynı değeri kullanır. */
export function useBugun() {
  return useState('bugunun-adi', () =>
    new Intl.DateTimeFormat('tr-TR', { weekday: 'long', timeZone: 'Europe/Istanbul' }).format(new Date()))
}
