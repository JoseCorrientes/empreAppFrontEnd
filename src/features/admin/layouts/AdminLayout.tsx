import { Outlet } from "react-router";

export const AdminLayout = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-300">
      <Outlet />
    </div>
  );
};
