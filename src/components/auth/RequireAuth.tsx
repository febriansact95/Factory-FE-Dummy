import { Navigate, Outlet } from "react-router-dom";
import { getUser } from "../../services/auth";

export function RequireAuth() {
  const user = getUser();
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}
