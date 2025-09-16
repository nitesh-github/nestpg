import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from 'src/users/users.service';
import { User } from 'src/users/user.entity';
import { RegisterDto } from 'src/users/dto/register.dto';
import { LoginDto } from 'src/users/dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private readonly usersService: UsersService,
  ) {}

  @Post('register')
  async register(@Body() body: RegisterDto) {
    const user = await this.usersService.create(
      body.name,
      body.email,
      body.password,
    );
    return {
      message: 'User registered successfully',
      user: { id: user.id, email: user.email },
    };
  }

  @Post('login')
  async login(@Body() body: LoginDto) {
    const user: User | null = await this.authService.validateUser(
      body.email,
      body.password,
    );
    if (!user) {
      return {
        message: 'Invalid email or password',
      };
    }
    return this.authService.login(user);
  }
}
