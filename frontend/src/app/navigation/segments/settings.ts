import { NavigationTree } from "@/@types/navigation";

export const settings: NavigationTree = {
  id: "settings",
  type: "item",
  path: "/settings",
  title: "Settings",
  transKey: "nav.settings.settings",
  icon: "settings",
  childs: [
    {
      id: "general",
      type: "item",
      path: "/settings/general",
      title: "General",
      transKey: "nav.settings.general",
      icon: "settings.general",
    },
    {
      id: "appearance",
      type: "item",
      path: "/settings/appearance",
      title: "nav.settings.appearance",
      transKey: "nav.settings.appearance",
      icon: "settings.appearance",
    },
    /*{
      id: "site_status",
      type: "item",
      path: "/settings/site_status",
      title: "nav.settings.site_status.title",
      transKey: "nav.settings.site_status.title",
      icon: "settings.site_status",
    },*/
    {
      id: "password",
      type: "item",
      path: "/settings/password",
      title: "Appearance",
      transKey: "nav.settings.password",
      icon: "settings.password",
    },
    {
      id: "google_2fa",
      type: "item",
      path: "/settings/google_2fa",
      title: "Google Authenticator",
      transKey: "nav.settings.google_2fa.google_authenticator",
      icon: "settings.google_2fa",
    },
  ],
};
