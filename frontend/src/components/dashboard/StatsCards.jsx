import {
  ScanSearch,
  CheckCircle2,
  Target,
  Activity,
} from "lucide-react";

const stats = [
  {
    title: "Total Predictions",
    value: "0",
    description: "Total sign recognitions",
    icon: ScanSearch,
  },
  {
    title: "Successful",
    value: "0",
    description: "Successfully recognized",
    icon: CheckCircle2,
  },
  {
    title: "Accuracy",
    value: "98%",
    description: "Recognition accuracy",
    icon: Target,
  },
  {
    title: "Active Sessions",
    value: "0",
    description: "Current recognition sessions",
    icon: Activity,
  },
];

const StatsCards = () => {
  return (
    <div
      className="
        grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-4
        gap-6
        w-full
      "
    >
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="
              group
              w-full
              min-h-[175px]
              bg-slate-900
              border
              border-slate-800
              rounded-2xl
              p-7
              flex
              flex-col
              justify-between
              shadow-lg
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-cyan-400/30
              hover:shadow-[0_15px_40px_rgba(8,145,178,0.08)]
            "
          >
            {/* Top Section */}
            <div className="flex items-start justify-between gap-5">
              
              {/* Text */}
              <div className="min-w-0">
                <p
                  className="
                    text-slate-500
                    text-xs
                    font-semibold
                    uppercase
                    tracking-[1.5px]
                  "
                >
                  {stat.title}
                </p>

                <h2
                  className="
                    text-4xl
                    font-extrabold
                    text-white
                    mt-4
                    leading-none
                  "
                >
                  {stat.value}
                </h2>
              </div>

              {/* Icon */}
              <div
                className="
                  w-12
                  h-12
                  shrink-0
                  rounded-xl
                  bg-cyan-500/10
                  border
                  border-cyan-400/10
                  flex
                  items-center
                  justify-center
                  group-hover:bg-cyan-500/15
                  group-hover:border-cyan-400/20
                  transition-all
                  duration-300
                "
              >
                <Icon
                  size={22}
                  strokeWidth={2}
                  className="text-cyan-400"
                />
              </div>
            </div>

            {/* Bottom Description */}
            <div className="pt-6">
              <div className="w-full h-px bg-slate-800 mb-4" />

              <p
                className="
                  text-slate-500
                  text-sm
                  leading-5
                "
              >
                {stat.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;