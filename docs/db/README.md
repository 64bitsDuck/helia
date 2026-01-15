# 🗄️ Documentation Base de Données - Helia
Ce document décrit l'architecture de la base de données relationnelle Helia (MySQL/MariaDB). Cette base gère les utilisateurs, l'authentification, les abonnements (SaaS) et l'historique de facturation.

# 📋 Vue d'ensemble

- Système : MySQL / MariaDB (InnoDB)
- Encodage : utf8mb4_unicode_ci
- Type de dates : DATETIME (évite le bug Year 2038 des TIMESTAMP)
- Logique clé :

  - Gestion automatique de l'historique d'abonnement via Triggers
  - Attribution automatique d'un plan "Gratuit" à l'inscription
  - Conformité RGPD (Anonymisation et Soft Delete)
  - Système de rôles et permissions (Many-to-Many)
  - Nettoyage automatique des tokens expirés (Event Scheduler)
---

# 🔗 Schéma Relationnel (ERD)

![image](./Helia_Diagram.jpeg)

---

# 📂 Détail des Tables

1. `users`

Table centrale des utilisateurs.

- **Soft Delete** : L'utilisateur n'est pas supprimé physiquement pour préserver l'historique comptable, mais anonymisé via `proc_archive_user`
- **Contrainte UNIQUE composite** : `UNIQUE(email, deleted_at)` permet la réutilisation d'un email après suppression d'un compte
- **Contraintes** : Prénom/Nom non vides (CHECK LENGTH > 0)

2. `tokens`

Jetons de sécurité temporaires (Activation de compte, Reset mot de passe, Auth API).

**Sécurité & Algorithme de Hachage :**

Le système utilise SHA-256 pour hasher les tokens avant stockage.

1. **Création** : Le backend génère un token plaintext (Base32) et stocke son hash SHA-256
2. **Envoi** : Le plaintext est envoyé à l'utilisateur (email, SMS, etc.)
3. **Validation** : Le backend hashe le token reçu et le compare avec la base
4. **Expiration** : Les tokens expirés sont nettoyés automatiquement (Event quotidien)

**Nettoyage automatique :**

- Event `evt_cleanup_expired_tokens` : Supprime les tokens expirés tous les jours
- Procédure `proc_cleanup_tokens()` : Peut être appelée manuellement

3. `roles` et `user_roles`

Système de gestion des permissions (Many-to-Many).

4. `plans`

Catalogue des offres disponibles.

- **Prix** : Stocké en entier (centimes) pour éviter les erreurs d'arrondi flottant (ex: 999 = 9.99€).

- **Intervalle** : Définit la récurrence (ex: 1 month, 1 year).

5. `subscriptions`

État actuel de l'abonnement d'un utilisateur.

- **Relation** : One-to-One avec users. Un utilisateur ne peut avoir qu'un seul abonnement actif à la fois.

- **Logique** : Contient les dates de début/fin de période et le statut (active, cancelled, past_due, trialing).

6. `subscription_history`

Journal immuable (Log) de tous les événements liés à la facturation.

- **Remplissage** : 100% automatisé via des Triggers (voir section Automatisation).

- **Usage** : Permet de générer des factures ou de voir l'évolution d'un client (Upgrade/Downgrade).

---

# ⚙️ Procédures Stockées (API SQL)

Ces procédures doivent être appelées par le Backend pour garantir l'intégrité des données.

**Gestion des Abonnements**

`proc_subscribe_user(user_id, plan_id, status, start, end)`

Logique d'UPSERT (Update or Insert).

- Si l'utilisateur a déjà une ligne dans subscriptions, elle est mise à jour (changement de plan, renouvellement).

- Sinon, une nouvelle ligne est créée.

`proc_cancel_subscription(user_id)`

- Ne supprime pas la ligne.

- Désactive le renouvellement automatique (auto_renew = FALSE).

- Marque l'abonnement pour arrêt à la fin de la période (cancel_at_period_end = TRUE).

**Maintenance & RGPD**

`proc_archive_user(user_id)`

Suppression logique d'un utilisateur (RGPD).

1. Passe l'abonnement en statut cancelled.
2. Anonymise les données personnelles :
    - Email devient : `deleted_[ID]_[UUID]@deleted.local`
    - Nom/Prénom deviennent : "Deleted User"
    - Mot de passe effacé.
3. Remplit deleted_at.

`proc_cleanup_tokens()`

- Supprime physiquement tous les tokens dont la date d'expiration est passée.
- Conseil : À exécuter via un CRON ou un MySQL Event quotidien.

---

# ⚡ Automatisation (Triggers)

La base de données réagit automatiquement à certains événements pour garantir la cohérence des données sans intervention du code Backend.

| Trigger | Table Cible | Action | Description |
|---------|--------------|--------|-------------|
| `trg_user_ai` | `users` | AFTER INSERT | Crée automatiquement une souscription au plan Free (ID 1) dès qu'un utilisateur s'inscrit. |
| `trg_subscription_ai` | `subscriptions` | AFTER INSERT | Ajoute une ligne dans `subscription_history` lors de la création initiale de l'abonnement. |
| `trg_subscription_au` | `subscriptions` | AFTER UPDATE | Détecte les changements et ajoute une ligne dans l'historique : 1. Changement de plan (`plan_change`) 2. Renouvellement de date (`renewal`) 3. Annulation (`cancellation_scheduled`) |

# 🧪 Données de Test (Seeding)

```sql
-- ==========================================
-- 2. ACTE I : ALICE (L'Hésitante)
-- ==========================================
-- Alice s'inscrit. Le Trigger lui donne le plan Free (ID 1) automatiquement.
INSERT INTO `users` (`firstname`, `lastname`, `email`, `password`) 
VALUES ('Alice', 'Wonder', 'alice@test.com', 'pass123');
SET @alice_id = LAST_INSERT_ID(); -- On mémorise ID 1

-- 10 jours plus tard, Alice adore l'app et passe au Premium Mensuel (ID 2).
-- La procédure fait un UPDATE car elle a déjà le plan Free.
CALL proc_subscribe_user(@alice_id, 2, 'active', NOW(), DATE_ADD(NOW(), INTERVAL 1 MONTH));


-- ==========================================
-- 3. ACTE II : BOB (L'Investisseur)
-- ==========================================
-- Bob s'inscrit. (Il reçoit le Free en background via trigger)
INSERT INTO `users` (`firstname`, `lastname`, `email`, `password`) 
VALUES ('Bob', 'Builder', 'bob@test.com', 'pass456');
SET @bob_id = LAST_INSERT_ID(); -- On mémorise ID 2

-- Bob paie IMMÉDIATEMENT pour un an (Plan ID 3).
CALL proc_subscribe_user(@bob_id, 3, 'active', NOW(), DATE_ADD(NOW(), INTERVAL 1 YEAR));


-- ==========================================
-- 4. ACTE III : CHARLIE (L'Indécis)
-- ==========================================
-- Charlie s'inscrit.
INSERT INTO `users` (`firstname`, `lastname`, `email`, `password`) 
VALUES ('Charlie', 'Chocolate', 'charlie@test.com', 'pass789');
SET @charlie_id = LAST_INSERT_ID(); -- On mémorise ID 3

-- Il prend un mois de Premium (ID 2).
CALL proc_subscribe_user(@charlie_id, 2, 'active', NOW(), DATE_ADD(NOW(), INTERVAL 1 MONTH));

-- Mais le lendemain, il annule le renouvellement (Soft Cancel).
CALL proc_cancel_subscription(@charlie_id);

-- Une semaine plus tard, il est en colère et demande la suppression de son compte (Soft Delete / RGPD).
CALL proc_archive_user(@charlie_id);
```