'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { staggerContainer, staggerItem } from '@/components/animations/variants'

const CATEGORIES = ['Tous', 'Site Vitrine', 'App Web', 'E-Commerce', 'Logiciel']

const PROJETS = [
  {
    id: '1', titre: 'Boutique Mode Élite', categorie: 'E-Commerce',
    description: 'Plateforme e-commerce complète avec gestion multi-boutiques.',
    technologies: ['Next.js', 'Stripe', 'PostgreSQL'],
    image: 'https://picsum.photos/seed/ecom1/600/400',
    badgeVariant: 'green' as const,
  },
  {
    id: '2', titre: 'StockPro Manager', categorie: 'Logiciel',
    description: 'Logiciel de gestion de stock avec dashboard en temps réel.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    image: 'https://picsum.photos/seed/stock2/600/400',
    badgeVariant: 'orange' as const,
  },
  {
    id: '3', titre: 'Cabinet Juridique Lakoé', categorie: 'Site Vitrine',
    description: 'Site vitrine élégant et professionnel pour cabinet d\'avocats.',
    technologies: ['Next.js', 'Tailwind', 'Sanity'],
    image: 'https://picsum.photos/seed/law3/600/400',
    badgeVariant: 'blue' as const,
  },
  {
    id: '4', titre: 'AgriTrack Dashboard', categorie: 'App Web',
    description: 'Application web de suivi agricole avec analytics avancés.',
    technologies: ['React', 'TypeScript', 'Chart.js'],
    image: 'https://picsum.photos/seed/agri4/600/400',
    badgeVariant: 'violet' as const,
  },
  {
    id: '5', titre: 'RestauRapide', categorie: 'App Web',
    description: 'Système de commande en ligne pour chaîne de restaurants.',
    technologies: ['Next.js', 'Prisma', 'Stripe'],
    image: 'https://picsum.photos/seed/resto5/600/400',
    badgeVariant: 'blue' as const,
  },
  {
    id: '6', titre: 'Agence Voyage Horizons', categorie: 'Site Vitrine',
    description: 'Site vitrine moderne avec moteur de recherche de voyages.',
    technologies: ['Next.js', 'Framer Motion', 'Contentful'],
    image: 'https://picsum.photos/seed/travel6/600/400',
    badgeVariant: 'green' as const,
  },
]

/**
 * Section Portfolio — grille filtrée de projets
 */
export function Portfolio() {
  const [filtre, setFiltre] = useState('Tous')

  const projetsFiltres = filtre === 'Tous'
    ? PROJETS
    : PROJETS.filter((p) => p.categorie === filtre)

  return (
    <section id="portfolio" className="py-24 bg-gray-50 dark:bg-[#0F0F1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Nos{' '}
            <span className="bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">
              réalisations
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Des projets concrets livrés avec soin et ambition.
          </p>
        </motion.div>

        {/* Filtres */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFiltre(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                filtre === cat
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grille */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {projetsFiltres.map((projet) => (
              <motion.div
                key={projet.id}
                layout
                variants={staggerItem}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl overflow-hidden bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-blue-300 dark:hover:border-white/20 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={projet.image}
                    alt={projet.titre}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ExternalLink size={14} className="text-white" />
                    </div>
                  </div>
                </div>
                {/* Contenu */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-gray-900 dark:text-white">{projet.titre}</h3>
                    <Badge variant={projet.badgeVariant}>{projet.categorie}</Badge>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{projet.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {projet.technologies.map((tech) => (
                      <Badge key={tech} variant="gray">{tech}</Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
