import {
  Camera,
  Upload,
  History,
  Languages,
  ArrowUpRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const actions = [
  {
    title: "Start Recognition",
    description: "Use your camera to recognize signs",
    icon: Camera,
    color: "cyan",
    path: "/recognition",
  },
  {
    title: "Upload Image",
    description: "Recognize a sign from an image",
    icon: Upload,
    color: "blue",
    path: "/recognition",
    upload: true,
  },
  {
    title: "View History",
    description: "Check your previous recognitions",
    icon: History,
    color: "purple",
    path: "/history",
  },
  {
    title: "Translation",
    description: "Translate recognized signs",
    icon: Languages,
    color: "orange",
    path: "/recognition",
    translate: true,
  },
];

const QuickActions = () => {
  const navigate = useNavigate();

  const handleAction = (action) => {
    if (action.upload) {
      navigate("/recognition", {
        state: {
          openUpload: true,
        },
      });
    } else if (action.translate) {
      navigate("/recognition", {
        state: {
          openTranslate: true,
        },
      });
    } else {
      navigate(action.path);
    }
  };

  const iconStyles = {
    cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-400/10",
    blue: "bg-blue-500/10 text-blue-400 border-blue-400/10",
    purple: "bg-purple-500/10 text-purple-400 border-purple-400/10",
    orange: "bg-orange-500/10 text-orange-400 border-orange-400/10",
  };

  return (
    <div
      className="
        w-full
        h-full
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        p-6
        sm:p-7
        shadow-xl
      "
    >
      {/* Header */}
      <div className="mb-7">
        <h2 className="text-xl font-bold text-white">
          Quick Actions
        </h2>

        <p className="text-slate-500 text-sm mt-2">
          Start your next recognition task
        </p>
      </div>

      {/* Action List */}
      <div className="space-y-3">

        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              onClick={() => handleAction(action)}
              className="
                group
                w-full
                min-h-[64px]
                flex
                items-center
                gap-4
                px-4
                py-3
                rounded-2xl
                bg-slate-800/50
                border
                border-slate-700/70
                text-left
                transition-all
                duration-300
                hover:bg-slate-800
                hover:border-cyan-400/20
                hover:-translate-y-0.5
              "
            >
              {/* Icon */}
              <div
                className={`
                  w-10
                  h-10
                  shrink-0
                  rounded-xl
                  border
                  flex
                  items-center
                  justify-center
                  ${iconStyles[action.color]}
                `}
              >
                <Icon
                  size={19}
                  strokeWidth={2}
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">

                <h3 className="text-sm font-semibold text-white">
                  {action.title}
                </h3>

                <p className="text-xs text-slate-500 mt-1 leading-4">
                  {action.description}
                </p>

              </div>

              {/* Arrow */}
              <ArrowUpRight
                size={18}
                className="
                  shrink-0
                  text-slate-700
                  group-hover:text-cyan-400
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                  transition-all
                  duration-300
                "
              />
            </button>
          );
        })}

      </div>
    </div>
  );
};

export default QuickActions;