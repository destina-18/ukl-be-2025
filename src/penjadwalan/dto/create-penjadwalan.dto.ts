import {
  IsInt,
  IsString,
  IsNotEmpty,
  Matches,
  Min,
  Max,
} from 'class-validator';

export class CreatePenjadwalanDto {
  @IsInt({ message: 'id_dosen harus berupa angka' })
  @Min(1, { message: 'id_dosen minimal 1' })
  @IsNotEmpty({ message: 'id_dosen tidak boleh kosong' })
  id_dosen: number;

  @IsInt({ message: 'id_matakuliah harus berupa angka' })
  @Min(1, { message: 'id_matakuliah minimal 1' })
  @IsNotEmpty({ message: 'id_matakuliah tidak boleh kosong' })
  id_matakuliah: number;

  @IsString({ message: 'jadwal harus berupa string' })
  @IsNotEmpty({ message: 'jadwal tidak boleh kosong' })
  @Matches(
    /^(Senin|Selasa|Rabu|Kamis|Jumat|Sabtu|Minggu),\s*\d{2}:\d{2}\s*-\s*\d{2}:\d{2}$/,
    {
      message:
        'Format jadwal harus: "Hari, HH:MM - HH:MM" contoh: "Senin, 08:00 - 10:00"',
    },
  )
  jadwal: string;
}
