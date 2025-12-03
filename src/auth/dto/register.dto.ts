// register-auth.dto.ts
import { IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { Role } from 'generated/prisma/enums';

export class RegisterAuthDto {
  @IsString()
  @IsNotEmpty({ message: 'username cannot be empty' }) // Pastikan string kosong dianggap salah
  username: string;

  @IsString()
  @IsNotEmpty({ message: 'password cannot be empty' })
  password: string;

  // Anda mungkin perlu enum yang sesuai dengan Role di skema Prisma
  @IsEnum(Role, { message: 'role must be a valid Role' }    ) 
  @IsNotEmpty({ message: 'role cannot be empty' })
  role: string;
}