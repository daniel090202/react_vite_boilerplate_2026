import { Navigate, RouteObject } from "react-router-dom";
import PublicLayout from "../../layouts/PublicLayout";
import AdminLayout from "../../layouts/AdminLayout";
import ClientLayout from "../../layouts/ClientLayout";
import { PublicRoute, PrivateRoute, AdminRoute } from "./RouteGuards";

// Import pages
import { ErrorPage, CommingSoon, HomePage } from "../../pages";
import ClientLogin from "../../pages/Public/Login/ClientLogin";
import AdminLogin from "../../pages/Public/Login/AdminLogin";

// Routes configuration
const routes: RouteObject[] = [
  // Public Routes
  {
    path: "/",
    element: (
      <PublicRoute>
        <PublicLayout />
      </PublicRoute>
    ),
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "login",
        element: <ClientLogin />,
      },
      {
        path: "register",
        element: <CommingSoon />, // Replace with Register component
      },
      {
        path: "about",
        element: <CommingSoon />,
      },
      {
        path: "services",
        element: <CommingSoon />,
      },
      {
        path: "contact",
        element: <CommingSoon />,
      },
    ],
  },

  // Admin Login Route (separate from public layout)
  {
    path: "/admin/login",
    element: (
      <PublicRoute>
        <AdminLogin />
      </PublicRoute>
    ),
  },

  // Private Routes - Client Area
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <ClientLayout />
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <CommingSoon />, // Replace with Dashboard component
      },
      {
        path: "profile",
        element: <CommingSoon />, // Replace with Profile component
      },
      {
        path: "settings",
        element: <CommingSoon />, // Replace with Settings component
      },
    ],
  },

  // Private Routes - Admin Area
  {
    path: "/admin",
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/admin/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <CommingSoon />, // Replace with Admin Dashboard component
      },
      {
        path: "users",
        element: <CommingSoon />, // Replace with User Management component
      },
      {
        path: "content",
        element: <CommingSoon />, // Replace with Content Management component
      },
      {
        path: "analytics",
        element: <CommingSoon />, // Replace with Analytics component
      },
      {
        path: "settings",
        element: <CommingSoon />, // Replace with Admin Settings component
      },
    ],
  },

  // Error Routes
  {
    path: "*",
    element: <ErrorPage />,
  },
];

export default routes;
