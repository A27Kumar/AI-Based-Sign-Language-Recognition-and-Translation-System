import { Outlet } from "react-router-dom";

import AdminSidebar from "../components/admin/AdminSidebar";
import AdminTopbar from "../components/admin/AdminTopbar";

import "./AdminLayout.css";

const AdminLayout = () => {
  return (
    <div className="admin-layout">

      {/* ================= ADMIN SIDEBAR ================= */}

      <AdminSidebar />


      {/* ================= MAIN AREA ================= */}

      <div className="admin-layout-main">

        <AdminTopbar />

        <main className="admin-layout-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default AdminLayout;