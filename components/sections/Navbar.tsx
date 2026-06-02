'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap } from 'lucide-react'
import Link from 'next/link'
import { ThemeToggle } from '@/components/theme/ThemeToggle'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const NAV_LIENS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Services', href: '#services' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
]

/**
 * Navbar sticky avec menu hamburger mobile, bascule thème et CTA
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOuvert, setMenuOuvert] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const fermerMenu = () => setMenuOuvert(false)

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/90 dark:bg-gray-950/90 backdrop-blur-xl border-b border-gray-200/50 dark:border-white/10 shadow-lg dark:shadow-none'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="#accueil" className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Zap size={18} className="text-white" />
              </div>
              <span className="text-xl font-black tracking-tight text-gray-900 dark:text-white">
                Axion<span className="text-blue-500">dev</span>
              </span>
            </Link>

            {/* Navigation desktop */}
            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LIENS.map((lien) => (
                <Link
                  key={lien.href}
                  href={lien.href}
                  className="text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                >
                  {lien.label}
                </Link>
              ))}
            </nav>

            {/* Actions droite */}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link href="#contact" className="hidden sm:block">
                <Button size="sm" variant="primary">
                  Demander un devis
                </Button>
              </Link>
              {/* Hamburger mobile */}
              <button
                onClick={() => setMenuOuvert(!menuOuvert)}
                aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {menuOuvert ? (
                    <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <X size={20} />
                    </motion.span>
                  ) : (
                    <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                      <Menu size={20} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Menu mobile overlay */}
      <AnimatePresence>
        {menuOuvert && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={fermerMenu}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-40 w-80 max-w-[85vw] bg-white dark:bg-gray-950 border-l border-gray-200 dark:border-white/10 lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-white/10">
                <span className="text-lg font-black text-gray-900 dark:text-white">
                  Axion<span className="text-blue-500">dev</span>
                </span>
                <button onClick={fermerMenu} aria-label="Fermer le menu" className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                  <X size={18} />
                </button>
              </div>
              <nav className="flex-1 p-6 flex flex-col gap-2">
                {NAV_LIENS.map((lien) => (
                  <Link
                    key={lien.href}
                    href={lien.href}
                    onClick={fermerMenu}
                    className="px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-500/10 dark:hover:text-blue-400 font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    {lien.label}
                  </Link>
                ))}
              </nav>
              <div className="p-6 border-t border-gray-100 dark:border-white/10">
                <Link href="#contact" onClick={fermerMenu}>
                  <Button size="md" variant="primary" className="w-full">
                    Demander un devis
                  </Button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
