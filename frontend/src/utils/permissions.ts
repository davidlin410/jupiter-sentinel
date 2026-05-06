import { User } from "@/@types/user";


export function hasRole(user: User | null, roles: string[]): boolean {
  if (!user) return false;

  if(user.role) {
    return roles.includes(user.role);
  } else {
    return false;
  }
}