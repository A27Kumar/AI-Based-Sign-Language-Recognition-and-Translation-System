import {
  Bell,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";

import "./AdminTopbar.css";

const AdminTopbar = () => {
  return (
    <header className="admin-topbar">

      {/* ================= LEFT SIDE ================= */}

      <div className="admin-topbar-heading">
        <h1>Admin Panel</h1>
        <p>Manage and monitor the Indian Sign Language Translator system.</p>
      </div>


      {/* ================= RIGHT SIDE ================= */}

      <div className="admin-topbar-right">

        {/* Notification */}

        <button
          type="button"
          className="admin-notification-button"
          aria-label="Notifications"
        >
          <Bell size={18} />

          <span className="admin-notification-dot" />
        </button>


        {/* Divider */}

        <div className="admin-topbar-divider" />


        {/* Admin Profile */}

        <button
          type="button"
          className="admin-topbar-profile"
        >

          <div className="admin-topbar-avatar">
            <ShieldCheck size={17} />
          </div>

          <div className="admin-topbar-user-info">
            <p>Administrator</p>
            <span>Admin Account</span>
          </div>

          <ChevronDown
            size={15}
            className="admin-profile-chevron"
          />

        </button>

      </div>

    </header>
  );
};

export default AdminTopbar;