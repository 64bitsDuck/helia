# Documentation de la Base de Données (Hélia)

⚠️ **Rappel R3.07 :** Pour l'instant, aucune logique SQL n'est implémentée dans le code applicatif. Ce dossier sert de référence autoritaire.

## Structure des Tables

### 1. `users`
Table centrale des utilisateurs.
- **Stratégie de suppression :** Soft Delete.
- **Colonne clé :** `deleted_at` (TIMESTAMP NULL).
- **Règle métier :** Les utilisateurs ne sont jamais physiquement supprimés pour conserver l'historique de facturation (`subscription_history`).
- **Anonymisation :** Sur demande de suppression RGPD, les champs `first_name`, `last_name` et `email` sont obfusqués, mais la ligne reste présente.

### 2. `plans`
Catalogue des offres d'abonnement.
- **Prix :** Stocké en entiers (centimes) pour éviter les erreurs de virgule flottante (ex: 999 pour 9.99€).
- **Intervalle :** 'month' ou 'year'.

### 3. `subscriptions`
État courant de l'abonnement d'un utilisateur.
- **Relation :** 1-1 avec `users`.
- **Contrainte :** Un seul abonnement actif par utilisateur.
- **États :** `active`, `cancelled`, `past_due` (défaut de paiement), `trialing`.

### 4. `subscription_history`
Journal immuable des événements de facturation.
- **Automatisation :** Remplie via des **Triggers SQL** lors des modifications sur la table `subscriptions`.
- **Usage :** Génération des factures PDF et audit.

### 5. `tokens`
Jetons de sécurité temporaires.
- **Stockage :** Hash SHA-256 stocké en `BINARY(32)`.
- **Nettoyage :** Procédure stockée planifiée pour supprimer les tokens expirés.

---

## Logique de Facturation (Conceptuelle)

1. L'API Backend crée une entrée dans `subscriptions`.
2. Le Trigger SQL détecte l'INSERT.
3. Le Trigger copie les détails (prix, date) dans `subscription_history`.
4. Le service de facturation (Cron job) lit `subscription_history` pour émettre les factures.