import {
  Bell,
  Search,
  UserRound,
} from "lucide-react";

const Topbar = () => {
  return (
    <header
      className="
        h-[88px]
        w-full
        shrink-0
        px-5
        sm:px-7
        lg:px-9
        xl:px-10
        flex
        items-center
        justify-between
        bg-slate-950
        border-b
        border-slate-800
        sticky
        top-0
        z-20
      "
    >

      {/* ================= SEARCH ================= */}
      <div className="hidden md:block w-full max-w-[420px]">

        <div className="relative">

          <Search
            size={17}
            className="
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              text-slate-600
            "
          />

          <input
            type="text"
            placeholder="Search dashboard..."
            className="
              w-full
              h-11
              pl-11
              pr-4
              rounded-xl
              bg-slate-900
              border
              border-slate-800
              text-sm
              text-white
              placeholder:text-slate-600
              outline-none
              transition
              focus:border-cyan-400/40
            "
          />

        </div>

      </div>


      {/* ================= RIGHT SIDE ================= */}
      <div className="flex items-center gap-4 ml-auto">

        {/* Notification */}
        <button
          type="button"
          className="
            relative
            w-10
            h-10
            rounded-xl
            bg-slate-900
            border
            border-slate-800
            flex
            items-center
            justify-center
            hover:border-cyan-400/30
            transition
          "
        >

          <Bell
            size={17}
            className="text-slate-400"
          />

          <span
            className="
              absolute
              top-2
              right-2
              w-1.5
              h-1.5
              rounded-full
              bg-cyan-400
            "
          />

        </button>


        {/* User */}
        <div className="
          hidden
          sm:flex
          items-center
          gap-3
          pl-4
          border-l
          border-slate-800
        ">

          <div className="
            w-9
            h-9
            rounded-xl
            bg-cyan-500/10
            border
            border-cyan-400/20
            flex
            items-center
            justify-center
          ">

            <UserRound
              size={17}
              className="text-cyan-400"
            />

          </div>

          <div>

            <p className="text-sm text-white font-medium">
              User
            </p>

            <p className="text-[11px] text-slate-500 mt-0.5">
              Account
            </p>

          </div>

        </div>

      </div>

    </header>
  );
};

export default Topbar;