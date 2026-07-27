import { LanguageSelector } from "@/components/shared/LanguageSelector/LanguageSelector";
import { Outlet } from "react-router";

export const AuthLayout = () => {
  return (
    <div className=" relative p-4 min-h-screen flex items-center justify-center bg-(--bg-global)">
      <div className="absolute top-4 right-4 z-10">
        <LanguageSelector />
      </div>

      <Outlet />
    </div>
  );
};
