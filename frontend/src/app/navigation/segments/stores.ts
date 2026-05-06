import { baseNavigationObj } from "../baseNavigation";
import { NavigationTree } from "@/@types/navigation";

const ROOT_CATEGORIES = "/stores";

const path = (root: string, item: string) => `${root}${item}`;

export const stores: NavigationTree = {
  ...baseNavigationObj["stores"],
  type: "root",
  childs: [
    {
      id: "stores",
      path: path(ROOT_CATEGORIES, ""),
      type: "item",
      title: "Store",
      transKey: "nav.store.store",
      icon: "category",
    },
  ],
};