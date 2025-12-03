import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterAuthDto } from './dto/register.dto';
import { AuthDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: RegisterAuthDto) {
    return this.authService.register(
      dto.username,
      dto.password,
      dto.role,
    );
  }
  @Post ('login')
  login(@Body() dto:AuthDto){
    return this.authService.login(dto.username, dto.password)
  }
}
