import { 
  IsInt, 
  IsString, 
  IsNotEmpty, 
  Min, 
  Max, 
  IsPositive 
} from 'class-validator';

export class CreateMatakuliahDto {
  @IsInt({ message: 'id_matakuliah harus berupa angka' })
  @IsPositive({ message: 'id_matakuliah harus angka positif' })
  @IsNotEmpty({ message: 'id_matakuliah tidak boleh kosong' })
  id_matakuliah: number;

  @IsString({ message: 'nama_matakuliah harus berupa teks' })
  @IsNotEmpty({ message: 'nama_matakuliah tidak boleh kosong' })
  nama_matakuliah: string;

  @IsInt({ message: 'id_dosen harus berupa angka' })
  @IsPositive({ message: 'id_dosen harus angka positif' })
  @IsNotEmpty({ message: 'id_dosen tidak boleh kosong' })
  id_dosen: number;



  @IsInt({ message: 'sks harus berupa angka' })
  @Min(1, { message: 'SKS minimal 1' })
  @Max(6, { message: 'SKS maksimal 6' })
  @IsNotEmpty({ message: 'sks tidak boleh kosong' })
  sks: number;
}
