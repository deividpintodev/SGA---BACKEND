/*
  Warnings:

  - You are about to drop the column `Email` on the `contato` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[email]` on the table `Contato` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX `Contato_Email_key` ON `contato`;

-- AlterTable
ALTER TABLE `contato` DROP COLUMN `Email`,
    ADD COLUMN `email` VARCHAR(255) NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Contato_email_key` ON `Contato`(`email`);
