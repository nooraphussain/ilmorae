import { Navigate, Outlet } from "react-router";
import { ROUTES } from "./routeConfig";

function RoleRoute({ user, allowedRoles }) {
  const hasPermission = allowedRoles.includes(user?.role);

  if (!hasPermission) {
    return <Navigate to={ROUTES.UNAUTHORIZED} replace />;
  }

  return <Outlet />;
}

export default RoleRoute;