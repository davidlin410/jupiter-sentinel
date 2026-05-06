import { baseNavigationObj } from "../baseNavigation";
import { NavigationTree } from "@/@types/navigation";

const ROOT_CAMERAS = "/cameras";

const path = (root: string, item: string) => `${root}${item}`;

export const cameras: NavigationTree = {
  ...baseNavigationObj["cameras"],
  type: "root",
  childs: [
    {
      id: "cameras",
      path: path(ROOT_CAMERAS, ""),
      type: "item",
      title: "Camera",
      transKey: "nav.camera.camera",
      icon: "camera",
    },
  ],
};