import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

import { MenuLink } from "./MenuLink";
import { NavigationTree } from "@/@types/navigation";
import { navigationIcons } from "@/app/navigation/icons";

export function Dropdown({ nav, pathname }: { nav: NavigationTree; pathname: string }) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const Icon = nav.icon ? navigationIcons[nav.icon] : null;
  const label = nav.transKey ? t(nav.transKey) : nav.title;

  const handleChildClick = () => {
    setIsOpen(false); // collapse after click
  };

  return (
    <div className="relative px-3" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      {/* Parent button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}       
        className={clsx(
          "flex items-center gap-2 text-sm font-medium transition-colors",
          "text-gray-600 hover:text-gray-900 dark:text-dark-200 dark:hover:text-white"
        )}
      >
        {Icon && <Icon className="size-4 shrink-0 stroke-[1.5]" />}
        <span>{label}</span>
        <ChevronDownIcon
          className={clsx("size-4 transition-transform", isOpen && "rotate-180")}
        />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div
          className={clsx(
            "absolute left-0 top-full w-56 rounded-lg border border-gray-200 bg-white shadow-lg",
            "dark:border-dark-700 dark:bg-dark-800"
          )}
          onMouseEnter={() => setIsOpen(true)}
        >
          <div className="flex flex-col p-2">
            {nav.childs?.map((child) => (
              <MenuLink
                key={child.id}
                nav={child}
                pathname={pathname}
                showIcon
                onClick={handleChildClick} // <-- collapse on click
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
