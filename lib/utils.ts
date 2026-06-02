import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Fusionne les classes Tailwind de manière intelligente
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Formate un nombre avec suffixe
 */
export function formatStat(value: number, suffix = '+'): string {
  return `${value}${suffix}`
}
