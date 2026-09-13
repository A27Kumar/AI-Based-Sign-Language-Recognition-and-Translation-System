import {
  LayoutDashboard,
  Camera,
  History,
  Languages,
  LogOut,
  Activity,
  UserRound,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";

import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      title: "Recognition",
      icon: Camera,
      path: "/recognition",
    },
    {
      title: "History",
      icon: History,
      path: "/history",
    },
    {
      title: "Translation",
      icon: Languages,
      path: "/recognition",
    },
  ];

  return (
    <aside className="app-sidebar">

      {/* =====================================================
          LOGO
      ====================================================== */}

      <div className="sidebar-logo">

        <div className="sidebar-logo-icon">
          <Activity size={22} />
        </div>

        <div className="sidebar-logo-text">
          <h2>
            ISL Translator
          </h2>

          <p>
            Indian Sign Language System
          </p>
        </div>

      </div>


      {/* =====================================================
          NAVIGATION
      ====================================================== */}

      <nav className="sidebar-navigation">

        <p className="sidebar-menu-label">
          Main Menu
        </p>

        <div className="sidebar-menu">

          {menuItems.map((item) => {

            const Icon = item.icon;

            const isActive =
              location.pathname === item.path &&
              item.title !== "Translation";

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => navigate(item.path)}
                className={`sidebar-nav-item ${
                  isActive
                    ? "sidebar-nav-item-active"
                    : ""
                }`}
              >

                <Icon size={18} />

                <span>
                  {item.title}
                </span>

              </button>
            );

          })}

        </div>

      </nav>


      {/* =====================================================
          USER ACCOUNT
      ====================================================== */}

      <div className="sidebar-user-wrapper">

        <div className="sidebar-user">

          {/* User Profile */}

          <button
            type="button"
            onClick={() => navigate("/profile")}
            className="sidebar-user-profile"
          >

            <div className="sidebar-user-icon">
              <UserRound size={18} />
            </div>

            <div className="sidebar-user-info">

              <p>
                User Account
              </p>

              <span>
                ISL Translator
              </span>

            </div>

          </button>


          {/* Sign Out */}

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="sidebar-signout"
          >

            <LogOut size={14} />

            <span>
              Sign Out
            </span>

          </button>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;