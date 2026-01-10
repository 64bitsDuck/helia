/*
  Warnings:

  - A unique constraint covering the columns `[user_id]` on the table `tokens` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE `tokens` DROP FOREIGN KEY `fk_token_user`;

-- DropIndex
DROP INDEX `hash` ON `tokens`;

-- DropIndex
DROP INDEX `idx_token_expiry` ON `tokens`;

-- DropIndex
DROP INDEX `idx_token_user` ON `tokens`;

-- AlterTable
ALTER TABLE `tokens` MODIFY `expiry` DATETIME(3) NULL,
    MODIFY `scope` ENUM('AUTHENTICATION', 'ACTIVATION', 'PASSWORD_RESET') NOT NULL,
    MODIFY `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- AlterTable
ALTER TABLE `users` MODIFY `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    MODIFY `updated_at` DATETIME(3) NOT NULL,
    MODIFY `deleted_at` DATETIME(3) NULL;

-- CreateIndex
CREATE UNIQUE INDEX `tokens_user_id_key` ON `tokens`(`user_id`);

-- AddForeignKey
ALTER TABLE `tokens` ADD CONSTRAINT `tokens_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- RedefineIndex
CREATE UNIQUE INDEX `users_email_key` ON `users`(`email`);
DROP INDEX `email` ON `users`;
