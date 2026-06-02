/**
 * Types globaux du projet Axiondev
 */

export interface Service {
  id: string
  titre: string
  description: string
  icone: string
  couleur: string
}

export interface Projet {
  id: string
  titre: string
  description: string
  categorie: string
  technologies: string[]
  image: string
  lien?: string
}

export interface Temoignage {
  id: string
  nom: string
  role: string
  entreprise: string
  texte: string
  note: number
  initiales: string
  couleur: string
}

export interface Stat {
  valeur: number
  suffixe: string
  label: string
  icone: string
}

export interface Etape {
  numero: string
  titre: string
  description: string
  icone: string
}

export interface NavLien {
  label: string
  href: string
}

export type Theme = 'dark' | 'light' | 'system'

export interface ApiResponse {
  success: boolean
  message: string
}
