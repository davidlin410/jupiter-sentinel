import { IsString, IsOptional, IsEmail, MinLength, Matches } from 'class-validator';

export class ProfileUserDto {
  @IsString()
  username?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsString()
  phone_number?: string;

  @IsString()
  first_name?: string;

  @IsString()
  last_name?: string;

}
