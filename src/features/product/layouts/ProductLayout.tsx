import { Outlet } from "react-router";

export const ProductLayout = () => {
  return (
    <div className=" p-4 min-h-screen flex items-center justify-center bg-slate-300">
      <Outlet />
    </div>
  );
};
