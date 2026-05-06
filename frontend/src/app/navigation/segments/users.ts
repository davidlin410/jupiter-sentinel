import { baseNavigationObj } from "../baseNavigation";
import { NavigationTree } from "@/@types/navigation";

const ROOT_USERS = "/users";

const path = (root: string, item: string) => `${root}${item}`;

export const users: NavigationTree = {
  ...baseNavigationObj["users"],
  type: "root",
  childs: [
    {
      id: "users",
      path: path(ROOT_USERS, ""),
      type: "item",
      title: "User",
      transKey: "nav.user.user",
      icon: "user",
    },
  ],
};