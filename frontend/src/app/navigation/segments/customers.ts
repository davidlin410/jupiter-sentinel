import { baseNavigationObj } from "../baseNavigation";
import { NavigationTree } from "@/@types/navigation";

const ROOT_CUSTOMERS = "/customers";

const path = (root: string, item: string) => `${root}${item}`;

export const customers: NavigationTree = {
  ...baseNavigationObj["customers"],
  type: "root",
  childs: [
    {
      id: "customers",
      path: path(ROOT_CUSTOMERS, ""),
      type: "item",
      title: "Customer",
      transKey: "nav.customer.customer",
      icon: "customer",
    },
  ],
};