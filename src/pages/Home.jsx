import Chart from "../components/Chart";

const Home = () => {
  return (
    <div>

      {/* 🔥 Title */}
      <div className="relative inline-block mb-8">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
          Dashboard
        </h2>

        {/* glow */}
        <div className="absolute -z-10 w-48 h-12 bg-pink-500/30 blur-2xl"></div>
      </div>

      {/* 🚀 Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        {[
          { label: "Growth", value: "+24%", color: "text-green-400" },
          { label: "Visitors", value: "1.2K", color: "text-blue-400" },
          { label: "Sales", value: "320", color: "text-pink-400" },
          { label: "Conversion", value: "18%", color: "text-purple-400" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white/5 backdrop-blur-lg p-5 rounded-xl border border-white/10
            hover:scale-105 hover:-translate-y-1 
            hover:shadow-[0_10px_40px_rgba(0,0,0,0.6)]
            transition duration-300"
          >
            <p className="text-gray-400 text-sm">{item.label}</p>
            <h3 className={`${item.color} font-bold text-lg`}>
              {item.value}
            </h3>
          </div>
        ))}

      </div>

      {/* 💎 Main Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl 
        shadow-[0_0_30px_rgba(168,85,247,0.3)] 
        hover:scale-105 hover:-translate-y-1 
        hover:shadow-[0_0_60px_rgba(236,72,153,0.6)] transition duration-300">
          <p className="text-gray-400">Users</p>
          <h3 className="text-3xl text-purple-400 font-bold">120</h3>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl 
        shadow-[0_0_30px_rgba(236,72,153,0.3)] 
        hover:scale-105 hover:-translate-y-1 
        hover:shadow-[0_0_60px_rgba(236,72,153,0.6)] transition duration-300">
          <p className="text-gray-400">Revenue</p>
          <h3 className="text-3xl text-pink-400 font-bold">₹5000</h3>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl 
        shadow-[0_0_30px_rgba(59,130,246,0.3)] 
        hover:scale-105 hover:-translate-y-1 
        hover:shadow-[0_0_60px_rgba(59,130,246,0.6)] transition duration-300">
          <p className="text-gray-400">Orders</p>
          <h3 className="text-3xl text-blue-400 font-bold">75</h3>
        </div>

      </div>

      {/* 📊 Chart */}
      <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl 
      border border-white/10 p-6 rounded-2xl 
      shadow-[0_0_40px_rgba(59,130,246,0.2)]">

        <h3 className="mb-6 text-purple-400 text-lg font-semibold">
          Analytics
        </h3>

        <Chart />
      </div>

    </div>
  );
};

export default Home;