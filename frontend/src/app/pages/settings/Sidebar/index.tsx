// Local Imports
import { MainPanel } from "@/app/layouts/MainLayout/Sidebar/MainPanel";
//import { baseNavigation } from "@/app/navigation/baseNavigation";
import { useBaseNavigation } from "@/app/navigation/baseNavigation";
import { SidebarPanel } from "./SidebarPanel";

// ----------------------------------------------------------------------

export function Sidebar() {
  const baseNavigation = useBaseNavigation();
  return (
    <>
      <MainPanel nav={baseNavigation} activeSegmentPath="/settings" />
      <SidebarPanel />
    </>
  );
}
