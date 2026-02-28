/*
  Warnings:

  - You are about to drop the column `email` on the `aluno` table. All the data in the column will be lost.
  - You are about to drop the column `telefone` on the `aluno` table. All the data in the column will be lost.
  - You are about to drop the column `categoria` on the `despesa` table. All the data in the column will be lost.
  - You are about to drop the column `Email` on the `funcionario` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX `Aluno_email_key` ON `aluno`;

-- AlterTable
ALTER TABLE `aluno` DROP COLUMN `email`,
    DROP COLUMN `telefone`,
    ADD COLUMN `contatoId` INTEGER NULL;

-- AlterTable
ALTER TABLE `despesa` DROP COLUMN `categoria`,
    ADD COLUMN `categoriaId` INTEGER NULL;

-- AlterTable
ALTER TABLE `funcionario` DROP COLUMN `Email`,
    ADD COLUMN `contatoId` INTEGER NULL;

-- CreateTable
CREATE TABLE `Categoria` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Categoria_nome_key`(`nome`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Contato` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `TelFixo` VARCHAR(191) NOT NULL,
    `TelCelular` VARCHAR(191) NOT NULL,
    `Email` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_AlunoToContato` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_AlunoToContato_AB_unique`(`A`, `B`),
    INDEX `_AlunoToContato_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Despesa` ADD CONSTRAINT `Despesa_categoriaId_fkey` FOREIGN KEY (`categoriaId`) REFERENCES `Categoria`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Funcionario` ADD CONSTRAINT `Funcionario_contatoId_fkey` FOREIGN KEY (`contatoId`) REFERENCES `Contato`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_AlunoToContato` ADD CONSTRAINT `_AlunoToContato_A_fkey` FOREIGN KEY (`A`) REFERENCES `Aluno`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_AlunoToContato` ADD CONSTRAINT `_AlunoToContato_B_fkey` FOREIGN KEY (`B`) REFERENCES `Contato`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
