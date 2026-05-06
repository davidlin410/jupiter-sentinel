export interface User {
  id: string;
  name: string;
  first_name: string;
  last_name: string;
  email?: string;
  role?: string;
  avatarUrl?: string;
  enable_google2fa: boolean;
  google2fa_secret: string;
  phone_number: string;
  company: {
    id: number;
    name?: string;
  }
}


export interface CheckOTPParams {
  one_time_password: string;
  user: User;
}