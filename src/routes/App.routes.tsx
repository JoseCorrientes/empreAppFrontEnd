import { adminRoutes } from "./admin.routes";
import { authRoutes } from "./auth.routes";
import { productsRoutes } from "./product.routes";
import { ProductLayout } from "@/features/product/layouts/ProductLayout";
import { AdminLayout } from "@/features/admin/layouts/AdminLayout";
import { AuthLayout } from "@/features/auth/layouts/AuthLayout";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import { DashboardPage } from "@/features/dashboard/pages/DashboardPage";

const router = createBrowserRouter([
  {
    path: "/products",
    element: <ProductLayout />,
    children: productsRoutes,
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: authRoutes,
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: adminRoutes,
  },
  {
    path: "/dashboard",
    element: <DashboardPage />,
  },
  {
    path: "*",
    element: <Navigate to="/auth" />,
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;
