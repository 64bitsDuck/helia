# Hélia - Plateforme Intergénérationnelle

Projet SAE S3 (BUT Informatique) combinant R3.01, R3.07 et R3.10.

## Architecture du Projet

```
helia/
├── frontend/           # PWA React + TypeScript
│   ├── components/     # Composants UI réutilisables (Atom/Molecule)
│   ├── pages/          # Pages de l'application
│   └── service-worker.js # Stratégie de cache
├── backend/            # API REST (Node/Express - Structure préparée)
│   ├── models/         # DTOs alignés sur la DB R3.07
│   └── routes/         # Points d'entrée API
|   └── controllers/    # Logique métier
├── database/           # Documentation R3.07 (Structure imposée)
└── docs/               # Documentation générale
```

## Comment lancer le projet

Ce projet est conçu comme un **frontend React** fonctionnel simulant une connexion backend.

### Pré-requis
- Node.js 18+
- npm ou yarn

### Installation et Démarrage

1.  **Lancer le frontend** :
    Il est nécessaire de se placer dans le dossier `frontend` (ici à la racine).
    ```bash
    npm install
    npm run dev
    ```

2.  **Accès** :
    Ouvrez `http://localhost:5173` dans votre navigateur.

## Stratégie Git

- **Main** : Code de production stable.
- **Develop** : Branche d'intégration.
- **Feature/xyz** : Développement de fonctionnalités spécifiques (ex: `feature/auth-screen`).
- **Commit convention** : `type: message` (ex: `feat: ajout du hero header`).

## UI/UX & Accessibilité

- Palette de couleurs chaudes et rassurantes.
- Conformité WCAG pour les contrastes.
- Micro-interactions pour guider l'utilisateur sans le perdre.

## Base de Données

La structure SQL est définie dans le dossier `/database`. Aucune connexion réelle n'est établie dans ce démonstrateur pour l'instant, mais les modèles Backend (`backend/models/`) reflètent fidèlement le schéma imposé (Soft Delete, Table Users, etc.).