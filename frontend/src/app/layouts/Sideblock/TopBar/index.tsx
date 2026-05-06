import { useThemeContext } from "@/app/contexts/theme/context";
import clsx from "clsx";
import { TopMenu } from "./TopMenu";
import { useBreakpointsContext } from "@/app/contexts/breakpoint/context";

export function Topbar() {
  const { cardSkin } = useThemeContext();
  const { xlAndUp } = useBreakpointsContext();

  return (
    <header
      className={clsx(
        "sticky top-0 z-30 flex items-start bg-white dark:bg-dark-900 px-(--margin-x)",
        // 💡 subtle shadow to separate from content
        "shadow-[0_1px_3px_rgba(0,0,0,0.08)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.5)]",
        // 💡 border blends with background (same color as header)
        "border-b border-white dark:border-dark-900",
        "xl:py-[15px]" // mobile: py-3, desktop: py-[15px]
      )}
    >
      {/* Mobile TopMenu (below bar) */}
      {!xlAndUp && (
        <div className="border-t border-gray-200 dark:border-dark-600">
          <TopMenu />
        </div>
      )}

      {/* Desktop TopMenu (inline row) */}
      {xlAndUp && (
        <div className="flex items-center">
          <TopMenu />
        </div>
      )}
    </header>
  );
}
