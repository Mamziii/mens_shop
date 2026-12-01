import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../Context/useAuth";
import type { ReactNode } from "react";

type ProtectedRouteProps = {
  children: ReactNode;
};

/**
 * فقط کاربران لاگین‌شده می‌توانند children را ببینند.
 * در غیر این صورت به /login هدایت می‌شوند.
 */
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, token } = useAuth();
  const location = useLocation();

  const isAuthenticated = !!user && !!token;

  if (!isAuthenticated) {
    // state.from برای برگشت بعد از لاگین (اختیاری)
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
}