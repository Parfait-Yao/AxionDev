import { z } from 'zod'

/**
 * Schéma de validation du formulaire de contact / devis
 */
export const contactSchema = z.object({
  nom: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Adresse email invalide'),
  telephone: z.string().optional(),
  entreprise: z.string().optional(),
  service: z.enum([
    'site-vitrine',
    'app-web',
    'e-commerce',
    'logiciel',
    'back-office',
    'autre',
  ], { required_error: 'Veuillez sélectionner un service' }),
  budget: z.enum([
    'moins-500k',
    '500k-1m',
    '1m-3m',
    '3m-plus',
  ], { required_error: 'Veuillez sélectionner un budget' }),
  description: z.string().min(20, 'Décrivez votre projet en au moins 20 caractères'),
  honeypot: z.string().max(0, 'Spam détecté').optional(),
})

export type ContactFormData = z.infer<typeof contactSchema>
