// src/users/dto/register.dto.ts
import { IsEmail, IsString, MinLength, Validate } from 'class-validator';
import { IsEmailAlreadyExist } from '../validators/is-email-unique.validator';

export class RegisterDto {
  @IsString()
  name: string;

  @IsEmail()
  @Validate(IsEmailAlreadyExist, { message: 'Email is already in use' })
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}
