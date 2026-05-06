import { baseNavigationObj } from "../baseNavigation";
import { NavigationTree } from "@/@types/navigation";

const ROOT_COMPANIES = "/companies";

const path = (root: string, item: string) => `${root}${item}`;

export const companies: NavigationTree = {
  ...baseNavigationObj["companies"],
  type: "root",
  childs: [
    {
      id: "companies",
      path: path(ROOT_COMPANIES, ""),
      type: "item",
      title: "Company",
      transKey: "nav.company.company",
      icon: "company",
    },
  ],
};