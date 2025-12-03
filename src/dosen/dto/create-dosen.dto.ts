import { 
  IsEnum, 
  IsNotEmpty, 
  IsNumber, 
  IsString, 
  Min, 
  IsPositive 
} from 'class-validator';
import { JenisKelamin } from '@prisma/client';

export class CreateDosenDto {
  @IsNumber({}, { message: 'nidn harus berupa angka' })
  @IsPositive({ message: 'nidn harus angka positif' })
  @IsNotEmpty({ message: 'nidn tidak boleh kosong' })
  nidn: number;

  @IsString({ message: 'nama_dosen harus berupa teks' })
  @IsNotEmpty({ message: 'nama_dosen tidak boleh kosong' })
  nama_dosen: string;

  @IsEnum(JenisKelamin, {
    message: 'jenis_kelamin harus L atau P',
  })
  @IsNotEmpty({ message: 'jenis_kelamin tidak boleh kosong' })
  jenis_kelamin: JenisKelamin;

  @IsString({ message: 'alamat harus berupa teks' })
  @IsNotEmpty({ message: 'alamat tidak boleh kosong' })
  alamat: string;
}
