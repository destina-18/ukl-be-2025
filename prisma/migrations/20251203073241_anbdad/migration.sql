/*
  Warnings:

  - You are about to drop the column `nama_dosen` on the `matakuliah` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[id_dosen]` on the table `matakuliah` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `matakuliah` DROP COLUMN `nama_dosen`;

-- CreateIndex
CREATE UNIQUE INDEX `matakuliah_id_dosen_key` ON `matakuliah`(`id_dosen`);
