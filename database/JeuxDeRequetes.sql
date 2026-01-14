-- ============================================================
-- REQUÊTES SQL - BASE DE DONNÉES HELIA
-- Consultations, Agrégations, Jointures, Sous-requêtes
-- ============================================================

USE helia;

-- ============================================================
-- 1) REQUÊTES DE CONSULTATION SIMPLES
-- ============================================================

-- 1.1 Lister tous les utilisateurs actifs (non supprimés)
SELECT id, firstname, lastname, email, created_at
FROM users
WHERE deleted_at IS NULL
ORDER BY created_at DESC;

-- 1.2 Afficher tous les plans disponibles avec leur prix formaté
SELECT 
    id,
    name,
    CONCAT(price / 100, ' €') AS prix_formatte,
    CONCAT(interval_count, ' ', interval_unit, '(s)') AS duree
FROM plans
ORDER BY price;

-- 1.3 Lister les tokens actifs (non expirés)
SELECT 
    t.id,
    u.email,
    t.scope,
    t.expiry,
    TIMESTAMPDIFF(HOUR, NOW(), t.expiry) AS heures_restantes
FROM tokens t
JOIN users u ON t.user_id = u.id
WHERE t.expiry > NOW()
ORDER BY t.expiry;

-- ============================================================
-- 2) JOINTURES MULTIPLES
-- ============================================================

-- 2.1 Vue complète : Utilisateurs avec leurs rôles et abonnements
SELECT 
    u.id,
    CONCAT(u.firstname, ' ', u.lastname) AS nom_complet,
    u.email,
    GROUP_CONCAT(DISTINCT r.name ORDER BY r.name SEPARATOR ', ') AS roles,
    p.name AS plan_actuel,
    s.status AS statut_abonnement,
    s.current_period_end AS fin_periode
FROM users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
LEFT JOIN roles r ON ur.role_id = r.id
LEFT JOIN subscriptions s ON u.id = s.user_id
LEFT JOIN plans p ON s.plan_id = p.id
WHERE u.deleted_at IS NULL
GROUP BY u.id, u.firstname, u.lastname, u.email, p.name, s.status, s.current_period_end
ORDER BY u.id;

-- 2.2 Historique détaillé des abonnements avec informations utilisateur
SELECT 
    sh.id,
    CONCAT(u.firstname, ' ', u.lastname) AS utilisateur,
    p.name AS plan,
    sh.event_type AS type_evenement,
    CONCAT(sh.amount_paid / 100, ' €') AS montant_paye,
    sh.period_start AS debut,
    sh.period_end AS fin,
    sh.created_at AS date_evenement
FROM subscription_history sh
JOIN users u ON sh.user_id = u.id
JOIN plans p ON sh.plan_id = p.id
ORDER BY sh.created_at DESC;

-- ============================================================
-- 3) AGRÉGATIONS ET STATISTIQUES
-- ============================================================

-- 3.1 Statistiques globales de la plateforme
SELECT 
    (SELECT COUNT(*) FROM users WHERE deleted_at IS NULL) AS total_utilisateurs_actifs,
    (SELECT COUNT(*) FROM users WHERE deleted_at IS NOT NULL) AS total_utilisateurs_archives,
    (SELECT COUNT(*) FROM subscriptions WHERE status = 'active') AS abonnements_actifs,
    (SELECT COUNT(*) FROM subscriptions WHERE cancel_at_period_end = TRUE) AS abonnements_a_annuler,
    (SELECT SUM(price) FROM plans p JOIN subscriptions s ON p.id = s.plan_id WHERE s.status = 'active') AS revenus_mensuels_potentiels;

-- 3.2 Répartition des utilisateurs par plan
SELECT 
    p.name AS plan,
    COUNT(s.user_id) AS nombre_abonnes,
    CONCAT(ROUND(COUNT(s.user_id) * 100.0 / (SELECT COUNT(*) FROM subscriptions), 2), '%') AS pourcentage,
    SUM(p.price) / 100 AS revenus_totaux_euros
FROM plans p
LEFT JOIN subscriptions s ON p.id = s.plan_id
GROUP BY p.id, p.name, p.price
ORDER BY nombre_abonnes DESC;

-- 3.3 Nombre d'événements par type dans l'historique
SELECT 
    event_type AS type_evenement,
    COUNT(*) AS nombre_occurrences,
    SUM(amount_paid) / 100 AS total_montants_euros
FROM subscription_history
GROUP BY event_type
ORDER BY nombre_occurrences DESC;

-- 3.4 Statistiques par utilisateur (dépenses totales)
SELECT 
    u.id,
    CONCAT(u.firstname, ' ', u.lastname) AS utilisateur,
    COUNT(sh.id) AS nombre_transactions,
    SUM(sh.amount_paid) / 100 AS total_depense_euros,
    MIN(sh.created_at) AS premiere_transaction,
    MAX(sh.created_at) AS derniere_transaction
FROM users u
JOIN subscription_history sh ON u.id = sh.user_id
WHERE u.deleted_at IS NULL
GROUP BY u.id, u.firstname, u.lastname
ORDER BY total_depense_euros DESC;

-- ============================================================
-- 4) SOUS-REQUÊTES
-- ============================================================

-- 4.1 Utilisateurs ayant dépensé plus que la moyenne
SELECT 
    u.id,
    CONCAT(u.firstname, ' ', u.lastname) AS utilisateur,
    (SELECT SUM(amount_paid) FROM subscription_history WHERE user_id = u.id) / 100 AS total_depense_euros
FROM users u
WHERE (SELECT SUM(amount_paid) FROM subscription_history WHERE user_id = u.id) > 
      (SELECT AVG(total) FROM (SELECT SUM(amount_paid) AS total FROM subscription_history GROUP BY user_id) AS moyennes)
  AND u.deleted_at IS NULL
ORDER BY total_depense_euros DESC;

-- 4.2 Plans les plus populaires (avec plus d'abonnés que la moyenne)
SELECT 
    p.name,
    (SELECT COUNT(*) FROM subscriptions WHERE plan_id = p.id) AS nombre_abonnes
FROM plans p
WHERE (SELECT COUNT(*) FROM subscriptions WHERE plan_id = p.id) > 
      (SELECT AVG(cnt) FROM (SELECT COUNT(*) AS cnt FROM subscriptions GROUP BY plan_id) AS avg_subs)
ORDER BY nombre_abonnes DESC;

-- 4.3 Utilisateurs sans abonnement actif (cas d'erreur potentiel)
SELECT 
    u.id,
    CONCAT(u.firstname, ' ', u.lastname) AS utilisateur,
    u.email
FROM users u
WHERE u.id NOT IN (SELECT user_id FROM subscriptions WHERE status = 'active')
  AND u.deleted_at IS NULL;

-- ============================================================
-- 5) REQUÊTES ANALYTIQUES AVANCÉES
-- ============================================================

-- 5.1 Taux de conversion Gratuit → Premium
SELECT 
    COUNT(DISTINCT CASE WHEN p.name = 'Gratuit' THEN sh.user_id END) AS utilisateurs_gratuits,
    COUNT(DISTINCT CASE WHEN p.name LIKE '%Premium%' THEN sh.user_id END) AS utilisateurs_premium,
    CONCAT(
        ROUND(
            COUNT(DISTINCT CASE WHEN p.name LIKE '%Premium%' THEN sh.user_id END) * 100.0 / 
            COUNT(DISTINCT CASE WHEN p.name = 'Gratuit' THEN sh.user_id END),
            2
        ),
        '%'
    ) AS taux_conversion
FROM subscription_history sh
JOIN plans p ON sh.plan_id = p.id;

-- 5.2 Analyse de la rétention (abonnements qui vont expirer dans 7 jours)
SELECT 
    s.id AS subscription_id,
    CONCAT(u.firstname, ' ', u.lastname) AS utilisateur,
    u.email,
    p.name AS plan,
    s.current_period_end AS date_expiration,
    DATEDIFF(s.current_period_end, NOW()) AS jours_restants,
    s.auto_renew AS va_renouveler,
    CASE 
        WHEN s.auto_renew = TRUE THEN 'Renouvellement automatique'
        WHEN s.cancel_at_period_end = TRUE THEN 'Annulation prévue'
        ELSE 'Action requise'
    END AS statut
FROM subscriptions s
JOIN users u ON s.user_id = u.id
JOIN plans p ON s.plan_id = p.id
WHERE s.current_period_end BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 7 DAY)
  AND u.deleted_at IS NULL
ORDER BY s.current_period_end;

-- 5.3 Analyse chronologique des revenus (par mois)
SELECT 
    DATE_FORMAT(created_at, '%Y-%m') AS mois,
    COUNT(*) AS nombre_transactions,
    SUM(amount_paid) / 100 AS revenus_euros,
    AVG(amount_paid) / 100 AS panier_moyen_euros
FROM subscription_history
GROUP BY DATE_FORMAT(created_at, '%Y-%m')
ORDER BY mois DESC;

-- ============================================================
-- 6) REQUÊTES DE CONTRÔLE / AUDIT
-- ============================================================

-- 6.1 Vérifier la cohérence : abonnements sans historique
SELECT 
    s.id,
    s.user_id,
    CONCAT(u.firstname, ' ', u.lastname) AS utilisateur,
    p.name AS plan
FROM subscriptions s
JOIN users u ON s.user_id = u.id
JOIN plans p ON s.plan_id = p.id
WHERE s.user_id NOT IN (SELECT DISTINCT user_id FROM subscription_history);

-- 6.2 Détecter les tokens expirés non nettoyés
SELECT 
    t.id,
    u.email,
    t.scope,
    t.expiry,
    TIMESTAMPDIFF(DAY, t.expiry, NOW()) AS jours_expire
FROM tokens t
JOIN users u ON t.user_id = u.id
WHERE t.expiry < NOW()
ORDER BY t.expiry;

-- 6.3 Utilisateurs avec rôles multiples
SELECT 
    u.id,
    CONCAT(u.firstname, ' ', u.lastname) AS utilisateur,
    COUNT(ur.role_id) AS nombre_roles,
    GROUP_CONCAT(r.name ORDER BY r.name SEPARATOR ', ') AS roles
FROM users u
JOIN user_roles ur ON u.id = ur.user_id
JOIN roles r ON ur.role_id = r.id
WHERE u.deleted_at IS NULL
GROUP BY u.id, u.firstname, u.lastname
HAVING COUNT(ur.role_id) > 1;

-- ============================================================
-- 7) REQUÊTES UTILES POUR L'ADMINISTRATION
-- ============================================================

-- 7.1 Dashboard admin : vue d'ensemble
SELECT 
    'Utilisateurs actifs' AS metrique,
    COUNT(*) AS valeur
FROM users WHERE deleted_at IS NULL
UNION ALL
SELECT 'Utilisateurs Premium', COUNT(*)
FROM subscriptions s
JOIN plans p ON s.plan_id = p.id
WHERE p.name LIKE '%Premium%' AND s.status = 'active'
UNION ALL
SELECT 'Revenus mensuels (€)', SUM(p.price) / 100
FROM subscriptions s
JOIN plans p ON s.plan_id = p.id
WHERE s.status = 'active' AND p.interval_unit = 'month'
UNION ALL
SELECT 'Abonnements à renouveler (7j)', COUNT(*)
FROM subscriptions
WHERE current_period_end BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 7 DAY)
  AND auto_renew = TRUE;

-- 7.2 Liste des administrateurs
SELECT 
    u.id,
    CONCAT(u.firstname, ' ', u.lastname) AS administrateur,
    u.email,
    u.created_at AS membre_depuis
FROM users u
JOIN user_roles ur ON u.id = ur.user_id
JOIN roles r ON ur.role_id = r.id
WHERE r.name = 'admin'
  AND u.deleted_at IS NULL
ORDER BY u.created_at;

-- 7.3 Rapport d'activité récente (dernières 24h)
SELECT 
    'Nouveaux utilisateurs' AS activite,
    COUNT(*) AS nombre
FROM users
WHERE created_at >= DATE_SUB(NOW(), INTERVAL 24 HOUR)
  AND deleted_at IS NULL
UNION ALL
SELECT 'Nouvelles souscriptions', COUNT(*)
FROM subscription_history
WHERE created_at >= DATE_SUB(NOW(), INTERVAL 24 HOUR)
  AND event_type = 'creation'
UNION ALL
SELECT 'Annulations', COUNT(*)
FROM subscription_history
WHERE created_at >= DATE_SUB(NOW(), INTERVAL 24 HOUR)
  AND event_type = 'cancellation';