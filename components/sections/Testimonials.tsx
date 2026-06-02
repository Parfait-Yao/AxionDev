'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { staggerContainer, staggerItem } from '@/components/animations/variants'

const TEMOIGNAGES = [
  {
    id: '1',
    nom: 'Kouassi Adjoua',
    role: 'Directrice Commerciale',
    entreprise: 'Mode Elite CI',
    texte: 'Axiondev a transformé notre présence en ligne. Notre boutique e-commerce a généré un retour sur investissement en moins de 3 mois. Équipe réactive et code de qualité exceptionnelle.',
    note: 5,
    initiales: 'KA',
    couleur: 'from-pink-500 to-rose-600',
  },
  {
    id: '2',
    nom: 'Traoré Mamadou',
    role: 'CEO',
    entreprise: 'AgriTrack Solutions',
    texte: 'Leur logiciel de gestion a révolutionné notre suivi des stocks. L\'interface est intuitive, les données sont précises et le support post-livraison est excellent. Je recommande vivement.',
    note: 5,
    initiales: 'TM',
    couleur: 'from-emerald-500 to-teal-600',
  },
  {
    id: '3',
    nom: 'Bamba Seydou',
    role: 'Fondateur',
    entreprise: 'Cabinet Lakoé',
    texte: 'Un site vitrine qui reflète parfaitement l\'image professionnelle de notre cabinet. Les délais ont été respectés, le design est impeccable et le SEO fonctionne vraiment.',
    note: 5,
    initiales: 'BS',
    couleur: 'from-blue-500 to-violet-600',
  },
]

/**
 * Section Témoignages — cartes avec notation étoiles
 */
export function Testimonials() {
  return (
    <section className="py-24 bg-white dark:bg-[#0A0A0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 mb-4">
            Témoignages
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Ce que disent{' '}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              nos clients
            </span>
          </h2>
        </motion.div>

        {/* Grille */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {TEMOIGNAGES.map((t) => (
            <motion.div
              key={t.id}
              variants={staggerItem}
              className="p-6 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex flex-col gap-4"
            >
              {/* Étoiles */}
              <div className="flex gap-1">
                {[...Array(t.note)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              {/* Texte */}
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed flex-1">
                &ldquo;{t.texte}&rdquo;
              </p>
              {/* Avatar + info */}
              <div className="flex items-center gap-3 pt-2 border-t border-gray-200 dark:border-white/10">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.couleur} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                  {t.initiales}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{t.nom}</p>
                  <p className="text-gray-500 dark:text-gray-500 text-xs">{t.role} · {t.entreprise}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
