# Collector.shop - Front-end

Application web front-end pour la marketplace d'objets de collection Collector.shop.

## 🎯 Fonctionnalités

### Interface Publique
- 📦 **Catalogue des annonces** : Parcourir les annonces approuvées avec filtres et recherche
- 🔍 **Recherche et filtres** : Recherche textuelle, filtrage par catégorie, tri par prix/date
- 📄 **Détail d'annonce** : Galerie photo, description complète, informations vendeur
- 🔐 **Authentification** : Connexion et inscription

### Interface Vendeur
- 📝 **Mes annonces** : Gestion complète des annonces (PENDING/APPROVED/REJECTED)
- ➕ **Créer une annonce** : Formulaire avec validation et upload de photos (drag & drop)
- ✏️ **Modifier une annonce** : Modification des annonces PENDING uniquement
- 🗑️ **Supprimer une annonce** : Suppression des annonces PENDING
- ⚠️ **Motifs de rejet** : Affichage des raisons de rejet par les modérateurs

### Dashboard Admin
- 🛡️ **File de modération** : Liste des annonces PENDING à approuver/rejeter
- ✅ **Approuver/Rejeter** : Actions de modération avec motif obligatoire pour les rejets
- 📊 **Historique** : Logs complets de toutes les actions de modération
- 🏷️ **Gestion des catégories** : CRUD complet avec validation (impossible de supprimer si annonces liées)

## 🛠️ Technologies Utilisées

- **React 19** + **TypeScript**
- **Vite** (build tool)
- **React Router v7** (routing avec routes protégées)
- **Zustand** (gestion d'état)
- **shadcn/ui** (composants UI)
- **Tailwind CSS v4** (styling)
- **react-hook-form** + **Zod** (formulaires et validation)
- **TanStack Table** (tableaux de données)
- **Sonner** (notifications toast)
- **Lucide React** (icônes)

## 📁 Structure du Projet

```
src/
├── components/
│   ├── ui/                 # Composants shadcn/ui
│   ├── layout/             # Layouts (Header, Sidebar, etc.)
│   ├── listings/           # Composants liés aux annonces
│   ├── categories/         # Composants liés aux catégories
│   └── moderation/         # Composants liés à la modération
├── pages/
│   ├── public/             # Pages publiques
│   ├── seller/             # Pages vendeur
│   └── admin/              # Pages admin
├── stores/                 # Stores Zustand
├── hooks/                  # Custom React hooks
├── lib/
│   ├── types/              # Types TypeScript
│   ├── mock-data/          # Données mockées
│   └── utils.ts            # Fonctions utilitaires
└── App.tsx                 # Configuration du router
```

## 🚀 Installation et Démarrage

### Prérequis
- Node.js 18+
- pnpm (recommandé)

### Installation

```bash
# Installer les dépendances
pnpm install

# Lancer le serveur de développement
pnpm dev

# Build pour la production
pnpm build

# Preview du build de production
pnpm preview
```

L'application sera accessible sur `http://localhost:5173`

## 🔑 Comptes de Test

L'application utilise des données mockées avec 3 comptes de test :

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| **Admin** | admin@collector.shop | password123 |
| **Vendeur** | seller@collector.shop | password123 |
| **Acheteur** | buyer@collector.shop | password123 |

## 📱 Responsive Design

L'application est entièrement responsive avec les breakpoints suivants :
- **Mobile** : 375px+
- **Tablet** : 768px+
- **Desktop** : 1280px+

## 🎨 Thème

L'application utilise un thème personnalisé avec une palette de couleurs cohérente :
- **Primary** : Violet (#8b5cf6)
- **Secondary** : Indigo (#6366f1)
- **Accent** : Orange (#f59e0b)

## 🧪 Données Mockées

Les données sont entièrement mockées et stockées en mémoire (Zustand) avec :
- 4 utilisateurs (1 admin, 2 vendeurs, 1 acheteur)
- 4 catégories (Figurines, Posters, Baskets, Cassettes)
- 10 annonces (5 APPROVED, 3 PENDING, 2 REJECTED)
- Logs de modération
- Images via placeholders (picsum.photos)

## 📝 Validation des Formulaires

Tous les formulaires utilisent **react-hook-form** + **Zod** avec :
- Titre : min 5 caractères
- Description : min 20 caractères
- Prix : > 0
- Catégorie : obligatoire
- Photos : min 1 photo (max 5)

## 🔒 Routes Protégées

Les routes sont protégées par rôle :
- **Public** : `/`, `/listings/:id`, `/login`, `/register`
- **Vendeur** : `/seller/*` (accessible par SELLER et ADMIN)
- **Admin** : `/admin/*` (accessible par ADMIN uniquement)

## 🚧 Limitations (Version Mock)

- Pas d'intégration API backend
- Pas de persistence des données (refresh = reset)
- Upload de photos simulé (pas de stockage réel)
- Pas de pagination côté serveur
- Pas de notifications email

## 📦 Scripts Disponibles

```bash
pnpm dev          # Serveur de développement
pnpm build        # Build de production
pnpm preview      # Preview du build
pnpm lint         # Linter ESLint
```

## 🎯 User Stories Implémentées

### Epic 1 : Catalogue Public
- ✅ US-001 : Voir le catalogue d'annonces approuvées
- ✅ US-002 : Voir le détail d'une annonce
- ✅ US-003 : Rechercher et filtrer les annonces

### Epic 2 : Gestion Annonces Vendeur
- ✅ US-004 : Créer une annonce
- ✅ US-005 : Lister mes annonces
- ✅ US-006 : Modifier une annonce PENDING
- ✅ US-007 : Supprimer une annonce PENDING
- ✅ US-008 : Voir le motif de rejet

### Epic 3 : Authentification
- ✅ US-009 : S'inscrire (mock)
- ✅ US-010 : Se connecter
- ✅ US-011 : Se déconnecter

### Epic 4 : Modération Admin
- ✅ US-012 : Voir la file de modération
- ✅ US-013 : Approuver une annonce
- ✅ US-014 : Rejeter une annonce avec motif
- ✅ US-015 : Voir l'historique de modération

### Epic 5 : Gestion Catégories Admin
- ✅ US-016 : Lister les catégories
- ✅ US-017 : Créer une catégorie
- ✅ US-018 : Modifier une catégorie
- ✅ US-019 : Supprimer une catégorie (si aucune annonce liée)

## 🏗️ Prochaines Étapes (Production)

Pour une version production avec backend :
1. Remplacer les stores Zustand par TanStack Query
2. Intégrer les endpoints API du backend NestJS
3. Implémenter l'upload de photos réel (AWS S3/Cloudinary)
4. Ajouter la pagination côté serveur
5. Implémenter les notifications email
6. Ajouter les tests (Jest, React Testing Library)
7. Optimiser les performances (lazy loading, code splitting)
8. Implémenter le SEO (meta tags, sitemap)
