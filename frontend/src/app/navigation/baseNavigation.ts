import { NavigationTree } from "@/@types/navigation";
import { rolePermissions } from "../router/rolePermissions";
import { useAuthContext } from "../contexts/auth/context";
//import { useAuthContext } from "../contexts/auth/context";
/**
 * Object containing the base navigation items for the application.
 * This object serves as a centralized configuration for main navigation elements.
 */
export const baseNavigationObj: Record<string, NavigationTree> = {
  dashboards: {
    id: "dashboards",
    type: "item",
    path: "/dashboards",
    title: "Dashboards",
    transKey: "nav.dashboards.dashboards",
    icon: "dashboards",
  },
  stores: {
    id: "stores",
    type: "item",
    path: "/stores",
    title: "Store",
    transKey: "nav.store.store",
    icon: "category",
  },
  cameras: {
    id: "cameras",
    type: "item",
    path: "/cameras",
    title: "Camera",
    transKey: "nav.camera.camera",
    icon: "camera",
  },
  customers: {
    id: "customers",
    type: "item",
    path: "/customers",
    title: "Customer",
    transKey: "nav.customer.customer",
    icon: "customer",
  },
  companies: {
    id: "companies",
    type: "item",
    path: "/companies",
    title: "Company",
    transKey: "nav.company.company",
    icon: "company",
  },
  users: {
    id: "users",
    type: "item",
    path: "/users",
    title: "User",
    transKey: "nav.user.user",
    icon: "user",
  },
};

/**
 * Array of navigation items derived from baseNavigationObj.
 * This array format is used for rendering the navigation menu in the application.
 */
// export const baseNavigation: NavigationTree[] = Array.from(
//   Object.values(baseNavigationObj),
// );
export function useBaseNavigation(): NavigationTree[] {
  const { user } = useAuthContext();
  const role = user?.role ?? "guest";

  // If role not found, no nav
  const allowedPaths = rolePermissions[role] || [];

  // Filter navigation items by path
  const allowedNav: NavigationTree[] = Object.values(baseNavigationObj).filter(
    (item) => allowedPaths.some((path) => item?.path?.startsWith(path))
  );

  return allowedNav;
}
