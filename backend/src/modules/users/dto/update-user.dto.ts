import { IsString, IsOptional, IsEmail, MinLength, Matches } from 'class-validator';

export class UpdateUserDto {
  @IsString()
  username?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsString()
  phone_number?: string;

  @IsString()
  role?: string;

  @IsOptional()
  company_id?: number;

  @IsOptional()
  last_ip?: string;

  @IsOptional()
  ip_address?: string;

  @IsOptional()
  enable_google2fa?: boolean;

  @IsOptional()
  google2fa_secret?: string;
  // @IsOptional()
  // google2fa_secret?: string;

  @IsOptional()
  remember_token?: string;

  @IsOptional()
  @MinLength(6)
  @Matches(/[a-z]/)
  @Matches(/[A-Z]/)
  @Matches(/[@$!%*#?&]/)
  password?: string;
}
