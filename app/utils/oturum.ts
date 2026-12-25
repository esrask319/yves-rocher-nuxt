import type { User } from 'firebase/auth'
import type { OturumKullanicisi } from '~/types/kimlik'

/** Yazılan cep numarasını Firebase'in beklediği +90 biçimine çevirir, geçersizse boş döner. */
export function telefonuDuzelt(metin: string) {
  const numara = metin.replace(/\D/g, '').match(/^(?:90|0)?(5\d{9})$/)?.[1]
  return numara ? '+90' + numara : ''
}

export function oturumKullanicisi(user: User | null): OturumKullanicisi | null {
  return user ? { uid: user.uid, eposta: user.email, telefon: user.phoneNumber, ad: user.displayName } : null
}
