import AuthBanner from "../../components/auth/AuthBanner";
import RegisterForm from "../../components/auth/RegisterForm";

const Register = () => {
  return (
    <section className="min-h-screen text-white flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10">

      {/* Main Auth Card */}
      <div
        className="
          w-full
          max-w-[1400px]
          min-h-[760px]
          grid
          lg:grid-cols-2
          overflow-hidden
          rounded-3xl
          border
          border-cyan-400/20
          bg-slate-900/40
          shadow-[0_0_60px_rgba(8,145,178,0.12)]
        "
      >

        {/* ================= LEFT SIDE ================= */}
        <div
          className="
            relative
            flex
            items-center
            p-8
            sm:p-10
            lg:p-14
            bg-gradient-to-br
            from-blue-950
            via-slate-900
            to-slate-950
            border-b
            lg:border-b-0
            lg:border-r
            border-cyan-400/10
          "
        >
          <AuthBanner />
        </div>


        {/* ================= RIGHT SIDE ================= */}
        <div
          className="
            flex
            items-center
            justify-center
            p-8
            sm:p-10
            lg:p-14
            bg-slate-950/80
          "
        >
          <div className="w-full max-w-md mx-auto">
            <RegisterForm />
          </div>
        </div>

      </div>

    </section>
  );
};

export default Register;