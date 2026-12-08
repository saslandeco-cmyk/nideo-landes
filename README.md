# Nidéo Landes — marketplace de locations

Socle de développement Next.js App Router, PostgreSQL/Prisma, Supabase et Stripe Connect.

## Inclus
- Vitrine responsive et identité provisoire Nidéo Landes.
- Recherche par ville et capacité, fiches logement.
- Modèles de données voyageurs, propriétaires, logements, images, réservations et comptes Stripe.
- Début d'intégration Stripe Connect Express et webhook de confirmation/expiration.
- Données de démonstration.

## Installation
1. Installer Node.js LTS (20.9 ou supérieur) et ouvrir ce dossier dans VS Code.
2. `npm install`
3. Copier `.env.example` vers `.env.local` et renseigner PostgreSQL, Supabase et Stripe.
4. `npx prisma generate`
5. `npx prisma migrate dev --name init`
6. `npm run db:seed`
7. `npm run dev`, puis ouvrir http://localhost:3000.

## À configurer
- Créer un projet Supabase et une base PostgreSQL.
- Activer Stripe Connect France et commencer avec les clés de test.
- Définir `PLATFORM_FEE_BPS=1000` pour une commission de 10 % (à valider contractuellement).
- Configurer le webhook `/api/stripe/webhook` avec `checkout.session.completed` et `checkout.session.expired`.

## Avertissement de production
Ce dépôt est un socle MVP, non une plateforme prête à accepter des réservations payantes. Il reste à développer l'interface d'authentification, les espaces propriétaire et admin, la création/édition d'annonces, le calendrier, les tarifs saisonniers, le moteur complet de réservation, les annulations/remboursements, les emails, les avis, les tests et les pages légales. Le contrôle anti-chevauchement doit être renforcé par une contrainte PostgreSQL d'exclusion ou un mécanisme de verrouillage transactionnel pour éviter les doubles réservations simultanées. Ne pas activer les paiements réels avant audit sécurité, juridique et tests complets.
