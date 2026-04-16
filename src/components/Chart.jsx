import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "Jan", value: 30 },
  { name: "Feb", value: 50 },
  { name: "Mar", value: 40 },
  { name: "Apr", value: 70 },
  { name: "May", value: 60 },
];

const ChartComponent = () => {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data}>

        {/* 🔥 Gradient */}
        <defs>
          <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>

          {/* 🔥 Glow effect */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Clean axes */}
        <XAxis dataKey="name" stroke="#666" />
        <YAxis stroke="#666" />

        {/* 🔥 Tooltip upgrade */}
        <Tooltip
          contentStyle={{
            background: "rgba(0,0,0,0.8)",
            border: "none",
            borderRadius: "10px",
            color: "#fff",
          }}
          cursor={{ stroke: "#888", strokeDasharray: "3 3" }}
        />

        {/* 🔥 Line with glow */}
        <Line
          type="monotone"
          dataKey="value"
          stroke="url(#colorGradient)"
          strokeWidth={3}
          dot={{ r: 4, fill: "#fff" }}
          activeDot={{ r: 6 }}
          filter="url(#glow)"
        />

      </LineChart>
    </ResponsiveContainer>
  );
};

export default ChartComponent;