import { adminRoutes } from "./admin.routes";
import { authRoutes } from "./auth.routes";
import { productsRoutes } from "./product.routes";
import { AdminLayout } from "@/features/admin/layouts/AdminLayout";
import { AuthLayout } from "@/features/auth/layouts/AuthLayout";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import { DashboardPage } from "@/features/admin/dashboard/pages/DashboardPage";
import { ProductLayout } from "@/features/product/layouts/ProductLayout";
import { MaterialsPage } from "@/features/admin/material/pages/MaterialsPage";

const router = createBrowserRouter([
  //   {
  //     path: "/testtabla",
  //     element: <MaterialsPage />,
  //   },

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
