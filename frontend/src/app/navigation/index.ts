import { dashboards } from "./segments/dashboards";
import { companies } from "./segments/companies";
import { stores } from "./segments/stores";
import { users } from "./segments/users";
import { useAuthContext } from "../contexts/auth/context";
import { cameras } from "./segments/cameras";
import { customers } from "./segments/customers";

/*export const navigation = [
  dashboards,
  transactions,
  categories,
  companies,
  accounts,
  users,
  advanced_delete,
  audits
];*/
export function useNavigation() {
  const { user } = useAuthContext();

  if (!user) {
    // not logged in → maybe show nothing or just dashboards
    return [dashboards, customers];
  }

  switch (user.role) {
    case "super_admin":
      return [
        dashboards,
        companies,
        cameras,
        stores,
        users,
        customers,
      ];

    case "admin":
      return [
        dashboards
      ];
    default:
      return [dashboards];
  }
}
