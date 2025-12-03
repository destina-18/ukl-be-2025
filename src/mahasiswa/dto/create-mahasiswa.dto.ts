import { JenisKelamin } from '@prisma/client';
import {
  IsString,
  IsEnum,
  IsNotEmpty,
  MinLength,
  Matches,
} from 'class-validator';

export class CreateMahasiswaDto {
  @IsString({ message: 'NIM harus berupa string' })
  @IsNotEmpty({ message: 'NIM tidak boleh kosong' })
  @Matches(/^\d+$/, { message: 'NIM hanya boleh berisi angka' }) // opsional
  @MinLength(5, { message: 'NIM minimal 5 digit' }) // opsional
  nim: string;

  @IsString({ message: 'Nama mahasiswa harus berupa teks' })
  @IsNotEmpty({ message: 'Nama mahasiswa tidak boleh kosong' })
  @MinLength(3, { message: 'Nama mahasiswa minimal 3 karakter' })
  nama_mahasiswa: string;

  @IsEnum(JenisKelamin, {
    message: 'jenis_kelamin harus L atau P',
  })
  @IsNotEmpty({ message: 'jenis_kelamin tidak boleh kosong' })
  jenisKelamin: JenisKelamin;

  @IsString({ message: 'Jurusan harus berupa teks' })
  @IsNotEmpty({ message: 'Jurusan tidak boleh kosong' })
  @MinLength(3, { message: 'Jurusan minimal 3 karakter' })
  jurusan: string;
}
