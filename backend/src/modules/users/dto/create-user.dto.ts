import { IsString, IsEmail, MinLength, Matches, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsString()
  username: string = '';

  @IsEmail()
  email: string = '';

  @IsString()
  phone_number: string = '';

  @IsString()
  role: string = '';

  @IsString()
  enable_google2fa?: boolean;

  @IsString()
  @MinLength(6)
  @Matches(/[a-z]/, { message: 'Password must contain lowercase letter' })
  @Matches(/[A-Z]/, { message: 'Password must contain uppercase letter' })
  @Matches(/[@$!%*#?&]/, { message: 'Password must contain a special character' })
  password: string = '';

  @IsOptional()
  company_id?: number;

  @IsOptional()
  ip_address?: string;
}
