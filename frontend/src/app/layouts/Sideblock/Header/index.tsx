// Import Dependencies
import { MagnifyingGlassIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

// Local Imports
import SearchIcon from "@/assets/dualicons/search.svg?react";
import { RightSidebar } from "@/components/template/RightSidebar";
import { LanguageSelector } from "@/components/template/LanguageSelector";
import { Notifications } from "@/components/template/Notifications";
import { Button } from "@/components/ui";
import { SidebarToggleBtn } from "@/components/shared/SidebarToggleBtn";
import { useBreakpointsContext } from "@/app/contexts/breakpoint/context";
import { Profile } from "../Profile";
import { Search } from "@/components/template/Search";
import { useThemeContext } from "@/app/contexts/theme/context";
import { useAuthContext } from '@/app/contexts/auth/context';
import Logo from "@/assets/appLogo.svg?react";
import LogoType from "@/assets/logotype.svg?react";
import { Link } from "react-router";
// ----------------------------------------------------------------------

export function Header() {
  const { smAndUp } = useBreakpointsContext();
  const { cardSkin } = useThemeContext();
  const { user } = useAuthContext();

  return (
    <header
      className={clsx(
        "app-header transition-content sticky top-0 z-20 flex h-[65px] items-center gap-1 border-b border-gray-200 bg-white/80 px-(--margin-x) backdrop-blur-sm backdrop-saturate-150 dark:border-dark-600 max-sm:justify-between ml-0",
        cardSkin === "bordered" ? "dark:bg-dark-900/80" : "dark:bg-dark-700/80",
      )}
    >
      <div className="contents xl:hidden">
        <SidebarToggleBtn />
      </div>

      <div className="flex items-center gap-2 sm:flex-1">
        <div className="flex-1 flex items-center gap-3">
          <Link to="/">
            <Logo className="size-10 text-primary-600 dark:text-primary-400" />
          </Link>
          <LogoType className="h-5 w-auto text-gray-800 dark:text-dark-50 hidden sm:block" />
        </div>
        {user?.company?.name && (
          <div>
            <div className="flex items-center gap-2">
              <GlobeAltIcon className="size-6" />
              <span>{user.company.name}</span>
            </div>
          </div>
        )}

        {/* <Notifications /> */}
        <RightSidebar />
        <LanguageSelector />
        <Profile />
      </div>
    </header>
  );
} 