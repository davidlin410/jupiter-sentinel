// Import Dependencies
import { Outlet } from "react-router";
import { useBreakpointsContext } from "@/app/contexts/breakpoint/context";
import { useSidebarContext } from "@/app/contexts/sidebar/context";
// Local Imports
import { Header } from "./Header";
import { Topbar } from "./TopBar";
// ----------------------------------------------------------------------

export default function Sideblock() {
  const { isExpanded } = useSidebarContext();
  const { xlAndUp } = useBreakpointsContext();
  return (
    <>
      <Header /> 
      {xlAndUp && (
        <Topbar />
      )}

      {/* Mobile Topbar (toggled) */}
      {!xlAndUp && isExpanded && (
        <Topbar />
      )}
      <main className="main-content transition-content grid grid-cols-1 ml-0">
        <Outlet />
      </main>
    </>
  );
} 