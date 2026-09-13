import {
  Bell,
  Search,
  UserRound,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import "./Topbar.css";

const Topbar = () => {
  const navigate = useNavigate();

  return (
    <header className="app-topbar">

      {/* ================= SEARCH ================= */}

      <div className="topbar-search-wrapper">

        <div className="topbar-search">

          <Search size={17} />

          <input
            type="text"
            placeholder="Search dashboard..."
          />

        </div>

      </div>


      {/* ================= RIGHT SIDE ================= */}

      <div className="topbar-right">

        {/* Notification */}

        <button
          type="button"
          className="topbar-notification"
        >
          <Bell size={17} />

          <span className="topbar-notification-dot" />
        </button>


        {/* User */}

        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="topbar-user"
        >

          <div className="topbar-user-icon">
            <UserRound size={17} />
          </div>

          <div className="topbar-user-info">

            <p>
              User
            </p>

            <span>
              Account
            </span>

          </div>

        </button>

      </div>

    </header>
  );
};

export default Topbar;