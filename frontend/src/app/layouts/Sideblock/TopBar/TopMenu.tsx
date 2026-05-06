import { useLocation } from "react-router";
import { useNavigation } from "@/app/navigation";
import { MenuLink } from "./MenuLink";
import { Dropdown } from "./Dropdown";
import { useBreakpointsContext } from "@/app/contexts/breakpoint/context";
import { useSidebarContext } from "@/app/contexts/sidebar/context";

export function TopMenu() {
  const { pathname } = useLocation();
  const navigation = useNavigation();
  const { xlAndUp } = useBreakpointsContext();
  const { isExpanded } = useSidebarContext();

  // Only render:
  // - Always on desktop (xlAndUp)
  // - On mobile/tablet only if toggled open
  if (!xlAndUp && !isExpanded) return null;

  return (
    <div
      className={
        xlAndUp
          ? "flex flex-1 justify-start" // ensure left-aligned on desktop
          : "w-full" // full width for stacked menu
      }
    >
      <nav
        className={
          xlAndUp
            ? "flex items-center gap-6"
            : "flex flex-col gap-2 py-3" // stacked for mobile
        }
      >
        {navigation.map((nav) => {
          if (nav.childs && nav.childs.length === 1) {
            return (
              <MenuLink
                key={nav.id}
                nav={nav.childs[0]}
                pathname={pathname}
                showIcon
              />
            );
          }

          if (nav.childs && nav.childs.length > 1) {
            return <Dropdown key={nav.id} nav={nav} pathname={pathname} />;
          }

          return (
            <MenuLink key={nav.id} nav={nav} pathname={pathname} showIcon />
          );
        })}
      </nav>
    </div>
  );
}
