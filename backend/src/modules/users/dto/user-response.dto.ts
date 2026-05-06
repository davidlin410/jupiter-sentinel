// users/dto/user-response.dto.ts
export class UserResponseDto {
  id?: string;
  name?: string;
  avatar?: string | null;
  company?: string;
  email?: string;
  phone?: string;
  role?: string;
  status?: boolean;
  ip_address?: string;
}
