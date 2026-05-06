import { TbPalette, TbUser, TbCurrencyDollar, TbUsers, TbTrash, TbCalendar, TbBuildingBank, TbReportSearch, TbDeviceMobile, TbLock, TbNetwork  } from "react-icons/tb";
import { HomeIcon, UserIcon as HiUserIcon, CheckCircleIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import { ElementType } from "react";
import { FaStore } from "react-icons/fa";  // Updated icon for store
import { TbCamera } from "react-icons/tb";

import DashboardsIcon from "@/assets/dualicons/dashboards.svg?react";
import SettingIcon from "@/assets/dualicons/setting.svg?react";


export const navigationIcons: Record<string, ElementType> = {
  dashboards: DashboardsIcon,
  settings: SettingIcon,
  transaction: TbCurrencyDollar,
  category: FaStore,
  company: GlobeAltIcon,
  account: TbBuildingBank,
  audit: TbReportSearch,
  user: TbUser,
  daily_transaction: TbCalendar,
  approved_transaction: CheckCircleIcon,
  advanced_delete: TbTrash,
  camera: TbCamera,
  customer: TbUsers,
  "dashboards.home": HomeIcon,
  "settings.general": HiUserIcon,
  "settings.appearance": TbPalette,
  "settings.password": TbLock,
  "settings.google_2fa": TbDeviceMobile,
  "settings.site_status": TbNetwork
};
