import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 mt-24">
      <div className="max-w-7xl mx-auto px-8 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Logo */}
          <div>
            <h2 className="text-2xl font-bold">
              <span className="text-cyan-400">AI</span>{" "}
              <span className="text-white">Translator</span>
            </h2>

            <p className="text-slate-400 mt-4 leading-7">
              AI Powered Sign Language Recognition &
              Translation System for seamless communication.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-slate-400">

              <Link to="/" className="hover:text-cyan-400">
                Home
              </Link>

              <Link to="/recognition" className="hover:text-cyan-400">
                Recognition
              </Link>

              <Link to="/dashboard" className="hover:text-cyan-400">
                Dashboard
              </Link>

              <Link to="/history" className="hover:text-cyan-400">
                History
              </Link>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Contact
            </h3>

            <p className="text-slate-400">
              support@aitranslator.com
            </p>

            <p className="text-slate-400 mt-2">
              AI Based Sign Language Project
            </p>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-slate-500">
          © 2026 AI Sign Language Recognition & Translation System. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;