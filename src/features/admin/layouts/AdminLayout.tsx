import { Outlet } from "react-router";
import { AdminNavBar } from "../components/AdminNavBar/AdminNavBar";

export const AdminLayout = () => {
  return (
    <div className="min-h-screen w-full flex bg-(--bg-layout) overflow-hidden">
      {/* SideBar */}

      <aside className="hidden md:block w-64 h-screen bg-red-300 pt-6 px-6 shrink-0">
        <h2 className="text-white font-bold">Admin Panel</h2>
      </aside>

      {/* Right Container    */}
      <div className=" flex-1 flex flex-col min-w-0 w-full bg-blue-300">
        {/* Navbar */}
        <AdminNavBar />
        {/* Dinamic Page */}
        <main className="flex-1  p-6 bg-(--bg-global) h-full overflow-y-auto min-w-0">
          <div className="max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
