import { ForgotPassword } from "@/features/auth/pages/ForgotPassword";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { RegisterPage } from "@/features/auth/pages/RegisterPage";
import { ResetPassword } from "@/features/auth/pages/ResetPassword";
import { type RouteObject } from "react-router";

export const authRoutes: RouteObject[] = [
  {
    path: "",
    element: <LoginPage />,
  },
  {
    path: "register",
    element: <RegisterPage />,
  },
  {
    path: "reset-password",
    element: <ResetPassword />,
  },
  {
    path: "forgot-password",
    element: <ForgotPassword />,
  },
];
