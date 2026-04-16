import { useEffect, useState } from "react";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(true);

  // 🔥 Load theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");

    if (saved === "light") {
      document.documentElement.classList.add("light");
      setDarkMode(false);
    } else {
      document.documentElement.classList.remove("light");
      setDarkMode(true);
    }
  }, []);

  // 🔥 Toggle
  const toggleTheme = () => {
    const isLight = document.documentElement.classList.contains("light");

    if (isLight) {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    } else {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    }
  };

  return (
    <div
      className="
      relative flex justify-between items-center

      px-6 py-4

      bg-white/10 light:bg-white/70
      backdrop-blur-xl

      border-b border-white/10 light:border-gray-200
    "
    >
      {/* ✨ Glow */}
      <div className="absolute right-20 top-2 w-32 h-20 bg-pink-500/20 blur-3xl rounded-full pointer-events-none"></div>

      {/* 🔥 Title */}
      <h1
        className="
        text-lg font-semibold tracking-wide

        text-purple-300 light:text-purple-700
      "
      >
        Admin Panel
      </h1>

      {/* 🚀 Right Side */}
      <div className="flex items-center gap-4">

        {/* 🌙 Toggle (UPGRADED BUTTON) */}
        <button
          onClick={toggleTheme}
          className="
          w-10 h-10 flex items-center justify-center

          rounded-lg

          bg-white/10 light:bg-gray-200
          hover:bg-white/20 light:hover:bg-gray-300

          transition
        "
        >
          {darkMode ? "🌙" : "☀️"}
        </button>

        {/* 🔔 Notification */}
        <div
          className="
          w-10 h-10 flex items-center justify-center
          rounded-lg

          bg-white/5 light:bg-gray-200
          hover:bg-white/10 light:hover:bg-gray-300

          cursor-pointer transition
        "
        >
          🔔
        </div>

        {/* 👤 Profile */}
        <div
          className="
          w-10 h-10 rounded-full

          bg-gradient-to-r from-purple-500 to-pink-500

          shadow-[0_0_15px_rgba(168,85,247,0.6)]

          cursor-pointer
        "
        ></div>

      </div>
    </div>
  );
};

export default Navbar;