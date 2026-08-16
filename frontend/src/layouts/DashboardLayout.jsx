import { Outlet } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-white overflow-x-hidden">

      <div className="flex min-h-screen">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Area */}
        <div className="flex-1 min-w-0">

          {/* Topbar */}
          <Topbar />

          {/* Page Content */}
          <main className="w-full">
            <Outlet />
          </main>

        </div>

      </div>

    </div>
  );
};

export default DashboardLayout;