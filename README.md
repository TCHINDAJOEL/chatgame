# EventFlow - Plateforme de Gestion d'Événements

![EventFlow](https://img.shields.io/badge/Stack-Nuxt%20%2B%20Adonis%20%2B%20Capacitor-blue)
![License](https://img.shields.io/badge/License-MIT-green)

EventFlow est une plateforme moderne de gestion d'événements et de billetterie en ligne, construite avec les dernières technologies web et mobile.

## 🚀 Stack Technique

- **Frontend**: NuxtJS 3 (Vue 3, TypeScript, TailwindCSS)
- **Backend**: AdonisJS 6 (TypeScript, Node.js)
- **Base de données**: PostgreSQL 16
- **Mobile**: CapacitorJS (iOS & Android)
- **Paiements**: Flutterwave, CinetPay
- **Dev Environment**: Docker Dev Container
- **Database UI**: pgAdmin 4

## ✨ Fonctionnalités

### Pour les Organisateurs
- ✅ Création et gestion d'événements
- ✅ Gestion des types de billets et tarification flexible
- ✅ Champs personnalisés pour les formulaires d'inscription
- ✅ Scan de QR codes pour la validation des billets
- ✅ Tableau de bord avec statistiques détaillées
- ✅ Export des données vers Google Sheets
- ✅ Événements publics et privés avec liens sécurisés

### Pour les Participants
- ✅ Découverte et recherche d'événements
- ✅ Réservation de billets en ligne
- ✅ Paiement mobile (MTN Mobile Money, Orange Money)
- ✅ Paiement par carte bancaire
- ✅ Billets électroniques avec QR code
- ✅ Gestion de profil utilisateur
- ✅ Application mobile native (iOS & Android)

## 📋 Prérequis

- Docker Desktop (avec Dev Containers)
- VS Code avec l'extension Dev Containers
- Git
- Node.js 20+ (pour développement local sans Docker)

## 🛠️ Installation

### Option 1: Avec Dev Container (Recommandé)

1. **Cloner le repository**
   \`\`\`bash
   git clone <repository-url>
   cd chatgame
   \`\`\`

2. **Ouvrir dans VS Code**
   \`\`\`bash
   code .
   \`\`\`

3. **Ouvrir dans le Dev Container**
   - Appuyez sur \`F1\` ou \`Ctrl+Shift+P\`
   - Sélectionnez: "Dev Containers: Reopen in Container"
   - Attendez que le container soit construit (première fois uniquement)

4. **Installer les dépendances**
   \`\`\`bash
   npm run install:all
   \`\`\`

5. **Configurer la base de données**
   \`\`\`bash
   npm run db:migrate
   npm run db:seed
   \`\`\`

6. **Démarrer l'application**
   \`\`\`bash
   npm run dev
   \`\`\`

## 🌐 Accès aux Services

Une fois l'application démarrée, vous pouvez accéder aux services suivants:

- **Frontend (Nuxt)**: http://localhost:3000
- **Backend API (Adonis)**: http://localhost:3333
- **API Health Check**: http://localhost:3333/health
- **pgAdmin**: http://localhost:5050
  - Email: \`admin@chatgame.local\`
  - Password: \`admin\`

## 📦 Scripts Disponibles

\`\`\`bash
# Développement
npm run dev                 # Démarre frontend + backend en parallèle
npm run dev:frontend        # Démarre uniquement le frontend
npm run dev:backend         # Démarre uniquement le backend

# Installation
npm run install:all         # Installe toutes les dépendances

# Base de données
npm run db:migrate          # Exécute les migrations
npm run db:seed             # Remplit la base avec des données de test
npm run db:reset            # Réinitialise la base

# Capacitor (Mobile)
npm run cap:sync            # Synchronise le code web
npm run cap:open:android    # Ouvre Android Studio
npm run cap:open:ios        # Ouvre Xcode
\`\`\`

## 👥 Comptes de Test

Après avoir exécuté les seeders, vous pouvez utiliser ces comptes:

- **Admin**: admin@events.local / password123
- **Organisateur**: organizer@events.local / password123
- **Participant**: attendee@events.local / password123

## 📱 Développement Mobile

1. Build le frontend: \`npm run build:frontend\`
2. Synchroniser: \`npm run cap:sync\`
3. Ouvrir l'IDE: \`npm run cap:open:android\` ou \`npm run cap:open:ios\`

## 📄 License

MIT License

---

Développé avec ❤️ pour EventFlow
