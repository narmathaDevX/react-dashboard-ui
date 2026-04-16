import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const menu = [
    { name: "Home", path: "/", icon: "🏠" },
    { name: "Users", path: "/users", icon: "👥" },
    { name: "Settings", path: "/settings", icon: "⚙️" },
  ];

  return (
    <div
      className="
      w-64 h-screen relative flex flex-col justify-between

      bg-gradient-to-b from-black via-purple-900/40 to-black
      light:bg-white

      backdrop-blur-2xl
      border-r border-white/10 light:border-gray-200

      px-6 py-8
    "
    >
      {/* 🌟 Logo / Title */}
      <div>
        <h2
          className="
          text-2xl font-bold mb-10 tracking-wide

          text-purple-400 light:text-purple-600
        "
        >
          Dashboard
        </h2>

        {/* 🚀 Menu */}
        <ul className="space-y-3">
          {menu.map((item) => {
            const active = location.pathname === item.path;

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`
                  relative flex items-center gap-3 px-4 py-3 rounded-xl
                  transition-all duration-300

                  ${
                    active
                      ? `
                        bg-gradient-to-r from-purple-500/20 to-pink-500/20
                        text-white light:text-purple-700
                        shadow-[0_0_20px_rgba(168,85,247,0.5)]
                      `
                      : `
                        text-gray-400 light:text-gray-600
                        hover:bg-white/10 light:hover:bg-gray-100
                        hover:text-white light:hover:text-purple-600
                        hover:translate-x-1
                      `
                  }
                `}
                >
                  {/* Icon */}
                  <span className="text-lg">{item.icon}</span>

                  {/* Text */}
                  <span className="font-medium">{item.name}</span>

                  {/* Active glow bar */}
                  {active && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-purple-400 to-pink-500 rounded-r-full"></div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* 👇 Bottom Section (NEW — makes UI premium) */}
      <div className="mt-10">
        <div
          className="
          p-4 rounded-xl text-sm

          bg-white/5 light:bg-gray-100
          border border-white/10 light:border-gray-200

          text-gray-300 light:text-gray-600
        "
        >
          <p className="font-semibold mb-1">Upgrade</p>
          <p className="text-xs opacity-70">
            Get premium features 🚀
          </p>
        </div>
      </div>

      {/* ✨ Glow */}
      <div className="absolute bottom-10 left-6 right-6 h-20 bg-purple-500/10 blur-2xl rounded-full pointer-events-none"></div>
    </div>
  );
};

export default Sidebar;