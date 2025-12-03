/*
  Warnings:

  - Added the required column `nama_dosen` to the `matakuliah` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `matakuliah` ADD COLUMN `nama_dosen` VARCHAR(255) NOT NULL;
