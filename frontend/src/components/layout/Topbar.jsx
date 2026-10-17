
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

  // Read the currently logged-in user's details.
  const getStoredUser = () => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  };

  const user = getStoredUser();
  const isAdmin = user?.role === "ADMIN";

  // Close dropdown when clicking outside.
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

    // Clear the current session on logout.
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <header className="app-topbar">
      {/* RIGHT SIDE */}
      <div className="topbar-right">
        {/* NOTIFICATION */}
        <button
          type="button"
          className="topbar-notification"
          aria-label="Notifications"
        >
          <Bell size={17} />
          <span className="topbar-notification-dot" />
        </button>

        {/* USER MENU */}
        <div className="topbar-user-menu" ref={userMenuRef}>
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className={`topbar-user ${
              isMenuOpen ? "topbar-user-active" : ""
            }`}
            aria-expanded={isMenuOpen}
            aria-haspopup="true"
          >
            <div className="topbar-user-icon">
              <UserRound size={17} />
            </div>

            <div className="topbar-user-info">
              <p>{user?.fullName || "User"}</p>
              <span>{isAdmin ? "Administrator" : "Account"}</span>
            </div>

            <ChevronDown
              size={15}
              className={`topbar-user-chevron ${
                isMenuOpen ? "rotate" : ""
              }`}
            />
          </button>

          {/* DROPDOWN */}
          {isMenuOpen && (
            <div className="topbar-user-dropdown">
              {/* User Information */}
              <div className="topbar-dropdown-user">
                <div className="topbar-dropdown-avatar">
                  <UserRound size={18} />
                </div>

                <div>
                  <strong>{user?.fullName || "User"}</strong>
                  <span>{user?.email || "User Account"}</span>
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

              {/* Admin Panel: ADMIN role only */}
              {isAdmin && (
                <button
                  type="button"
                  className="topbar-dropdown-item admin-item"
                  onClick={() => handleNavigate("/admin/dashboard")}
                >
                  <ShieldCheck size={16} />
                  <span>Admin Panel</span>
                </button>
              )}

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
