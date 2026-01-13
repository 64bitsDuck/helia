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
│   └── controllers/    # Logique métier
│   └── lib/            # Utilitaires
├── database/           # Documentation R3.07 (Structure imposée)
└── prisma/             # Modèles Prisma pour la DB
└── docs/               # Documentation générale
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

## Gestion de la Base de Données avec Prisma

Le projet utilise Prisma comme ORM pour faciliter les interactions avec la base de données et garantir le typage des données.

1. **Configuration Initiale**

Avant toute commande, assurez-vous que le fichier `.env` est présent à la racine du projet avec la variable de connexion correcte :

```bash
DATABASE_URL="mysql://user:password@localhost:3306/db_name"
```

2. **Commandes Essentielles**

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

3. **Commandes Utiles (Cas spécifiques)**

**Remise à zéro (Reset)** : Si votre base de données locale est cassée ou incohérente, cette commande supprime tout, recrée la base et rejoue toutes les migrations depuis le début. Attention, toutes les données locales seront perdues.

```bash
npx prisma migrate reset
```

**Résumé :**

Voici la marche à suivre pour un nouvel arrivant sur le projet qui vient de cloner le repo :

1. **Installation** : npm install
2. **Env** : Configurer le fichier `.env` avec les accès DB locaux.
3. **Construction de la DB** : Lancer la commande suivante pour executer toutes les migrations existantes et créer les tables :
    ```bash
    npx prisma migrate deploy
    ```
4. **Prêt** : Le client est généré, la DB est prête.
