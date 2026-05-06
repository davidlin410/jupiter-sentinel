// Import Dependencies
import { Navigate, useLocation, useOutlet } from "react-router";

// Local Imports
import { useAuthContext } from "@/app/contexts/auth/context";
import { GHOST_ENTRY_PATH, REDIRECT_URL_KEY } from "@/constants/app";
import { rolePermissions } from "@/app/router/rolePermissions";

// ----------------------------------------------------------------------

/*export default function AuthGuard() {
  const outlet = useOutlet();
  const { isAuthenticated } = useAuthContext();
  const { user } = useAuthContext();

  const location = useLocation();

  if (!isAuthenticated || !user || !user?.role) {
    return (
      <Navigate
        to={`${GHOST_ENTRY_PATH}?${REDIRECT_URL_KEY}=${location.pathname}`}
        replace
      />
    );
  }
  
  // Allowed paths for this role
  const allowedPaths = rolePermissions[user?.role] ?? [];

  if (!allowedPaths.includes(location.pathname)) {
    // Forbidden → show error or redirect
    // return <Navigate to="/404" replace />;
    return <Navigate to={allowedPaths[0]} replace />;
  }

  return <>{outlet}</>;
}*/

export default function AuthGuard() {
  const outlet = useOutlet();
  const { isAuthenticated } = useAuthContext();
  const { user } = useAuthContext();
  const location = useLocation();

  // redirect to ghost entry if not authenticated
  // if (!isAuthenticated || !user || !user.role) {
  //   return (
  //     <Navigate
  //       to={`${GHOST_ENTRY_PATH}?${REDIRECT_URL_KEY}=${location.pathname}`}
  //       replace
  //     />
  //   );
  // }

  // // Normalize path helper (remove trailing slash except root)
  // const normalize = (p: string) => {
  //   if (!p) return "/";
  //   if (p === "/") return "/";
  //   return p.endsWith("/") ? p.slice(0, -1) : p;
  // };

  // const currentPath = normalize(location.pathname);

  // // Allowed paths for this role (default empty array)
  // const allowedPaths = (rolePermissions[user.role] ?? []).map(normalize);

  // // Authorization check:
  // // - if allowedPaths contains exact match -> allow
  // // - if any allowedPath ends with '*' (wildcard) -> match prefix before '*'
  // // - else, if allowedPath is a base path (e.g. "/stores"), allow "/stores" and "/stores/..."
  // const isAllowed = allowedPaths.some((p) => {
  //   if (!p) return false;

  //   // wildcard pattern like "/stores/*" (normalize removed slash, keep check)
  //   if (p.endsWith("/*")) {
  //     const prefix = p.slice(0, -2); // remove /* 
  //     const normPrefix = normalize(prefix);
  //     return (
  //       currentPath === normPrefix ||
  //       currentPath.startsWith(normPrefix + "/")
  //     );
  //   }

  //   // exact match
  //   if (currentPath === p) return true;

  //   // base prefix match: treat "/stores" as allowing "/stores/..." as well
  //   // but avoid accidental partial matches: require slash or exact
  //   return currentPath.startsWith(p + "/");
  // });

  // if (!isAllowed) {
  //   // If role has at least one allowed path, redirect there; otherwise fallback to dashboards
  //   const fallback = allowedPaths[0] || "/dashboards";
  //   return <Navigate to={fallback} replace />;
  // }

  return <>{outlet}</>;
}