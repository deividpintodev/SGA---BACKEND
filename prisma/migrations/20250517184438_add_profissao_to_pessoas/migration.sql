-- AlterTable
ALTER TABLE `pessoas` ADD COLUMN `profissaoId` INTEGER NULL;

-- CreateTable
CREATE TABLE `Profissao` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(191) NOT NULL,
    `salarioBase` DECIMAL(10, 2) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Pessoas` ADD CONSTRAINT `Pessoas_profissaoId_fkey` FOREIGN KEY (`profissaoId`) REFERENCES `Profissao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
