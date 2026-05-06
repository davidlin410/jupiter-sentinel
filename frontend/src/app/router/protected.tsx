import { Navigate, RouteObject } from "react-router";

import AuthGuard from "@/middleware/AuthGuard";
import { DynamicLayout } from "../layouts/DynamicLayout";
import { AppLayout } from "../layouts/AppLayout";

/**
 * Protected routes configuration
 * These routes require authentication to access
 * Uses AuthGuard middleware to verify user authentication
 */
const protectedRoutes: RouteObject = {
  id: "protected",
  Component: AuthGuard,
  children: [
    // The dynamic layout supports both the main layout and the sideblock.
    {
      Component: DynamicLayout,
      children: [        
        {
          index: true,
          element: <Navigate to="/dashboards" />,
        },
        {
          path: "dashboards",
          children: [
            {
              index: true,
              element: <Navigate to="/dashboards" />,
              lazy: async () => ({
                Component: (await import("@/app/pages/dashboards/home/index"))
                  .default,
              }),
            },
          ],
        },
        {
          path: "crypto",
          children: [
            {
              index: true,
              // element: <Navigate to="/stores" />,
              lazy: async () => ({
                Component: (await import("@/app/pages/crypto"))
                  .default,
              }),
            },          
          ],
        },
        {
          path: "users",
          children: [
            {
              index: true,
              element: <Navigate to="/users" />,
              lazy: async () => ({
                Component: (await import("@/app/pages/users"))
                  .default,
              }),
            },
          ],
        },
      ],
    },
    // The app layout supports only the main layout. Avoid using it for other layouts.
    {
      Component: AppLayout,
      children: [
        {
          path: "settings",
          lazy: async () => ({
            Component: (await import("@/app/pages/settings/Layout")).default,
          }),
          children: [
            {
              index: true,
              element: <Navigate to="/settings/general" />,
            },
            {
              path: "general",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/settings/sections/General")
                ).default,
              }),
            },
            {
              path: "appearance",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/settings/sections/Appearance")
                ).default,
              }),
            },
            {
              path: "password",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/settings/sections/PasswordSet")
                ).default,
              }),
            },
            {
              path: "google_2fa",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/settings/sections/Google2FASet")
                ).default,
              }),
            },
            {
              path: "site_status",
              lazy: async () => ({
                Component: (
                  await import("@/app/pages/settings/sections/SiteStatus")
                ).default,
              }),
            },
          ],
        },
      ],
    },
  ],
};

export { protectedRoutes };
