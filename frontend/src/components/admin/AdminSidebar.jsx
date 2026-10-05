import {
  LayoutDashboard,
  Users,
  ScanLine,
  MessageSquareText,
  History,
  Activity,
  Settings,
  LogOut,
  ShieldCheck,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

import "./AdminSidebar.css";

const AdminSidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Users",
      path: "/admin/users",
      icon: Users,
    },
    {
      label: "Recognition",
      path: "/admin/recognition",
      icon: ScanLine,
    },
    {
      label: "History",
      path: "/admin/history",
      icon: History,
    },
    {
      label: "Feedback",
      path: "/admin/feedback",
      icon: MessageSquareText,
    },
    {
      label: "System Logs",
      path: "/admin/logs",
      icon: Activity,
    },
  ];

  const handleLogout = () => {
    // Backend/JWT logout logic will be connected here later.
    navigate("/login");
  };

  return (
    <aside className="admin-sidebar">

      {/* ================= LOGO ================= */}

      <div className="admin-sidebar-brand">

        <div className="admin-brand-icon">
          <ShieldCheck size={20} />
        </div>

        <div className="admin-brand-text">
          <h2>ISL Translator</h2>
          <span>Admin Panel</span>
        </div>

      </div>


      {/* ================= NAVIGATION ================= */}

      <nav className="admin-sidebar-nav">

        <p className="admin-nav-label">
          MANAGEMENT
        </p>

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `admin-nav-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );

        })}

      </nav>


      {/* ================= BOTTOM ================= */}

      <div className="admin-sidebar-bottom">

        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            `admin-nav-item ${isActive ? "active" : ""}`
          }
        >
          <Settings size={18} />
          <span>Settings</span>
        </NavLink>


        {/* Admin Profile */}

        <div className="admin-sidebar-profile">

          <div className="admin-profile-avatar">
            A
          </div>

          <div className="admin-profile-info">
            <p>Administrator</p>
            <span>Admin Account</span>
          </div>

        </div>


        {/* Logout */}

        <button
          type="button"
          className="admin-logout-button"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>

      </div>

    </aside>
  );
};

export default AdminSidebar;