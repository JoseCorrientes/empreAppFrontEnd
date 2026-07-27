import { AdminPage } from "@/features/admin/dashboard/pages/AdminPage";
import { MaterialsPage } from "@/features/admin/material/pages/MaterialsPage";
import { type RouteObject } from "react-router";

export const adminRoutes: RouteObject[] = [
  {
    path: "",
    element: <AdminPage />,
  },
  {
    path: "materials",
    element: <MaterialsPage />,
  },
];
