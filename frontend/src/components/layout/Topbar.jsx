import {
  Bell,
  UserRound,
  ChevronDown,
  Settings,
  ShieldCheck,
  LogOut,
} from "lucide-react";

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Topbar.css";

const Topbar = () => {
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const userMenuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleNavigate = (path) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    setIsMenuOpen(false);
    navigate("/login");
  };

  return (
    <header className="app-topbar">

      {/* ================================
          RIGHT SIDE
      ================================= */}

      <div className="topbar-right">

        {/* ================================
            NOTIFICATION
        ================================= */}

        <button
          type="button"
          className="topbar-notification"
          aria-label="Notifications"
        >
          <Bell size={17} />

          <span className="topbar-notification-dot" />
        </button>


        {/* ================================
            USER MENU
        ================================= */}

        <div
          className="topbar-user-menu"
          ref={userMenuRef}
        >

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className={`topbar-user ${
              isMenuOpen ? "topbar-user-active" : ""
            }`}
            aria-expanded={isMenuOpen}
          >

            <div className="topbar-user-icon">
              <UserRound size={17} />
            </div>

            <div className="topbar-user-info">

              <p>User</p>

              <span>Account</span>

            </div>

            <ChevronDown
              size={15}
              className={`topbar-user-chevron ${
                isMenuOpen ? "rotate" : ""
              }`}
            />

          </button>


          {/* ================================
              DROPDOWN
          ================================= */}

          {isMenuOpen && (
            <div className="topbar-user-dropdown">

              {/* User information */}

              <div className="topbar-dropdown-user">

                <div className="topbar-dropdown-avatar">
                  <UserRound size={18} />
                </div>

                <div>
                  <strong>User</strong>
                  <span>User Account</span>
                </div>

              </div>


              <div className="topbar-dropdown-divider" />


              {/* Profile */}

              <button
                type="button"
                className="topbar-dropdown-item"
                onClick={() => handleNavigate("/profile")}
              >
                <UserRound size={16} />

                <span>Profile</span>
              </button>


              {/* Account Settings */}

              <button
                type="button"
                className="topbar-dropdown-item"
                onClick={() => handleNavigate("/profile")}
              >
                <Settings size={16} />

                <span>Account Settings</span>
              </button>


              {/* Admin Panel */}

              <button
                type="button"
                className="topbar-dropdown-item admin-item"
                onClick={() => handleNavigate("/admin/dashboard")}
              >
                <ShieldCheck size={16} />

                <span>Admin Panel</span>
              </button>


              <div className="topbar-dropdown-divider" />


              {/* Sign Out */}

              <button
                type="button"
                className="topbar-dropdown-item logout-item"
                onClick={handleLogout}
              >
                <LogOut size={16} />

                <span>Sign Out</span>
              </button>

            </div>
          )}

        </div>

      </div>

    </header>
  );
};

export default Topbar;