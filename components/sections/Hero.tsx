'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { ArrowDown, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { staggerContainer, staggerItem } from '@/components/animations/variants'

/**
 * Section Hero — titre animé, CTA, fond particules
 */
export function Hero() {
  const shouldReduce = useReducedMotion()

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-[#0A0A0F] pt-20"
    >
      {/* Fond dégradé animé */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 dark:bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/15 dark:bg-violet-500/10 rounded-full blur-3xl" />
        {/* Grille géométrique */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07]"
          style={{
            backgroundImage: `linear-gradient(rgba(59,130,246,1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Particules flottantes */}
      {!shouldReduce && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-blue-400/50 dark:bg-blue-400/40"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.4,
              }}
            />
          ))}
        </div>
      )}

      {/* Contenu */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Badge */}
        <motion.div variants={staggerItem} className="mb-6 flex justify-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-blue-500/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20 dark:border-blue-400/20">
            <Sparkles size={14} />
            Agence digitale nouvelle génération
          </span>
        </motion.div>

        {/* Titre principal */}
        <motion.h1
          variants={staggerItem}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 dark:text-white leading-tight mb-6"
        >
          Nous construisons{' '}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-blue-500 to-violet-600 bg-clip-text text-transparent">
              le digital
            </span>
          </span>{' '}
          de demain
        </motion.h1>

        {/* Sous-titre */}
        <motion.p
          variants={staggerItem}
          className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Axiondev conçoit et développe des expériences numériques exceptionnelles — sites vitrines, applications web, e-commerce, logiciels de gestion et systèmes back-office pour propulser votre activité.
        </motion.p>

        {/* CTA */}
        <motion.div variants={staggerItem} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="#services">
            <Button size="lg" variant="secondary">
              Voir nos services
            </Button>
          </Link>
          <Link href="#contact">
            <Button size="lg" variant="primary">
              Demander un devis gratuit
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Indicateur de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 dark:text-gray-600"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Découvrir</span>
        {!shouldReduce ? (
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={16} />
          </motion.div>
        ) : (
          <ArrowDown size={16} />
        )}
      </motion.div>
    </section>
  )
}
