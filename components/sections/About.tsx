'use client'

import { motion } from 'framer-motion'
import { Lightbulb, ShieldCheck, Zap, Headphones } from 'lucide-react'
import { staggerContainer, staggerItem, slideInLeft, slideInRight } from '@/components/animations/variants'

const VALEURS = [
  { titre: 'Innovation', description: 'Les dernières technologies au service de vos projets.', Icone: Lightbulb, couleur: 'text-blue-500' },
  { titre: 'Qualité', description: 'Code propre, testé et maintenable sur le long terme.', Icone: ShieldCheck, couleur: 'text-emerald-500' },
  { titre: 'Rapidité', description: 'Délais respectés sans sacrifier la qualité de livraison.', Icone: Zap, couleur: 'text-amber-500' },
  { titre: 'Support', description: 'Accompagnement continu bien au-delà de la livraison.', Icone: Headphones, couleur: 'text-violet-500' },
]

/**
 * Section À propos — présentation agence + valeurs
 */
export function About() {
  return (
    <section id="apropos" className="py-24 bg-gray-50 dark:bg-[#0F0F1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Texte */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 mb-4">
              Qui sommes-nous ?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-6">
              Une équipe passionnée par{' '}
              <span className="bg-gradient-to-r from-blue-500 to-violet-600 bg-clip-text text-transparent">
                l&apos;excellence digitale
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6">
              Axiondev est une agence de développement numérique spécialisée dans la création de solutions web sur mesure. Fondée par des développeurs expérimentés, nous mettons notre expertise au service des entreprises qui souhaitent réussir leur transformation digitale.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Nous ne nous contentons pas de livrer du code — nous bâtissons des partenariats durables avec nos clients, en comprenant leurs enjeux métier et en proposant des solutions techniques adaptées à leur croissance.
            </p>
          </motion.div>

          {/* Valeurs */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {VALEURS.map(({ titre, description, Icone, couleur }) => (
                <motion.div
                  key={titre}
                  variants={staggerItem}
                  className="p-5 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-blue-300 dark:hover:border-white/20 transition-colors duration-200"
                >
                  <Icone size={24} className={`${couleur} mb-3`} />
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1">{titre}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
