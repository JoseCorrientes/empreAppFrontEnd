import { type RouteObject } from "react-router";
import { AdminPage } from "@/features/admin/pages/AdminPage";

export const adminRoutes: RouteObject[] = [
  {
    path: "",
    element: <AdminPage />,
  },
];
