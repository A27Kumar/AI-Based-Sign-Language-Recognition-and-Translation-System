import { Activity } from "lucide-react";

import DashboardHeader from "../../components/dashboard/DashboardHeader";
import StatsCards from "../../components/dashboard/StatsCards";
import QuickActions from "../../components/dashboard/QuickActions";
import RecentActivity from "../../components/dashboard/RecentActivity";

const Dashboard = () => {
  return (
    <div className="min-h-[calc(100vh-88px)] bg-slate-950">

      <div className="w-full px-5 sm:px-7 lg:px-9 xl:px-10 py-8 lg:py-10">

        <div className="w-full max-w-[1500px] mx-auto">

          {/* ================= HEADER ================= */}
          <DashboardHeader />


          {/* ================= STATS ================= */}
          <section className="mt-9">
            <StatsCards />
          </section>


          {/* ================= RECENT + QUICK ACTIONS ================= */}
          <section className="mt-9">

            <div
              className="
                grid
                grid-cols-1
                xl:grid-cols-[minmax(0,1.7fr)_minmax(340px,0.95fr)]
                gap-7
                items-stretch
              "
            >

              <div className="min-w-0">
                <RecentActivity />
              </div>

              <div className="min-w-0">
                <QuickActions />
              </div>

            </div>

          </section>


          {/* ================= AI SYSTEM OVERVIEW ================= */}
          <section className="mt-9">

            <div
              className="
                bg-slate-900
                border
                border-slate-800
                rounded-3xl
                p-6
                sm:p-7
                lg:p-8
              "
            >

              {/* Header */}
              <div
                className="
                  flex
                  flex-col
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                  gap-5
                "
              >

                <div className="flex items-center gap-3">

                  <div
                    className="
                      w-11
                      h-11
                      rounded-xl
                      bg-cyan-500/10
                      border
                      border-cyan-400/10
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <Activity
                      size={20}
                      className="text-cyan-400"
                    />
                  </div>

                  <div>

                    <h2 className="text-xl font-bold text-white">
                      AI System Overview
                    </h2>

                    <p className="text-slate-500 text-sm mt-1">
                      Current recognition system status
                    </p>

                  </div>

                </div>


                {/* Status */}
                <div
                  className="
                    flex
                    items-center
                    gap-2
                    w-fit
                    px-3.5
                    py-2
                    rounded-xl
                    bg-green-500/10
                    border
                    border-green-500/20
                  "
                >

                  <span className="w-2 h-2 rounded-full bg-green-400" />

                  <span className="text-green-400 text-xs font-semibold">
                    System Ready
                  </span>

                </div>

              </div>


              {/* Status Cards */}
              <div
                className="
                  grid
                  grid-cols-1
                  md:grid-cols-3
                  gap-5
                  mt-7
                "
              >

                <div
                  className="
                    bg-slate-800/50
                    border
                    border-slate-700/70
                    rounded-2xl
                    p-5
                    min-h-[125px]
                  "
                >
                  <p className="text-slate-500 text-xs uppercase tracking-wider">
                    Recognition
                  </p>

                  <p className="text-white font-semibold mt-3">
                    Ready
                  </p>

                  <p className="text-slate-500 text-xs mt-1.5 leading-5">
                    Camera & image input available
                  </p>
                </div>


                <div
                  className="
                    bg-slate-800/50
                    border
                    border-slate-700/70
                    rounded-2xl
                    p-5
                    min-h-[125px]
                  "
                >
                  <p className="text-slate-500 text-xs uppercase tracking-wider">
                    Translation
                  </p>

                  <p className="text-white font-semibold mt-3">
                    Available
                  </p>

                  <p className="text-slate-500 text-xs mt-1.5 leading-5">
                    Sign to text translation
                  </p>
                </div>


                <div
                  className="
                    bg-slate-800/50
                    border
                    border-slate-700/70
                    rounded-2xl
                    p-5
                    min-h-[125px]
                  "
                >
                  <p className="text-slate-500 text-xs uppercase tracking-wider">
                    AI Engine
                  </p>

                  <p className="text-cyan-400 font-semibold mt-3">
                    Active
                  </p>

                  <p className="text-slate-500 text-xs mt-1.5 leading-5">
                    Recognition services ready
                  </p>
                </div>

              </div>

            </div>

          </section>


          {/* Bottom spacing */}
          <div className="h-10" />

        </div>

      </div>

    </div>
  );
};

export default Dashboard;