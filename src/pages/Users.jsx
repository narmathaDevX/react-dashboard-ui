const users = [
  { id: 1, name: "John Doe", email: "john@gmail.com", role: "Admin" },
  { id: 2, name: "Jane Smith", email: "jane@gmail.com", role: "User" },
  { id: 3, name: "Alex Ray", email: "alex@gmail.com", role: "Editor" },
];

const Users = () => {
  return (
    <div>

      {/* 🔥 Title */}
      <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
        Users
      </h2>

      {/* 🔍 Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search users..."
          className="
          w-full p-3 rounded-xl

          bg-white/5 backdrop-blur-lg
          border border-white/10

          focus:outline-none focus:ring-2 focus:ring-purple-500/50

          placeholder:text-gray-400
        "
        />
      </div>

      {/* 📊 Table Container */}
      <div
        className="
        rounded-2xl overflow-hidden

        bg-white/5 backdrop-blur-xl
        border border-white/10

        shadow-xl shadow-black/20
      "
      >

        <table className="w-full text-left">

          {/* 🔥 Header */}
          <thead className="bg-white/10">
            <tr className="text-gray-300 text-sm">
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
            </tr>
          </thead>

          {/* 🚀 Body */}
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="
                border-t border-white/10

                hover:bg-white/10
                transition
              "
              >
                <td className="p-4 font-medium">{user.name}</td>

                <td className="p-4 text-gray-400">
                  {user.email}
                </td>

                <td className="p-4">
                  <span
                    className="
                    px-3 py-1 rounded-full text-xs font-medium

                    bg-purple-500/20 text-purple-400
                  "
                  >
                    {user.role}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default Users;