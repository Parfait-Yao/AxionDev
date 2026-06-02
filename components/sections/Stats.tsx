'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Briefcase, Users, Clock, Star } from 'lucide-react'
import { staggerContainer, staggerItem } from '@/components/animations/variants'

const STATS = [
  { valeur: 50, suffixe: '+', label: 'Projets réalisés', Icone: Briefcase, couleur: 'text-blue-500' },
  { valeur: 30, suffixe: '+', label: 'Clients satisfaits', Icone: Users, couleur: 'text-violet-500' },
  { valeur: 5, suffixe: ' ans', label: "D'expérience", Icone: Clock, couleur: 'text-emerald-500' },
  { valeur: 100, suffixe: '%', label: 'Taux de satisfaction', Icone: Star, couleur: 'text-amber-500' },
]

interface CounterProps {
  valeur: number
  suffixe: string
  shouldReduce: boolean
}

function Counter({ valeur, suffixe, shouldReduce }: CounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    if (!inView || shouldReduce) {
      setCount(valeur)
      return
    }
    let start = 0
    const duration = 1800
    const step = (valeur / duration) * 16
    const timer = setInterval(() => {
      start += step
      if (start >= valeur) {
        setCount(valeur)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, valeur, shouldReduce])

  return (
    <span ref={ref}>
      {count}{suffixe}
    </span>
  )
}

/**
 * Section Stats — 4 compteurs animés
 */
export function Stats() {
  const shouldReduce = useReducedMotion() ?? false

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-violet-700 dark:from-blue-900/80 dark:to-violet-900/80 relative overflow-hidden">
      {/* Fond décoratif */}
      <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {STATS.map(({ valeur, suffixe, label, Icone, couleur }) => (
            <motion.div
              key={label}
              variants={staggerItem}
              className="text-center"
            >
              <div className="flex justify-center mb-3">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
                  <Icone size={22} className="text-white" />
                </div>
              </div>
              <div className={`text-4xl sm:text-5xl font-black text-white mb-2`}>
                <Counter valeur={valeur} suffixe={suffixe} shouldReduce={shouldReduce} />
              </div>
              <p className="text-white/80 font-medium text-sm sm:text-base">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
