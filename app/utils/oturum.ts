import type { User } from 'firebase/auth'
import type { OturumKullanicisi } from '~/types/kimlik'

export function oturumKullanicisi(user: User | null): OturumKullanicisi | null {
  return user ? { uid: user.uid, eposta: user.email, ad: user.displayName } : null
}
