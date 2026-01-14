# Hélia - Plateforme Intergénérationnelle

Projet SAE S3 (BUT Informatique) combinant R3.01, R3.07 et R3.10.

## Architecture du Projet

```
helia/
├── frontend/             # PWA React + TypeScript
│   ├── components/       # Composants UI réutilisables (Atom/Molecule)
│   ├── context/          # Gestion d'état global (Auth, etc.)
│   ├── pages/            # Pages de l'application
|   ├── public/           # Assets publics (Images)
│   ├── services/         # Appels API (Fetch wrappers)
│   └── service-worker.js # Stratégie de cache PWA
├── backend/              # API REST (Node/Express)
│   ├── controllers/      # Logique métier des endpoints
│   ├── lib/              # Utilitaires (Prisma client, Date helpers)
│   ├── middlewares/      # Auth, Validation, Rôles
│   ├── routes/           # Définition des routes API
│   ├── schemas/          # Validation Zod
|   ├── types/            # Types TypeScript globaux (Express, Auth, API, rôles, etc.)
│   └── services/         # Services métier (Paiement fake, etc.)
├── database/             # Documentation R3.07
├── prisma/               # Schéma et migrations DB
└── docs/                 # Documentation générale
```

## Comment lancer le projet

Ce projet est conçu comme un **frontend React** fonctionnel simulant une connexion backend.

### Pré-requis
- Node.js 20+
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

## 🐳 Développement avec Devcontainer

Pour garantir que tous les développeurs travaillent exactement avec les mêmes versions d'outils (Node, MySQL, extensions VS Code), ce projet est configuré pour **VS Code Devcontainers**.

### Pourquoi l'utiliser ?
- **Zéro installation locale :** Pas besoin d'installer Node ou MySQL sur votre machine hôte.
- **Environnement iso :** Tout tourne dans Docker, n'interfère pas avec vos autres projets.
- **Extensions auto :** Les extensions VS Code recommandées s'installent automatiquement.

### Comment l'utiliser ?
1.  Installez Docker Desktop et l'extension VS Code Dev Containers.
2.  Ouvrez le dossier du projet dans VS Code.
3.  Une notification apparaît en bas à droite : *"Reopen in Container"*. Cliquez dessus.
    - Sinon, faites `F1` -> `Dev Containers: Reopen in Container`.
4.  VS Code va construire l'image et lancer le projet. Une fois terminé, le terminal intégré sera à l'intérieur du conteneur.
5.  Lancez simplement `pnpm dev`.

---

## Stratégie Git & Contribution

Nous suivons une méthodologie stricte pour assurer la qualité du code.

### Branches
- **Main** : Code de production stable. Ne jamais push directement dessus.
- **Develop** : Branche d'intégration principale.
- **Feature/xyz** : Développement de fonctionnalités spécifiques (ex: `feature/auth-screen`).

### Comment contribuer ?

1.  **Créer un ticket** : Vérifiez si la tâche existe dans le backlog, sinon créez une Issue.
2.  **Créer une branche** : 
    ```bash
    git checkout -b feature/ma-nouvelle-feature
    ```
3.  **Coder** : Respectez les conventions de nommage et le typage TypeScript.
4.  **Commit** : Utilisez les "Conventional Commits" :
    - `feat: ajout du hero header`
    - `fix: correction du bug de login`
    - `docs: mise à jour du readme`
    - `style: ajustement css`
    - `refactor: nettoyage du code`
5.  **Merge Request** : Poussez votre branche et ouvrez une merge request vers `develop`.
    - La merge request doit être relue et approuvée par au moins un autre membre de l'équipe.
    - Le pipeline doit passer.

## UI/UX & Accessibilité

- Palette de couleurs chaudes et rassurantes.
- Conformité WCAG pour les contrastes.
- Micro-interactions pour guider l'utilisateur sans le perdre.

## Base de Données & Prisma

Le projet utilise Prisma comme ORM pour faciliter les interactions avec la base de données et garantir le typage des données.

### Configuration Initiale

Avant toute commande, assurez-vous que le fichier `.env` est présent à la racine du projet avec la variable de connexion correcte :

```bash
DATABASE_URL="mysql://user:password@localhost:3306/db_name"
```

### Commandes Essentielles

**Appliquer des changements (Développement)**

Lorsque vous modifiez le fichier `schema.prisma` (ajout d'une table, d'un champ...), lancez cette commande pour créer une nouvelle migration SQL et l'appliquer à votre base locale :

```bash
npx prisma migrate dev --create-only --name nom_explicite_du_changement
# Exemple : npx prisma migrate dev --create-only --name ajout_table_activites
```
*Note : Cette commande régénère automatiquement le client Prisma (prisma generate).*

**Mettre à jour le Client Prisma**

Si vous récupérez du code (`git pull`) contenant des changements de base de données, mettez à jour votre client TypeScript local :

```bash
npx prisma generate
```

### Commandes Utiles (Cas spécifiques)

**Remise à zéro (Reset)** : Si votre base de données locale est cassée ou incohérente, cette commande supprime tout, recrée la base et rejoue toutes les migrations depuis le début. Attention, toutes les données locales seront perdues.

```bash
npx prisma migrate reset
```

### Résumé pour un nouvel arrivant :

1. **Installation** : `npm install`
2. **Env** : Configurer le fichier `.env` avec les accès DB locaux.
3. **Construction de la DB** : Lancer la commande suivante pour executer toutes les migrations existantes et créer les tables :
    ```bash
    npx prisma migrate deploy
    ```
4. **Prêt** : Le client est généré, la DB est prête.