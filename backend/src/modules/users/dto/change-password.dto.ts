import { IsString, IsOptional, IsEmail, MinLength, Matches } from 'class-validator';
import { Match } from 'src/common/decorators/match.decorator';

export class ChangePasswordDto {
  @IsOptional()
  @IsString()
  @MinLength(6)
  @Matches(/[a-z]/)
  @Matches(/[A-Z]/)
  @Matches(/[@$!%*#?&]/)
  password?: string;

  @IsOptional()
  @IsString()
  @Match('password', { message: 'Password confirmation does not match' })
  password_confirm?: string;
}
