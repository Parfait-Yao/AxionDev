'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Send, CheckCircle, AlertCircle, Mail, Phone, MapPin, Loader2 } from 'lucide-react'
import { contactSchema, type ContactFormData } from '@/lib/validations'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const SERVICES_OPTIONS = [
  { value: 'site-vitrine', label: 'Site Vitrine' },
  { value: 'app-web', label: 'Application Web' },
  { value: 'e-commerce', label: 'E-Commerce' },
  { value: 'logiciel', label: 'Logiciel de Gestion' },
  { value: 'back-office', label: 'Système Back-Office' },
  { value: 'autre', label: 'Autre' },
]

const BUDGETS_OPTIONS = [
  { value: 'moins-500k', label: '< 500 000 FCFA' },
  { value: '500k-1m', label: '500 000 – 1 000 000 FCFA' },
  { value: '1m-3m', label: '1 000 000 – 3 000 000 FCFA' },
  { value: '3m-plus', label: '3 000 000+ FCFA' },
]

const inputClass = cn(
  'w-full px-4 py-3 rounded-xl text-sm',
  'bg-gray-50 dark:bg-white/5',
  'border border-gray-200 dark:border-white/10',
  'text-gray-900 dark:text-white',
  'placeholder:text-gray-400 dark:placeholder:text-gray-600',
  'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
  'transition-all duration-200'
)

const labelClass = 'block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2'
const errorClass = 'mt-1 text-xs text-red-500 dark:text-red-400'

/**
 * Section Contact — formulaire de devis complet avec validation et envoi email
 */
export function Contact() {
  const [statut, setStatut] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [messageRetour, setMessageRetour] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setStatut('loading')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await response.json() as { success: boolean; message: string }
      if (result.success) {
        setStatut('success')
        setMessageRetour(result.message)
        reset()
      } else {
        setStatut('error')
        setMessageRetour(result.message || 'Une erreur est survenue.')
      }
    } catch {
      setStatut('error')
      setMessageRetour('Impossible d\'envoyer le message. Veuillez réessayer.')
    }
  }

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-[#0F0F1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 mb-4">
            Devis gratuit
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Parlons de votre{' '}
            <span className="bg-gradient-to-r from-blue-500 to-violet-600 bg-clip-text text-transparent">
              projet
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Réponse sous 24h. Devis gratuit et sans engagement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Infos contact */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Contactez-nous</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Nous sommes disponibles pour répondre à toutes vos questions.</p>
            </div>
            {[
              { Icone: Mail, label: 'Email', valeur: 'contact@axiondev.com', couleur: 'text-blue-500' },
              { Icone: Phone, label: 'Téléphone', valeur: '+225 07 00 00 00 00', couleur: 'text-emerald-500' },
              { Icone: MapPin, label: 'Localisation', valeur: 'Abidjan, Côte d\'Ivoire', couleur: 'text-violet-500' },
            ].map(({ Icone, label, valeur, couleur }) => (
              <div key={label} className="flex items-start gap-4 p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10">
                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center shrink-0">
                  <Icone size={18} className={couleur} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wide mb-0.5">{label}</p>
                  <p className="text-gray-900 dark:text-white text-sm font-medium">{valeur}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Formulaire */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            {statut === 'success' ? (
              <div className="flex flex-col items-center justify-center text-center p-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 gap-4">
                <CheckCircle size={48} className="text-emerald-500" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Message envoyé !</h3>
                <p className="text-gray-600 dark:text-gray-400">{messageRetour}</p>
                <Button variant="outline" onClick={() => setStatut('idle')}>Envoyer un autre message</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 p-6 sm:p-8 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 shadow-sm">
                {/* Honeypot anti-spam */}
                <input type="text" {...register('honeypot')} className="hidden" tabIndex={-1} aria-hidden="true" />

                {/* Nom + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="nom" className={labelClass}>Nom complet *</label>
                    <input id="nom" type="text" placeholder="Jean Dupont" className={cn(inputClass, errors.nom && 'border-red-400 focus:ring-red-400')} {...register('nom')} />
                    {errors.nom && <p className={errorClass} role="alert">{errors.nom.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>Email *</label>
                    <input id="email" type="email" placeholder="jean@example.com" className={cn(inputClass, errors.email && 'border-red-400 focus:ring-red-400')} {...register('email')} />
                    {errors.email && <p className={errorClass} role="alert">{errors.email.message}</p>}
                  </div>
                </div>

                {/* Téléphone + Entreprise */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="telephone" className={labelClass}>Téléphone</label>
                    <input id="telephone" type="tel" placeholder="+225 07 00 00 00 00" className={inputClass} {...register('telephone')} />
                  </div>
                  <div>
                    <label htmlFor="entreprise" className={labelClass}>Entreprise</label>
                    <input id="entreprise" type="text" placeholder="Ma société" className={inputClass} {...register('entreprise')} />
                  </div>
                </div>

                {/* Service + Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="service" className={labelClass}>Service souhaité *</label>
                    <select id="service" className={cn(inputClass, errors.service && 'border-red-400 focus:ring-red-400')} {...register('service')}>
                      <option value="">Choisir un service</option>
                      {SERVICES_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                    {errors.service && <p className={errorClass} role="alert">{errors.service.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="budget" className={labelClass}>Budget estimé *</label>
                    <select id="budget" className={cn(inputClass, errors.budget && 'border-red-400 focus:ring-red-400')} {...register('budget')}>
                      <option value="">Choisir un budget</option>
                      {BUDGETS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                    {errors.budget && <p className={errorClass} role="alert">{errors.budget.message}</p>}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className={labelClass}>Description du projet *</label>
                  <textarea id="description" rows={5} placeholder="Décrivez votre projet, vos objectifs et vos attentes..." className={cn(inputClass, 'resize-none', errors.description && 'border-red-400 focus:ring-red-400')} {...register('description')} />
                  {errors.description && <p className={errorClass} role="alert">{errors.description.message}</p>}
                </div>

                {/* Erreur générale */}
                {statut === 'error' && (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 text-sm" role="alert">
                    <AlertCircle size={16} className="shrink-0" />
                    {messageRetour}
                  </div>
                )}

                {/* Bouton */}
                <Button type="submit" variant="primary" size="lg" className="w-full" disabled={statut === 'loading'}>
                  {statut === 'loading' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Envoyer ma demande de devis
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
