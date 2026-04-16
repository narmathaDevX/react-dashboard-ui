import Sidebar from "../components/sidebar";
import Navbar from "../components/navbar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen relative overflow-hidden">

      {/* 🌌 BASE BACKGROUND */}
      <div
        className="
        absolute inset-0 -z-20

        bg-gradient-to-br 
        from-[#0f0c29] via-[#090617] to-[#020617]

        light:from-gray-100 light:via-white light:to-gray-100
      "
      ></div>

      {/* ✨ SOFT GLOW (balanced, not overpowering) */}
      <div className="absolute -z-10 top-[-100px] left-[-100px] w-[400px] h-[400px] bg-purple-600/20 blur-3xl rounded-full"></div>
      <div className="absolute -z-10 bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-pink-500/20 blur-3xl rounded-full"></div>

      {/* 🌊 WAVES (ONLY DARK MODE, toned down) */}
      <div className="absolute inset-0 -z-10 overflow-hidden light:hidden">

        <svg
          className="absolute bottom-0 w-full h-56 opacity-20 animate-wave"
          viewBox="0 0 1440 320"
        >
          <path
            fill="url(#waveGradient)"
            d="M0,160L60,149.3C120,139,240,117,360,112C480,107,600,117,720,149.3C840,181,960,235,1080,245.3C1200,256,1320,224,1380,208L1440,192L1440,320L0,320Z"
          />
        </svg>

        <svg
          className="absolute bottom-0 w-full h-64 opacity-10 animate-wave"
          viewBox="0 0 1440 320"
        >
          <path
            fill="url(#waveGradient)"
            d="M0,200L80,180C160,160,320,140,480,150C640,160,800,200,960,210C1120,220,1280,200,1360,190L1440,180L1440,320L0,320Z"
          />
        </svg>

        {/* gradient */}
        <svg width="0" height="0">
          <defs>
            <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>

      </div>

      {/* ⚡ Sidebar */}
      <Sidebar />

      {/* 📦 Main */}
      <div className="flex-1 flex flex-col relative z-10">

        <Navbar />

        {/* CONTENT AREA */}
        <main className="p-6 md:p-8 flex-1">
          {children}
        </main>

      </div>

    </div>
  );
};

export default DashboardLayout;