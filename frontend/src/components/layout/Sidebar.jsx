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
    <aside
      className="
        hidden
        lg:flex
        w-[260px]
        shrink-0
        h-screen
        sticky
        top-0
        flex-col
        bg-slate-900
        border-r
        border-slate-800
      "
    >

      {/* ================= LOGO ================= */}
      <div className="h-[88px] px-6 flex items-center border-b border-slate-800 shrink-0">

        <div className="
          w-11
          h-11
          rounded-xl
          bg-cyan-500/10
          border
          border-cyan-400/20
          flex
          items-center
          justify-center
        ">
          <Activity
            size={22}
            className="text-cyan-400"
          />
        </div>

        <div className="ml-3">
          <h2 className="text-white font-bold text-base">
            AI Translator
          </h2>

          <p className="text-slate-500 text-[11px] mt-1">
            Sign Language System
          </p>
        </div>

      </div>


      {/* ================= NAVIGATION ================= */}
      <nav className="flex-1 px-4 py-8 overflow-y-auto">

        <p className="
          text-[10px]
          uppercase
          tracking-[2px]
          text-slate-600
          font-semibold
          px-3
          mb-4
        ">
          Main Menu
        </p>

        <div className="space-y-2">

          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              location.pathname === item.path &&
              item.title !== "Translation";

            return (
              <button
                key={item.title}
                onClick={() => navigate(item.path)}
                className={`
                  w-full
                  flex
                  items-center
                  gap-3
                  px-4
                  py-3.5
                  rounded-xl
                  text-sm
                  font-medium
                  border
                  transition-all
                  duration-200
                  ${
                    isActive
                      ? "bg-cyan-500/10 text-cyan-400 border-cyan-400/10"
                      : "text-slate-400 border-transparent hover:bg-slate-800 hover:text-white"
                  }
                `}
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


      {/* ================= USER ACCOUNT ================= */}
      <div className="p-4 border-t border-slate-800 shrink-0">

        <div className="
          rounded-2xl
          bg-slate-800/40
          border
          border-slate-700/60
          p-4
        ">

          <div className="flex items-center gap-3">

            <div className="
              w-10
              h-10
              rounded-xl
              bg-cyan-500/10
              border
              border-cyan-400/10
              flex
              items-center
              justify-center
            ">
              <UserRound
                size={18}
                className="text-cyan-400"
              />
            </div>

            <div className="min-w-0">

              <p className="text-white text-sm font-semibold truncate">
                User Account
              </p>

              <p className="text-slate-500 text-xs mt-1">
                AI Translator
              </p>

            </div>

          </div>


          {/* Sign Out */}
          <button
            onClick={() => navigate("/login")}
            className="
              mt-4
              w-full
              flex
              items-center
              justify-center
              gap-2
              py-2.5
              rounded-xl
              text-xs
              text-slate-400
              hover:text-red-400
              hover:bg-red-500/5
              transition
            "
          >
            <LogOut size={14} />
            Sign Out
          </button>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;