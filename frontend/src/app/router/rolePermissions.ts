// rolePermissions.ts
export const rolePermissions: Record<string, string[]> = {
  admin: [
    "/dashboards",
    "/stores/*",
    "/customers",
    "/settings/general", 
    "/settings/appearance", 
    "/settings/password",
    "/settings/google_2fa",
    "/settings/site_status"
  ],
  super_admin: [
    "/dashboards",
    "/users",
    "/companies",
    "/cameras",
    "/stores",
    "/customers",
    "/stores/*",
    "/settings/general", 
    "/settings/appearance",
    "/settings/password",
    "/settings/google_2fa",
    "/settings/site_status"
  ],
};