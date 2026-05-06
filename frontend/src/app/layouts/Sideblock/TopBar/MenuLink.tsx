import { NavLink } from "react-router";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import { NavigationTree } from "@/@types/navigation";
import { navigationIcons } from "@/app/navigation/icons";

export function MenuLink({
  nav,
  pathname,
  showIcon = false,
  onClick,
}: {
  nav: NavigationTree;
  pathname: string;
  showIcon?: boolean;
  onClick?: () => void;
}) {
  const { t } = useTranslation();
  const Icon = nav.icon ? navigationIcons[nav.icon] : null;
  const label = nav.transKey ? t(nav.transKey) : nav.title;
  const active = nav.path === pathname; // or use isRouteActive

  return (
    <NavLink
      to={nav.path || "#"}
      onClick={onClick}
      className={clsx(
        "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
        active
          ? "text-primary-600 dark:text-primary-400"
          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-dark-200 dark:hover:bg-dark-700 dark:hover:text-white"
      )}
    >
      {showIcon && Icon && <Icon className="size-4 shrink-0 stroke-[1.5]" />}
      <span>{label}</span>
    </NavLink>
  );
}
