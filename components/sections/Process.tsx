'use client'

import { motion } from 'framer-motion'
import { Search, Paintbrush, Code, Rocket } from 'lucide-react'
import { staggerContainer, staggerItem } from '@/components/animations/variants'

const ETAPES = [
  {
    numero: '01',
    titre: 'Découverte',
    description: 'Nous analysons vos besoins, vos objectifs et votre contexte pour poser des bases solides.',
    Icone: Search,
    couleur: 'from-blue-500 to-cyan-500',
  },
  {
    numero: '02',
    titre: 'Conception',
    description: 'Maquettes, architecture et design system — tout est validé avant de coder une seule ligne.',
    Icone: Paintbrush,
    couleur: 'from-violet-500 to-purple-600',
  },
  {
    numero: '03',
    titre: 'Développement',
    description: 'Développement agile avec revues régulières, tests et intégration continue pour la qualité.',
    Icone: Code,
    couleur: 'from-emerald-500 to-teal-600',
  },
  {
    numero: '04',
    titre: 'Livraison',
    description: 'Déploiement, formation et support — nous vous accompagnons au-delà de la mise en ligne.',
    Icone: Rocket,
    couleur: 'from-orange-500 to-amber-500',
  },
]

/**
 * Section Processus — timeline 4 étapes
 */
export function Process() {
  return (
    <section className="py-24 bg-white dark:bg-[#0A0A0F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20 mb-4">
            Notre méthode
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Comment on{' '}
            <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">
              travaille
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Un processus structuré en 4 étapes pour garantir la réussite de chaque projet.
          </p>
        </motion.div>

        {/* Étapes */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative"
        >
          {/* Ligne de connexion desktop */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-blue-500/50 via-violet-500/50 to-orange-500/50" />

          {ETAPES.map(({ numero, titre, description, Icone, couleur }) => (
            <motion.div
              key={numero}
              variants={staggerItem}
              className="relative flex flex-col items-center text-center"
            >
              {/* Icône avec numéro */}
              <div className="relative mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${couleur} flex items-center justify-center shadow-xl relative z-10`}>
                  <Icone size={26} className="text-white" />
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-black flex items-center justify-center border-2 border-white dark:border-gray-900 z-20">
                  {numero.slice(1)}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{titre}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
