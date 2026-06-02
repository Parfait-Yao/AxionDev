import Link from 'next/link'
import { Zap } from 'lucide-react'
import { FaLinkedinIn, FaGithub, FaXTwitter, FaInstagram } from 'react-icons/fa6'

const LIENS_RAPIDES = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES_LIENS = [
  'Site Vitrine', 'Application Web', 'E-Commerce',
  'Logiciel de Gestion', 'Système Back-Office', 'Sur Mesure',
]

const RESEAUX = [
  { label: 'LinkedIn', Icone: FaLinkedinIn, href: '#' },
  { label: 'GitHub', Icone: FaGithub, href: '#' },
  { label: 'Twitter / X', Icone: FaXTwitter, href: '#' },
  { label: 'Instagram', Icone: FaInstagram, href: '#' },
]

/**
 * Footer — liens, services, réseaux sociaux, copyright
 */
export function Footer() {
  const annee = new Date().getFullYear()

  return (
    <footer className="bg-gray-950 dark:bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo + description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="#accueil" className="flex items-center gap-2 mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg w-fit">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <Zap size={18} className="text-white" />
              </div>
              <span className="text-xl font-black text-white">
                Axion<span className="text-blue-400">dev</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Agence de développement numérique basée à Abidjan. Nous transformons vos idées en solutions digitales performantes.
            </p>
            {/* Réseaux sociaux */}
            <div className="flex gap-3">
              {RESEAUX.map(({ label, Icone, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Icone size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="flex flex-col gap-2">
              {LIENS_RAPIDES.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="text-gray-500 hover:text-blue-400 text-sm transition-colors duration-200 focus:outline-none focus-visible:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="flex flex-col gap-2">
              {SERVICES_LIENS.map((s) => (
                <li key={s}>
                  <Link href="#services" className="text-gray-500 hover:text-blue-400 text-sm transition-colors duration-200 focus:outline-none focus-visible:underline">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-500">
              <li>contact@axiondev.com</li>
              <li>+225 07 00 00 00 00</li>
              <li>Abidjan, Côte d&apos;Ivoire</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © {annee} Axiondev. Tous droits réservés.
          </p>
          <p className="text-gray-700 text-xs">
            Conçu et développé avec ❤️ par Axiondev
          </p>
        </div>
      </div>
    </footer>
  )
}
