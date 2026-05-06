import { ColorType } from "@/constants/app";
import { randomId } from "@/utils/randomId";

export interface User {
  id: string;
  name: string;
  avatar: string | null;
  email: string;
  phone: string;
  role: string;
  status: boolean;
  ip_address: string;
}

export interface Role {
  value: string;
  label: string;
  color: ColorType;
}

export interface FormData {
  username: string;
  email: string;
  //company_id: number;
  phone_number: string;
  role: string;
  ip_address: string;
  enable_google2fa: boolean;
  password: string;
  password_confirm: string;
}

export const roleData = [
  {
    key: randomId(),
    value: "admin",
    label: "Admin",
    disabled: false,
  },
  {
    key: randomId(),
    value: "super_admin",
    label: "Super Admin",
    disabled: false,
  },
  {
    key: randomId(),
    value: "sub_admin",
    label: "Sub Admin",
    disabled: false,
  },
  {
    key: randomId(),
    value: "auditor",
    label: "Auditor",
    disabled: false,
  },
];

export const rolesOptions: Role[] = [
  // {
  //   value: "author",
  //   label: "Author",
  //   color: "success",
  // },
  {
    value: "admin",
    label: "Admin",
    color: "info",
  },
  {
    value: "super_admin",
    label: "Superadmin",
    color: "error",
  },
  {
    value: "sub_admin",
    label: "Subadmin",
    color: "neutral",
  },
  {
    value: "auditor",
    label: "Auditor",
    color: "warning",
  },
];

// export const usersList: User[] = [
//   {
//     id: 1,
//     name: "Chiquita Flament",
//     avatar: "/images/avatar/avatar-6.jpg",
//     company: '39',
//     email: "cflament0@foxnews.com",
//     phone: "312-329-5963",
//     role: "admin",
//     status: false,
//     ip_address: "127.0.0.1"
//   },
//   {
//     id: 2,
//     name: "Ludvig Kennea",
//     avatar: "/images/avatar/avatar-12.jpg",
//     company: 'Google',
//     email: "lkennea1@nydailynews.com",
//     phone: "398-181-0799",
//     role: "superadmin",
//     status: false,
//     ip_address: "127.0.0.1"
//   },
//   {
//     id: 3,
//     name: "Kelvin Keuning",
//     avatar: "/images/avatar/avatar-20.jpg",
//     company: 'Microsoft',
//     email: "kkeuning2@nih.gov",
//     phone: "177-302-1065",
//     role: "subadmin",
//     status: true,
//     ip_address: "127.0.0.1"
//   },
//   {
//     id: 4,
//     name: "Homere O'Noulane",
//     avatar: "/images/avatar/avatar-11.jpg",
//     company: 'Amazone',
//     email: "honoulane3@goo.ne.jp",
//     phone: "673-942-1852",
//     role: "audit",
//     status: true,
//     ip_address: "127.0.0.1"
//   }
// ];
