// src/users/dto/update-2fa.dto.ts
import { IsString } from 'class-validator';

export class Update2FADto {
  @IsString()
  google2fa_secret: string = '';
}
