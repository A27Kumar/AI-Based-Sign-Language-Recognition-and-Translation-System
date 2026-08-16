import { Link } from "react-router-dom";

const AuthLogo = () => {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2"
    >
      <div className="w-12 h-12 rounded-xl bg-cyan-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
        AI
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white">
          AI Translator
        </h2>

        <p className="text-sm text-slate-400">
          Sign Language Recognition
        </p>
      </div>
    </Link>
  );
};

export default AuthLogo;