import { Link } from "react-router-dom";
import Button from "../ui/Button";

const Navbar = () => {
  return (
    <header
      className="
        relative
        z-50
        w-full
        border-b
        border-slate-800/60
        bg-slate-950
      "
    >
      <div
        className="
          mx-auto
          flex
          h-20
          w-full
          max-w-[1500px]
          items-center
          justify-between
          px-6
          lg:px-10
          xl:px-14
        "
      >
        {/* ================= LOGO ================= */}
        <Link
          to="/"
          className="
            shrink-0
            text-3xl
            font-black
            tracking-wide
            transition
            duration-300
            hover:scale-105
          "
        >
          <span className="text-cyan-400 drop-shadow-[0_0_12px_#22d3ee]">
            AI
          </span>{" "}
          <span className="text-white">
            Translator
          </span>
        </Link>


        {/* ================= NAVIGATION ================= */}
        <nav
          className="
            hidden
            items-center
            gap-10
            text-sm
            font-medium
            text-slate-300
            md:flex
            lg:gap-12
          "
        >
          <Link
            to="/"
            className="
              transition
              duration-300
              hover:-translate-y-1
              hover:text-cyan-400
            "
          >
            Home
          </Link>

          <Link
            to="/recognition"
            className="
              transition
              duration-300
              hover:-translate-y-1
              hover:text-cyan-400
            "
          >
            Recognition
          </Link>

          <Link
            to="/dashboard"
            className="
              transition
              duration-300
              hover:-translate-y-1
              hover:text-cyan-400
            "
          >
            Dashboard
          </Link>

          <Link
            to="/history"
            className="
              transition
              duration-300
              hover:-translate-y-1
              hover:text-cyan-400
            "
          >
            History
          </Link>
        </nav>


        {/* ================= AUTH BUTTONS ================= */}
        <div className="flex shrink-0 items-center gap-3 lg:gap-4">

          <Link to="/login">
            <Button variant="secondary">
              Login
            </Button>
          </Link>

          <Link to="/register">
            <Button>
              Register
            </Button>
          </Link>

        </div>
      </div>
    </header>
  );
};

export default Navbar;