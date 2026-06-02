'use client'

import { motion } from 'framer-motion'
import { Globe, AppWindow, ShoppingCart, Package, Settings, Code } from 'lucide-react'
import { staggerContainer, staggerItem } from '@/components/animations/variants'

const SERVICES = [
  {
    id: 'site-vitrine',
    titre: 'Site Vitrine',
    description: 'Sites web modernes, rapides et optimisés SEO pour mettre en valeur votre activité et attirer de nouveaux clients.',
    Icone: Globe,
    couleur: 'from-blue-500 to-cyan-500',
    glow: 'group-hover:shadow-blue-500/25',
  },
  {
    id: 'app-web',
    titre: 'Application Web',
    description: 'Applications web performantes et intuitives, conçues sur mesure pour répondre à vos besoins métier spécifiques.',
    Icone: AppWindow,
    couleur: 'from-violet-500 to-purple-600',
    glow: 'group-hover:shadow-violet-500/25',
  },
  {
    id: 'e-commerce',
    titre: 'E-Commerce',
    description: 'Boutiques en ligne complètes avec paiement sécurisé, gestion des stocks et expérience d\'achat optimisée.',
    Icone: ShoppingCart,
    couleur: 'from-emerald-500 to-teal-600',
    glow: 'group-hover:shadow-emerald-500/25',
  },
  {
    id: 'logiciel',
    titre: 'Logiciel de Gestion',
    description: 'Logiciels de gestion de stock sur mesure pour suivre vos inventaires, commandes et flux en temps réel.',
    Icone: Package,
    couleur: 'from-orange-500 to-amber-500',
    glow: 'group-hover:shadow-orange-500/25',
  },
  {
    id: 'back-office',
    titre: 'Système Back-Office',
    description: 'Interfaces d\'administration puissantes pour gérer vos données, utilisateurs et processus métier efficacement.',
    Icone: Settings,
    couleur: 'from-pink-500 to-rose-600',
    glow: 'group-hover:shadow-pink-500/25',
  },
  {
    id: 'sur-mesure',
    titre: 'Développement Sur Mesure',
    description: 'Tout projet numérique personnalisé selon vos besoins uniques — intégrations, APIs, automatisations et plus.',
    Icone: Code,
    couleur: 'from-indigo-500 to-blue-600',
    glow: 'group-hover:shadow-indigo-500/25',
  },
]

/**
 * Section Services — grille de 6 cartes glassmorphism
 */
export function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-[#0F0F1A] relative overflow-hidden">
      {/* Fond décoratif */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 mb-4">
            Nos expertises
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Des solutions pour chaque{' '}
            <span className="bg-gradient-to-r from-blue-500 to-violet-600 bg-clip-text text-transparent">
              besoin digital
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            De la conception au déploiement, nous couvrons l&apos;ensemble du spectre du développement numérique.
          </p>
        </motion.div>

        {/* Grille de services */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service) => {
            const { Icone } = service
            return (
              <motion.div
                key={service.id}
                variants={staggerItem}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className={`group p-6 rounded-2xl cursor-default
                  bg-white dark:bg-white/5
                  border border-gray-200 dark:border-white/10
                  hover:border-blue-300 dark:hover:border-white/20
                  shadow-sm hover:shadow-xl ${service.glow}
                  transition-all duration-300`}
              >
                {/* Icône */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.couleur} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icone size={22} className="text-white" />
                </div>
                {/* Titre */}
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {service.titre}
                </h3>
                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
    </section>
  )
}
