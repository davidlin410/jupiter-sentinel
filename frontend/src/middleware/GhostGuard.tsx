// Import Dependencies
import { Navigate, useOutlet } from "react-router";

// Local Imports
import { useAuthContext } from "@/app/contexts/auth/context";
import { HOME_PATH, REDIRECT_URL_KEY } from "@/constants/app";
import { rolePermissions } from "@/app/router/rolePermissions";

// ----------------------------------------------------------------------


export default function GhostGuard() {
  const outlet = useOutlet();
  const { isAuthenticated, user } = useAuthContext();

  // const url = `${new URLSearchParams(window.location.search).get(
  //   REDIRECT_URL_KEY,
  // )}`;

  /*if (isAuthenticated) {
    if (url && url !== "") {
      return <Navigate to={url} />;
    }
    return <Navigate to={HOME_PATH} />;
  }*/
  

  const searchParams = new URLSearchParams(window.location.search);
  let redirectUrl = searchParams.get(REDIRECT_URL_KEY);

  // Sanitize redirectUrl
  if (!redirectUrl || redirectUrl === "null" || redirectUrl === "/") {
    redirectUrl = null;
  }

  if (isAuthenticated && user?.role) {
    const allowedRoutes = rolePermissions[user.role] || [];

    // 1️⃣ Use redirect query param if valid and allowed
    if (redirectUrl && allowedRoutes.some((path) => redirectUrl.startsWith(path))) {
      return <Navigate to={redirectUrl} replace />;
    }

    // 2️⃣ Otherwise, redirect to first allowed route for user's role
    if (allowedRoutes.length > 0) {
      return <Navigate to={allowedRoutes[0]} replace />;
    }

    // 3️⃣ Fallback to home path
    return <Navigate to={HOME_PATH} replace />;
  }

  // Not authenticated, render login/outlet
  return <>{outlet}</>;
}
