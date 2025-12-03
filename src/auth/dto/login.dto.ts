import { IsString, IsNotEmpty } from 'class-validator';

export class LoginAuthDto {
  @IsString()
  @IsNotEmpty({ message: 'username cannot be empty' })
  username: string;

  @IsString()
  @IsNotEmpty({ message: 'password cannot be empty' })
  password: string;
}
