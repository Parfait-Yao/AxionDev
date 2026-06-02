'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'

/**
 * Section CTA Final — bannière d'appel à l'action
 */
export function CTA() {
  return (
    <section className="py-24 bg-white dark:bg-[#0A0A0F] relative overflow-hidden">
      {/* Fond dégradé */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-blue-500/20 to-violet-500/20 dark:from-blue-500/10 dark:to-violet-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center p-8 sm:p-12 lg:p-16 rounded-3xl bg-gradient-to-br from-blue-600 to-violet-700 dark:from-blue-800/80 dark:to-violet-900/80 border border-blue-500/30 shadow-2xl shadow-blue-500/20"
        >
          <div className="flex justify-center mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 text-white text-sm font-medium">
              <Sparkles size={14} />
              Consultation gratuite
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Discutons de vos besoins. Notre équipe vous propose une consultation gratuite et un devis personnalisé sous 24h.
          </p>
          <Link href="#contact">
            <Button
              size="lg"
              className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl shadow-black/20 font-bold"
            >
              Demander un devis gratuit
              <ArrowRight size={18} />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
