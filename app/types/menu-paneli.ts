export interface MenuPaneliBaglantisi {
  ad: string
  yol?: string
  pasif?: boolean
}

export interface MenuPaneliGrubu {
  ad: string
  yol: string
  tumu?: string
  baglantilar: MenuPaneliBaglantisi[]
}

export interface MenuPaneliTanitimKarti {
  ad: string
  yol: string
  gorsel: string
}

export interface MenuPaneliKategori {
  id: string
  ad: string
  yol: string
  yilbasiKartlari?: MenuPaneliTanitimKarti[]
  tanitimKartlari?: MenuPaneliTanitimKarti[]
  gruplar: MenuPaneliGrubu[]
}

export interface BakimMenusu {
  /** Verilmediğinde kart görselleri tam adrestir ve üzerine başlık yazılır. */
  gorselDizini?: string
  etiket: string
  gruplar: MenuPaneliGrubu[]
  kartlar: Array<{ ad: string, gorsel: string, yol: string }>
}
