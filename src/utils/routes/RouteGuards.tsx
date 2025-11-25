import { Navigate } from "react-router-dom";

// Helper function to get user from localStorage
const getUser = () => {
  const userStr = localStorage.getItem("user");
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  if (!userStr || !isAuthenticated) {
    return null;
  }

  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
};

// PublicRoute Component - for unauthenticated users
export const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const user = getUser();
  const isAuthenticated = !!user;

  // If authenticated, redirect based on role
  if (isAuthenticated) {
    if (user.role === "admin") {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

// PrivateRoute Component - for authenticated users (clients)
export const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const user = getUser();
  const isAuthenticated = !!user;

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// AdminRoute Component - for admin users only
export const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const user = getUser();
  const isAuthenticated = !!user;
  const isAdmin = user?.role === "admin";

  // If not authenticated, redirect to admin login
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  // If authenticated but not admin, redirect to client dashboard
  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};
