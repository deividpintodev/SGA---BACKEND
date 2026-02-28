/*
  Warnings:

  - You are about to drop the column `ativa` on the `assinatura` table. All the data in the column will be lost.
  - You are about to drop the column `TelCelular` on the `contato` table. All the data in the column will be lost.
  - You are about to drop the column `TelFixo` on the `contato` table. All the data in the column will be lost.
  - You are about to drop the column `Nome` on the `funcionario` table. All the data in the column will be lost.
  - You are about to drop the column `Nome` on the `profissao` table. All the data in the column will be lost.
  - You are about to drop the column `Salario` on the `profissao` table. All the data in the column will be lost.
  - You are about to drop the column `admin` on the `user` table. All the data in the column will be lost.
  - You are about to drop the `_alunotocontato` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[contatoId]` on the table `Aluno` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[telCelular]` on the table `Contato` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[telFixo]` on the table `Contato` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[Email]` on the table `Contato` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[contatoId]` on the table `Funcionario` will be added. If there are existing duplicate values, this will fail.
  - Made the column `contatoId` on table `aluno` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `nome` to the `Funcionario` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nome` to the `Profissao` table without a default value. This is not possible if the table is not empty.
  - Added the required column `salario` to the `Profissao` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `_alunotocontato` DROP FOREIGN KEY `_AlunoToContato_A_fkey`;

-- DropForeignKey
ALTER TABLE `_alunotocontato` DROP FOREIGN KEY `_AlunoToContato_B_fkey`;

-- AlterTable
ALTER TABLE `aluno` ADD COLUMN `status` ENUM('ATIVO', 'INADIMPLENTE', 'INATIVO', 'TRANCADO') NOT NULL DEFAULT 'ATIVO',
    MODIFY `contatoId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `assinatura` DROP COLUMN `ativa`,
    ADD COLUMN `status` ENUM('ATIVA', 'VENCIDA', 'CANCELADA') NOT NULL DEFAULT 'ATIVA';

-- AlterTable
ALTER TABLE `contato` DROP COLUMN `TelCelular`,
    DROP COLUMN `TelFixo`,
    ADD COLUMN `telCelular` VARCHAR(20) NULL,
    ADD COLUMN `telFixo` VARCHAR(20) NULL,
    MODIFY `Email` VARCHAR(255) NULL;

-- AlterTable
ALTER TABLE `despesa` ADD COLUMN `recorrente` BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE `funcionario` DROP COLUMN `Nome`,
    ADD COLUMN `nome` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `plano` ADD COLUMN `ativo` BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE `profissao` DROP COLUMN `Nome`,
    DROP COLUMN `Salario`,
    ADD COLUMN `nome` VARCHAR(191) NOT NULL,
    ADD COLUMN `salario` DECIMAL(10, 2) NOT NULL;

-- AlterTable
ALTER TABLE `user` DROP COLUMN `admin`,
    ADD COLUMN `role` ENUM('ADMIN', 'RECEPCIONISTA', 'INSTRUTOR') NOT NULL DEFAULT 'RECEPCIONISTA';

-- DropTable
DROP TABLE `_alunotocontato`;

-- CreateTable
CREATE TABLE `Pagamento` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `assinaturaId` INTEGER NOT NULL,
    `valor` DECIMAL(10, 2) NOT NULL,
    `data` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `forma` ENUM('DINHEIRO', 'PIX', 'CARTAO', 'TRANSFERENCIA') NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Frequencia` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `alunoId` INTEGER NOT NULL,
    `data` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `Aluno_contatoId_key` ON `Aluno`(`contatoId`);

-- CreateIndex
CREATE UNIQUE INDEX `Contato_telCelular_key` ON `Contato`(`telCelular`);

-- CreateIndex
CREATE UNIQUE INDEX `Contato_telFixo_key` ON `Contato`(`telFixo`);

-- CreateIndex
CREATE UNIQUE INDEX `Contato_Email_key` ON `Contato`(`Email`);

-- CreateIndex
CREATE UNIQUE INDEX `Funcionario_contatoId_key` ON `Funcionario`(`contatoId`);

-- AddForeignKey
ALTER TABLE `Aluno` ADD CONSTRAINT `Aluno_contatoId_fkey` FOREIGN KEY (`contatoId`) REFERENCES `Contato`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Pagamento` ADD CONSTRAINT `Pagamento_assinaturaId_fkey` FOREIGN KEY (`assinaturaId`) REFERENCES `Assinatura`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Frequencia` ADD CONSTRAINT `Frequencia_alunoId_fkey` FOREIGN KEY (`alunoId`) REFERENCES `Aluno`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
