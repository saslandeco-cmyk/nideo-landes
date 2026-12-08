# Nidéo Landes — marketplace de locations

Socle de développement Next.js App Router, PostgreSQL/Prisma et Supabase. Le paiement des réservations se fait par chèque.

## Inclus
- Vitrine responsive et identité provisoire Nidéo Landes.
- Recherche par ville et capacité, fiches logement.
- Modèles de données voyageurs, propriétaires, logements, images et réservations.
- Parcours de réservation avec instructions de paiement par chèque.
- Données de démonstration.

## Installation
1. Installer Node.js LTS (20.9 ou supérieur) et ouvrir ce dossier dans VS Code.
2. `npm install`
3. Copier `.env.example` vers `.env.local` et renseigner PostgreSQL et Supabase.
4. `npx prisma generate`
5. `npx prisma migrate dev --name init`
6. `npm run db:seed`
7. `npm run dev`, puis ouvrir http://localhost:3000.

## À configurer
- Créer un projet Supabase et une base PostgreSQL.
- Définir `PLATFORM_FEE_BPS=1000` pour une commission de 10 % (à valider contractuellement).
- Définir l'adresse d'envoi des chèques et le processus de confirmation manuelle des réservations à réception du chèque.

## Avertissement de production
Ce dépôt est un socle MVP, non une plateforme prête à accepter des réservations payantes. Il reste à développer l'interface d'authentification, les espaces propriétaire et admin, la création/édition d'annonces, le calendrier, les tarifs saisonniers, le moteur complet de réservation, les annulations/remboursements, les emails, les avis, les tests et les pages légales. Le contrôle anti-chevauchement doit être renforcé par une contrainte PostgreSQL d'exclusion ou un mécanisme de verrouillage transactionnel pour éviter les doubles réservations simultanées. Ne pas activer les paiements réels avant audit sécurité, juridique et tests complets.
