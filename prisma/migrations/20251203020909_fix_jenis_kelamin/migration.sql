-- CreateTable
CREATE TABLE `users` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `username` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `role` ENUM('ADMIN', 'MAHASISWA') NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `users_username_key`(`username`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `dosen` (
    `nidn` INTEGER NOT NULL,
    `nama_dosen` VARCHAR(255) NOT NULL,
    `jenis_kelamin` ENUM('L', 'P') NOT NULL,
    `alamat` TEXT NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`nidn`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mahasiswa` (
    `id_mahasiswa` INTEGER NOT NULL AUTO_INCREMENT,
    `nim` VARCHAR(191) NOT NULL,
    `nama_mahasiswa` VARCHAR(191) NOT NULL,
    `jenis_kelamin` ENUM('L', 'P') NOT NULL,
    `jurusan` VARCHAR(255) NOT NULL,
    `user_id` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `mahasiswa_nim_key`(`nim`),
    UNIQUE INDEX `mahasiswa_user_id_key`(`user_id`),
    PRIMARY KEY (`id_mahasiswa`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `matakuliah` (
    `id_matakuliah` INTEGER NOT NULL,
    `nama_matakuliah` VARCHAR(255) NOT NULL,
    `id_dosen` INTEGER NOT NULL,
    `sks` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id_matakuliah`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `penjadwalan` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `id_dosen` INTEGER NOT NULL,
    `id_matakuliah` INTEGER NOT NULL,
    `jadwal` VARCHAR(255) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `penjadwalan_id_matakuliah_key`(`id_matakuliah`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mahasiswa_matakuliah` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `mahasiswa_nim` VARCHAR(50) NOT NULL,
    `id_matakuliah` INTEGER NOT NULL,
    `tahun_ajaran` VARCHAR(20) NULL,
    `semester` INTEGER NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `mahasiswa_matakuliah_mahasiswa_nim_idx`(`mahasiswa_nim`),
    INDEX `mahasiswa_matakuliah_id_matakuliah_idx`(`id_matakuliah`),
    INDEX `mahasiswa_matakuliah_tahun_ajaran_semester_idx`(`tahun_ajaran`, `semester`),
    UNIQUE INDEX `mahasiswa_matakuliah_mahasiswa_nim_id_matakuliah_key`(`mahasiswa_nim`, `id_matakuliah`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `mahasiswa` ADD CONSTRAINT `mahasiswa_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `matakuliah` ADD CONSTRAINT `matakuliah_id_dosen_fkey` FOREIGN KEY (`id_dosen`) REFERENCES `dosen`(`nidn`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `penjadwalan` ADD CONSTRAINT `penjadwalan_id_dosen_fkey` FOREIGN KEY (`id_dosen`) REFERENCES `dosen`(`nidn`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `penjadwalan` ADD CONSTRAINT `penjadwalan_id_matakuliah_fkey` FOREIGN KEY (`id_matakuliah`) REFERENCES `matakuliah`(`id_matakuliah`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mahasiswa_matakuliah` ADD CONSTRAINT `mahasiswa_matakuliah_mahasiswa_nim_fkey` FOREIGN KEY (`mahasiswa_nim`) REFERENCES `mahasiswa`(`nim`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mahasiswa_matakuliah` ADD CONSTRAINT `mahasiswa_matakuliah_id_matakuliah_fkey` FOREIGN KEY (`id_matakuliah`) REFERENCES `matakuliah`(`id_matakuliah`) ON DELETE CASCADE ON UPDATE CASCADE;
