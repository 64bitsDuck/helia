SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ============================================================
-- 1) CREATE DATABASE
-- ============================================================

CREATE DATABASE IF NOT EXISTS helia
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE helia;

-- ============================================================
-- 2) CREATE TABLES
-- ============================================================

-- Table Users
DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
    `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `firstname` VARCHAR(100) NOT NULL,
    `lastname` VARCHAR(100) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted_at` DATETIME NULL DEFAULT NULL,

    INDEX `idx_email` (`email`),
    INDEX `idx_deleted_at` (`deleted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table Tokens
DROP TABLE IF EXISTS `tokens`;
CREATE TABLE IF NOT EXISTS `tokens` (
    `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `hash` BINARY(32) NOT NULL UNIQUE,
    `user_id` BIGINT NOT NULL,
    `expiry` DATETIME NULL DEFAULT NULL,
    `scope` ENUM('AUTHENTICATION', 'PASSWORD_RESET', 'ACTIVATION') NOT NULL,

    INDEX `idx_token_user` (`user_id`),
    INDEX `idx_token_expiry` (`expiry`),
    INDEX `idx_token_scope` (`scope`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table Roles
DROP TABLE IF EXISTS `roles`;
CREATE TABLE IF NOT EXISTS `roles` (
    `id` INTEGER NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    UNIQUE INDEX `roles_name_key`(`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table Permissions
DROP TABLE IF EXISTS `user_roles`;
CREATE TABLE IF NOT EXISTS `user_roles` (
    `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `user_id` BIGINT NOT NULL,
    `role_id` INTEGER NOT NULL,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    UNIQUE INDEX `user_roles_user_id_role_id_key`(`user_id`, `role_id`),
    INDEX `idx_user_roles_user` (`user_id`),
    INDEX `idx_user_roles_role` (`role_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `contacts`;
CREATE TABLE `contacts` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `subject` VARCHAR(255) NOT NULL,
    `phone` VARCHAR(20) NULL DEFAULT NULL,
    `message` TEXT NOT NULL,
    `agree_policy` BOOLEAN NOT NULL DEFAULT FALSE,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table Plans
DROP TABLE IF EXISTS `plans`;
CREATE TABLE IF NOT EXISTS `plans` (
    `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(50) NOT NULL,
    `price` INTEGER NOT NULL COMMENT "En centimes (ex: 999 = 9.99€)",
    `currency` VARCHAR(3) NOT NULL DEFAULT 'EUR',
    `interval_unit` ENUM('day', 'week', 'month', 'year') NOT NULL,
    `interval_count` INTEGER NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table Subscriptions
DROP TABLE IF EXISTS `subscriptions`;
CREATE TABLE IF NOT EXISTS `subscriptions` (
    `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `user_id` BIGINT NOT NULL UNIQUE,
    `plan_id` BIGINT NOT NULL,
    
    `status` VARCHAR(20) NOT NULL COMMENT 'active, cancelled, past_due, trialing',
    
    `current_period_start` DATETIME NOT NULL,
    `current_period_end` DATETIME NOT NULL,
    
    `trial_ends_at` DATETIME NULL DEFAULT NULL, 
    
    `cancel_at_period_end` BOOLEAN NOT NULL DEFAULT FALSE,
    `auto_renew` BOOLEAN NOT NULL DEFAULT TRUE,
    
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX `idx_sub_status` (`status`),
    INDEX `idx_sub_end_date` (`current_period_end`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table Subscription History
DROP TABLE IF EXISTS `subscription_history`;
CREATE TABLE IF NOT EXISTS `subscription_history` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `user_id` BIGINT NOT NULL,
    `plan_id` BIGINT NOT NULL, 
    
    `amount_paid` INTEGER NOT NULL DEFAULT 0, 
    `currency` VARCHAR(3) NOT NULL DEFAULT 'EUR',
    
    `period_start` DATETIME NOT NULL,
    `period_end` DATETIME NOT NULL,
    
    `status` VARCHAR(20) NOT NULL,
    `event_type` ENUM('creation', 'renewal', 'upgrade', 'downgrade', 'cancellation', 'reactivation') NOT NULL,
    
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    PRIMARY KEY(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `payments`;
CREATE TABLE IF NOT EXISTS `payments` (
    `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `user_id` BIGINT NOT NULL,
    `subscription_id` BIGINT NULL,
    
    `amount` INTEGER NOT NULL COMMENT 'Montant en centimes',
    `currency` VARCHAR(3) NOT NULL DEFAULT 'EUR',
    
    `status` ENUM('PENDING', 'SUCCEEDED', 'FAILED', 'REFUNDED') NOT NULL DEFAULT 'PENDING',
    
    `provider` VARCHAR(50) NOT NULL DEFAULT 'FAKE', 
    `provider_transaction_id` VARCHAR(255) NULL, 
    
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    
    INDEX `idx_payment_user` (`user_id`),
    INDEX `idx_payment_status` (`status`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- ============================================================
-- 3) CONSTRAINTS
-- ============================================================

ALTER TABLE `subscriptions`
    ADD CONSTRAINT `fk_sub_user` FOREIGN KEY(`user_id`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
    ADD CONSTRAINT `fk_sub_plan` FOREIGN KEY(`plan_id`) REFERENCES `plans`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
    ADD CONSTRAINT `chk_dates_logic` CHECK (`current_period_end` >= `current_period_start`);

ALTER TABLE `plans`
    ADD CONSTRAINT `chk_price_positive` CHECK (price >= 0),
    ADD CONSTRAINT `chk_interval_positive` CHECK (interval_count > 0);

ALTER TABLE `tokens`
    ADD CONSTRAINT `fk_token_user` FOREIGN KEY(`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE;

ALTER TABLE `users`
    ADD CONSTRAINT `chk_user_fields` CHECK (LENGTH(firstname) > 0 AND LENGTH(lastname) > 0),
    ADD CONSTRAINT `unique_active_email` UNIQUE (`email`, `deleted_at`);

ALTER TABLE `user_roles`
    ADD CONSTRAINT `user_roles_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
    ADD CONSTRAINT `user_roles_role_id_fkey` FOREIGN KEY (`role_id`) REFERENCES `roles`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `subscription_history`
    ADD CONSTRAINT `fk_hist_user` FOREIGN KEY(`user_id`) REFERENCES `users`(`id`) ON DELETE RESTRICT,
    ADD CONSTRAINT `fk_hist_plan` FOREIGN KEY(`plan_id`) REFERENCES `plans`(`id`) ON DELETE RESTRICT;

ALTER TABLE `payments`
    ADD CONSTRAINT `fk_payment_user` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
    ADD CONSTRAINT `fk_payment_sub` FOREIGN KEY (`subscription_id`) REFERENCES `subscriptions`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- ============================================================
-- 4) PROCEDURES
-- ============================================================

DROP PROCEDURE IF EXISTS `proc_subscribe_user`;
DELIMITER $$
CREATE PROCEDURE `proc_subscribe_user`(
    IN p_user_id BIGINT,
    IN p_plan_id BIGINT,
    IN p_status VARCHAR(20),
    IN p_start_date DATETIME,
    IN p_end_date DATETIME
)
BEGIN
    INSERT INTO `subscriptions`
        (user_id, plan_id, status, current_period_start, current_period_end, created_at, updated_at)
    VALUES
        (p_user_id, p_plan_id, p_status, p_start_date, p_end_date, NOW(), NOW())
    ON DUPLICATE KEY UPDATE
        plan_id = p_plan_id,
        status = p_status,
        current_period_start = p_start_date,
        current_period_end = p_end_date,
        cancel_at_period_end = FALSE,
        updated_at = NOW();
END$$
DELIMITER ;

DROP PROCEDURE IF EXISTS `proc_cancel_subscription`;
DELIMITER $$
CREATE PROCEDURE `proc_cancel_subscription`(IN target_user_id BIGINT)
BEGIN
    UPDATE subscriptions 
    SET 
        auto_renew = FALSE,          
        cancel_at_period_end = TRUE,
        updated_at = NOW()
    WHERE user_id = target_user_id;
END$$
DELIMITER ;

DROP PROCEDURE IF EXISTS `proc_archive_user`;
DELIMITER $$
CREATE PROCEDURE `proc_archive_user`(IN target_user_id BIGINT)
BEGIN
    DECLARE v_original_email VARCHAR(255);
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;

    START TRANSACTION;

    -- On vérifie si l'utilisateur existe et n'est pas déjà supprimé
    IF EXISTS (SELECT 1 FROM users WHERE id = target_user_id AND deleted_at IS NULL FOR UPDATE) THEN
        
        -- Récupération de l'email
        SELECT email INTO v_original_email FROM users WHERE id = target_user_id;
        
        -- Gestion de l'abonnement
        -- Si l'utilisateur part, on coupe l'accès immédiatement
        UPDATE subscriptions 
        SET 
            status = 'cancelled', 
            auto_renew = FALSE,
            cancel_at_period_end = TRUE,
            updated_at = NOW()
        WHERE user_id = target_user_id;

        -- Anonymisation RGPD + Soft delete
        UPDATE users 
        SET 
            -- Hachage pour l'unicité mais impossible à inverser
            email = CONCAT('deleted_', LOWER(HEX(SHA2(v_original_email, 256))), '@deleted.local'),
            firstname = 'Utilisateur',
            lastname = 'Anonyme',
            password = '',
            deleted_at = NOW(),
            updated_at = NOW()
        WHERE id = target_user_id;
        
    END IF;

    COMMIT;
END$$
DELIMITER ;

DROP PROCEDURE IF EXISTS `proc_cleanup_tokens`;
DELIMITER $$
CREATE PROCEDURE `proc_cleanup_tokens`()
BEGIN
    -- Supprime tous les tokens dont la date d'expiration est passée
    DELETE FROM `tokens` WHERE `expiry` < NOW();

    -- Log le nombre de tokens supprimés pour le monitoring
    SELECT ROW_COUNT() as deleted_tokens;
END$$
DELIMITER ;

-- ============================================================
-- 5) TRIGGERS
-- ============================================================

DROP TRIGGER IF EXISTS `trg_subscription_ai`;
DELIMITER $$
CREATE TRIGGER `trg_subscription_ai`
AFTER INSERT ON `subscriptions`
FOR EACH ROW
BEGIN
    DECLARE v_plan_price INT;
    
    SELECT IFNULL(price, 0) INTO v_plan_price FROM plans WHERE id = NEW.`plan_id`;
    
    INSERT INTO `subscription_history` 
    (user_id, plan_id, amount_paid, period_start, period_end, status, event_type, created_at)
    VALUES 
    (NEW.`user_id`, NEW.`plan_id`, v_plan_price, NEW.`current_period_start`, NEW.`current_period_end`, 'paid', 'creation', NOW());
END$$
DELIMITER ;

DROP TRIGGER IF EXISTS `trg_subscription_au`;
DELIMITER $$
CREATE TRIGGER `trg_subscription_au`
AFTER UPDATE ON `subscriptions`
FOR EACH ROW
BEGIN
    DECLARE v_plan_price INT;
    DECLARE v_old_plan_price INT;
    DECLARE v_event_type VARCHAR(50) DEFAULT NULL;
    
    -- 1. Changement de plan (upgrade/downgrade)
    IF NEW.`plan_id` != OLD.`plan_id` THEN
        SELECT price INTO v_old_plan_price FROM plans WHERE id = OLD.plan_id;
        SELECT price INTO v_plan_price FROM plans WHERE id = NEW.plan_id;
        
        IF v_plan_price > v_old_plan_price THEN
            SET v_event_type = 'upgrade';
        ELSE
            SET v_event_type = 'downgrade';
        END IF;

    -- 2. Renouvellement (date prolongée, même plan)
    ELSEIF NEW.`current_period_end` > OLD.`current_period_end` 
           AND NEW.`plan_id` = OLD.`plan_id` THEN
        SET v_event_type = 'renewal';

    -- 3. Annulation demandée
    ELSEIF OLD.`auto_renew` = 1 AND NEW.`auto_renew` = 0 THEN
        SET v_event_type = 'cancellation';
        
    -- 4. Réactivation
    ELSEIF OLD.`auto_renew` = 0 AND NEW.`auto_renew` = 1 THEN
        SET v_event_type = 'reactivation';
    END IF;

    IF v_event_type IS NOT NULL THEN
        SELECT IFNULL(price, 0) INTO v_plan_price FROM plans WHERE id = NEW.plan_id;

        INSERT INTO `subscription_history` 
        (user_id, plan_id, amount_paid, period_start, period_end, status, event_type, created_at)
        VALUES 
        (NEW.`user_id`, NEW.`plan_id`, v_plan_price, NEW.`current_period_start`, NEW.`current_period_end`, NEW.`status`, v_event_type, NOW());
    END IF;
END$$
DELIMITER ;

DROP TRIGGER IF EXISTS `trg_user_ai`;
DELIMITER $$
CREATE TRIGGER `trg_user_ai`
AFTER INSERT ON `users`
FOR EACH ROW
BEGIN
    DECLARE v_default_plan_id BIGINT;
    
    -- Récupération sécurisée du plan Gratuit
    SELECT id INTO v_default_plan_id FROM plans WHERE name = 'Gratuit' LIMIT 1;
    
    -- Création de l'abonnement Gratuit uniquement si le plan existe
    IF v_default_plan_id IS NOT NULL THEN
        INSERT INTO `subscriptions` 
        (user_id, plan_id, status, current_period_start, current_period_end, cancel_at_period_end)
        VALUES 
        (NEW.`id`, v_default_plan_id, 'active', NOW(), DATE_ADD(NOW(), INTERVAL 1 MONTH), FALSE);
    END IF;
END$$
DELIMITER ;

DROP TRIGGER IF EXISTS `trg_protect_finished_payments_bu`;
DELIMITER $$
CREATE TRIGGER `trg_protect_finished_payments_bu`
BEFORE UPDATE ON `payments`
FOR EACH ROW
BEGIN
    IF OLD.`status` IN ('SUCCEEDED', 'FAILED', 'REFUNDED') 
       AND NEW.`status` != 'REFUNDED'
       AND NEW.`subscription_id` = OLD.`subscription_id`
    THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'Sécurité: Impossible de modifier un paiement déjà finalisé.';
    END IF;

    IF OLD.`amount` != NEW.`amount` THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = "Sécurité: Le montant d'un paiement ne peut jamais être modifié.";
    END IF;
END$$
DELIMITER ;

-- ============================================================
-- 6) VUES
-- ============================================================

-- Vue 1: Abonnements actifs avec détails
DROP VIEW IF EXISTS `v_active_subscriptions`;
CREATE VIEW `v_active_subscriptions` AS
SELECT 
    s.id AS subscription_id,
    s.user_id,
    u.firstname,
    u.lastname,
    u.email,
    s.plan_id,
    p.name AS plan_name,
    p.price AS plan_price_cents,
    p.currency,
    p.interval_unit,
    p.interval_count,
    s.status,
    s.current_period_start,
    s.current_period_end,
    s.trial_ends_at,
    s.cancel_at_period_end,
    s.auto_renew,
    DATEDIFF(s.current_period_end, NOW()) AS days_remaining
FROM subscriptions s
INNER JOIN users u ON s.user_id = u.id
INNER JOIN plans p ON s.plan_id = p.id
WHERE u.deleted_at IS NULL
  AND s.status = 'active';

-- Vue 2: Utilisateurs actifs avec leurs rôles
DROP VIEW IF EXISTS `v_active_users_with_roles`;
CREATE VIEW `v_active_users_with_roles` AS
SELECT 
    u.id,
    u.firstname,
    u.lastname,
    u.email,
    u.created_at,
    GROUP_CONCAT(r.name ORDER BY r.name SEPARATOR ', ') AS roles
FROM users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
LEFT JOIN roles r ON ur.role_id = r.id
WHERE u.deleted_at IS NULL
GROUP BY u.id, u.firstname, u.lastname, u.email, u.created_at;

-- Vue 3: Dashboard statistiques globales
DROP VIEW IF EXISTS `v_dashboard_stats`;
CREATE VIEW `v_dashboard_stats` AS
SELECT 
    (SELECT COUNT(*) FROM users WHERE deleted_at IS NULL) AS total_active_users,
    (SELECT COUNT(*) FROM subscriptions WHERE status = 'active') AS total_active_subscriptions,
    (SELECT COUNT(*) FROM subscriptions WHERE status = 'cancelled') AS total_cancelled_subscriptions,
    (SELECT SUM(amount_paid) / 100.0 FROM subscription_history 
     WHERE created_at >= DATE_SUB(NOW(), INTERVAL 1 MONTH)) AS revenue_last_30_days_euros,
    (SELECT SUM(amount_paid) / 100.0 FROM subscription_history 
     WHERE YEAR(created_at) = YEAR(NOW())) AS revenue_current_year_euros;

-- ============================================================
-- 7) EVENTS (Nettoyage automatique)
-- ============================================================

SET GLOBAL event_scheduler = ON;

DROP EVENT IF EXISTS `evt_cleanup_expired_tokens`;
CREATE EVENT `evt_cleanup_expired_tokens`
ON SCHEDULE EVERY 1 DAY
STARTS CURRENT_TIMESTAMP
DO CALL proc_cleanup_tokens();

-- ============================================================
-- 8) DATA SEEDING (TEST)
-- ============================================================

-- Nettoyage
DELETE FROM `subscription_history`;
DELETE FROM `subscriptions`;
DELETE FROM `user_roles`;
DELETE FROM `tokens`;
DELETE FROM `roles`;
DELETE FROM `plans`;
DELETE FROM `users`;

ALTER TABLE `subscription_history` AUTO_INCREMENT = 1;
ALTER TABLE `subscriptions` AUTO_INCREMENT = 1;
ALTER TABLE `user_roles` AUTO_INCREMENT = 1;
ALTER TABLE `tokens` AUTO_INCREMENT = 1;
ALTER TABLE `roles` AUTO_INCREMENT = 1;
ALTER TABLE `plans` AUTO_INCREMENT = 1;
ALTER TABLE `users` AUTO_INCREMENT = 1;

-- 1. Roles
INSERT INTO `roles` (`name`) VALUES 
('user'),
('admin'),
('moderator');

-- 2. Plans
INSERT INTO `plans` (`name`, `price`, `interval_unit`, `interval_count`) VALUES 
('Gratuit', 0, 'month', 1),              -- ID 1
('Premium Mensuel', 999, 'month', 1),    -- ID 2 (9.99€)
('Premium Annuel', 9900, 'year', 1);     -- ID 3 (99.00€)

-- 3. Users (Le trigger va leur donner le plan Gratuit automatiquement)
INSERT INTO `users` (`firstname`, `lastname`, `email`, `password`) VALUES 
('Thomas', 'Anderson', 'neo@matrix.com', '$2y$10$hashedpassword1'),
('Tony', 'Stark', 'ironman@avengers.com', '$2y$10$hashedpassword2');

-- 4. Attribution des rôles
INSERT INTO `user_roles` (`user_id`, `role_id`) VALUES 
(1, 1),  -- Neo = user
(2, 1),  -- Tony = user
(2, 2);  -- Tony = admin aussi

-- 5. Simulation : Tony Stark passe au Premium
CALL proc_subscribe_user(
    2,  -- User ID (Tony)
    2,  -- Plan ID (Premium Mensuel)
    'active', 
    NOW(), 
    DATE_ADD(NOW(), INTERVAL 1 MONTH)
);

-- 6. Token de test (expire dans 24h)
INSERT INTO `tokens` (`hash`, `user_id`, `expiry`, `scope`)
VALUES (
    UNHEX(SHA2('test_token_12345', 256)),
    1,
    DATE_ADD(NOW(), INTERVAL 1 DAY),
    'activation'
);

SET FOREIGN_KEY_CHECKS = 1;
