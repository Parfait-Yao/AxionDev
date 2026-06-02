# Axiondev — Site Vitrine Agence Numérique

Site web complet pour **Axiondev**, une agence professionnelle de services numériques. Construit avec Next.js 15, TypeScript, Tailwind CSS v4, Framer Motion et next-themes.

## 🚀 Lancement rapide

```bash
# 1. Installer les dépendances (pnpm obligatoire)
pnpm install

# 2. Configurer les variables d'environnement
cp .env.local.example .env.local
# Éditer .env.local avec vos credentials SMTP

# 3. Lancer en développement
pnpm dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## ⚙️ Configuration email

Éditer `.env.local` :

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=votre-email@gmail.com
SMTP_PASS=votre-mot-de-passe-application
CONTACT_EMAIL=contact@axiondev.com
```

> Pour Gmail : activer l'authentification à 2 facteurs et générer un "Mot de passe d'application".

## 📦 Stack technique

| Outil | Usage |
|---|---|
| Next.js 15 | Framework (App Router) |
| TypeScript | Typage strict |
| Tailwind CSS v4 | Styles |
| Framer Motion | Animations |
| next-themes | Thème clair/sombre |
| Lucide React | Icônes |
| React Hook Form + Zod | Formulaire + validation |
| Nodemailer | Envoi email |

## 🏗️ Architecture

```
app/
  layout.tsx          # Layout global (fonts, metadata, ThemeProvider)
  page.tsx            # Page principale (composition sections)
  globals.css         # CSS global + variables thème
  api/contact/        # API Route envoi email
components/
  theme/              # ThemeProvider, ThemeToggle
  sections/           # Toutes les sections de la page
  ui/                 # Composants réutilisables (Button, Card, Badge)
  animations/         # Variants Framer Motion
lib/
  utils.ts            # Fonctions utilitaires
  validations.ts      # Schémas Zod
types/
  index.ts            # Types TypeScript globaux
```

## 🛠️ Commandes

```bash
pnpm dev      # Développement (http://localhost:3000)
pnpm build    # Build production
pnpm start    # Serveur production
pnpm lint     # Vérification ESLint
```

## 🌗 Thèmes

Le site supporte les modes **sombre** (défaut) et **clair** via la bascule dans la Navbar. La préférence est persistée en localStorage et respecte `prefers-color-scheme` au premier chargement.

## 📝 Personnalisation

- **Couleurs** : modifier les CSS variables dans `app/globals.css`
- **Contenu** : éditer les données dans chaque fichier de section (`components/sections/`)
- **Email** : configurer `.env.local` avec vos paramètres SMTP
- **SEO** : modifier `metadata` dans `app/layout.tsx`
