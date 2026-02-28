/*
  Warnings:

  - You are about to drop the `funcionario` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `profissao` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `idade` to the `Aluno` table without a default value. This is not possible if the table is not empty.
  - Added the required column `telefone` to the `Aluno` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `funcionario` DROP FOREIGN KEY `Funcionario_profissaoId_fkey`;

-- DropForeignKey
ALTER TABLE `funcionario` DROP FOREIGN KEY `Funcionario_userId_fkey`;

-- AlterTable
ALTER TABLE `aluno` ADD COLUMN `idade` INTEGER NOT NULL,
    ADD COLUMN `telefone` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `user` MODIFY `admin` INTEGER NULL DEFAULT 0;

-- DropTable
DROP TABLE `funcionario`;

-- DropTable
DROP TABLE `profissao`;
