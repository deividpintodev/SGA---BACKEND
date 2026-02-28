/*
  Warnings:

  - You are about to drop the `pessoas` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `pessoas` DROP FOREIGN KEY `Pessoas_profissaoId_fkey`;

-- DropForeignKey
ALTER TABLE `pessoas` DROP FOREIGN KEY `Pessoas_userId_fkey`;

-- DropTable
DROP TABLE `pessoas`;

-- CreateTable
CREATE TABLE `Funcionario` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `age` VARCHAR(191) NOT NULL,
    `userId` INTEGER NULL,
    `profissaoId` INTEGER NULL,

    UNIQUE INDEX `Funcionario_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Funcionario` ADD CONSTRAINT `Funcionario_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Funcionario` ADD CONSTRAINT `Funcionario_profissaoId_fkey` FOREIGN KEY (`profissaoId`) REFERENCES `Profissao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
