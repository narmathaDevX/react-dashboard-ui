const Settings = () => {
  return (
    <div>

      {/* 🔥 Title */}
      <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
        Settings
      </h2>

      {/* 💎 Form Card */}
      <div
        className="
        max-w-xl

        bg-white/5 backdrop-blur-xl
        border border-white/10

        p-8 rounded-2xl

        shadow-xl shadow-black/20
      "
      >

        <div className="space-y-6">

          {/* Name */}
          <div>
            <label className="block mb-2 text-sm text-gray-400">
              Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              className="
              w-full p-3 rounded-xl

              bg-white/10
              border border-white/10

              focus:outline-none focus:ring-2 focus:ring-purple-500/50

              placeholder:text-gray-500
            "
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm text-gray-400">
              Email
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              className="
              w-full p-3 rounded-xl

              bg-white/10
              border border-white/10

              focus:outline-none focus:ring-2 focus:ring-purple-500/50

              placeholder:text-gray-500
            "
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm text-gray-400">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="
              w-full p-3 rounded-xl

              bg-white/10
              border border-white/10

              focus:outline-none focus:ring-2 focus:ring-pink-500/50

              placeholder:text-gray-500
            "
            />
          </div>

          {/* Button */}
          <button
            className="
            w-full mt-4 py-3 rounded-xl font-medium

            bg-gradient-to-r from-purple-500 to-pink-500
            text-white

            hover:scale-[1.02]
            hover:shadow-[0_0_25px_rgba(236,72,153,0.6)]

            transition duration-300
          "
          >
            Save Changes
          </button>

        </div>
      </div>

    </div>
  );
};

export default Settings;