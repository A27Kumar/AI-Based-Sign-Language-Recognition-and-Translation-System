import { Outlet } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

import "./AppLayout.css";

const AppLayout = () => {
  return (
    <div className="app-layout">

      {/* ================= SIDEBAR ================= */}

      <Sidebar />


      {/* ================= MAIN AREA ================= */}

      <div className="app-layout-main">

        <Topbar />

        <main className="app-layout-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default AppLayout;