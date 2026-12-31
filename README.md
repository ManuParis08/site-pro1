# Massage Tantrique — Site vitrine statique

Site vitrine de massage bien-être conçu avec **Next.js (App Router)**, **TypeScript strict** et **Tailwind CSS v4**, configuré pour un **export statique** prêt à héberger (`out/`), sans dépendance serveur Node.js.

L'architecture est pensée pour rester simple, lisible et directement éditable visuellement (notamment avec des outils de type **Onlook**).

## Prérequis

- **Node.js** 20+ (recommandé : LTS)
- **npm** (inclus avec Node.js)

## Démarrer en local

Installer les dépendances :

```bash
npm install
```

Lancer le serveur de développement :

```bash
npm run dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Générer le site statique

```bash
npm run build
```

La configuration `output: "export"` dans [`next.config.ts`](./next.config.ts) génère automatiquement un dossier statique **`out/`** contenant les fichiers HTML, CSS, JavaScript et images prêts à déployer (Netlify, Vercel, GitHub Pages, Cloudflare Pages, hébergement mutualisé…).

## Vérifications qualité

```bash
npm run typecheck   # Vérification TypeScript stricte
npm run lint        # Vérification ESLint
```

## Structure du projet

```text
├── public/
│   └── images/                # Visuels optimisés utilisés sur le site
├── src/
│   ├── app/
│   │   ├── globals.css        # Tokens CSS & configuration Tailwind v4 (@theme)
│   │   ├── layout.tsx         # Métadonnées FR, polices Google Fonts, accessibilité
│   │   └── page.tsx           # Assemblage lisible des sections de la page
│   ├── components/            # Sections JSX simples et explicites
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── ApprocheSection.tsx
│   │   ├── PrestationsGrid.tsx
│   │   ├── DeroulementSection.tsx
│   │   ├── TarifsSection.tsx
│   │   ├── FaqSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   └── data/
│       └── massages.ts        # Données typées (prestations, tarifs, FAQ, contact)
├── next.config.ts             # Export statique (output: "export")
└── tsconfig.json              # Configuration TypeScript stricte
```

## Modifier les contenus et le design

- **Textes, prestations, tarifs, durées, FAQ et coordonnées** : modifiez uniquement [`src/data/massages.ts`](./src/data/massages.ts).
- **Couleurs et typographies** : ajustez les variables dans [`src/app/globals.css`](./src/app/globals.css) sous `@theme`.
- **Images** : remplacez les fichiers dans `public/images/` (les chemins sont référencés dans `src/data/massages.ts`).
- **Édition visuelle (Onlook)** : chaque section dans `src/components/` utilise du JSX direct et des classes Tailwind CSS standards, sans wrappers opaques ni styles inline dynamiques.

> Note : Le tarif du **Massage Cachemirien** est actuellement affiché comme « Sur demande » dans `src/data/massages.ts` afin de pouvoir renseigner facilement votre montant et la durée exacte.
