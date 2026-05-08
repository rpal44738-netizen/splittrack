import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Guards all /app/* routes.
 *
 * While Firebase resolves the persisted auth session (loading = true),
 * we render a full-screen skeleton so the user never sees a flicker
 * or a premature redirect to /auth/login.
 *
 * Once loading is false:
 *  - Authenticated users get <Outlet /> (the requested page)
 *  - Unauthenticated users are redirected to /auth/login, with the
 *    original path saved in location.state.from so login can redirect back.
 */
export const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[rgb(var(--bg))]">
        <div className="space-y-3 w-56">
          <div className="h-2 w-full bg-[rgb(var(--bg-muted))] rounded-full overflow-hidden">
            <div
              className="h-full bg-[rgb(var(--primary))] rounded-full animate-pulse"
              style={{ width: "60%" }}
            />
          </div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-center text-[rgb(var(--text-muted))]">
            Restoring session…
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/auth/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  return <Outlet />;
};
