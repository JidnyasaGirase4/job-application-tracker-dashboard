import React from "react";
import { motion } from "framer-motion";
import {
  PieChart, Pie, Cell, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
} from "recharts";

const COLORS = {
  Applied: "#3b82f6",
  Interview: "#f59e0b",
  Offer: "#10b981",
  Rejected: "#ef4444",
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-card" style={{ padding: "8px 12px" }}>
        <p style={{ fontWeight: 500, fontSize: 13 }}>{payload[0].name}: {payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function Charts({ jobs }) {
  const data = [
    { name: "Applied", value: jobs.filter((j) => j.status === "Applied").length },
    { name: "Interview", value: jobs.filter((j) => j.status === "Interview").length },
    { name: "Offer", value: jobs.filter((j) => j.status === "Offer").length },
    { name: "Rejected", value: jobs.filter((j) => j.status === "Rejected").length },
  ].filter((d) => d.value > 0);

  if (jobs.length === 0) return null;

  return (
    <div className="charts-grid">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="chart-card"
      >
        <h3 className="chart-card__title">Status Distribution</h3>
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={70}
              paddingAngle={4}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={COLORS[entry.name]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="chart-card__legend">
          {data.map((item) => (
            <div key={item.name} className="chart-card__legend-item">
              <div
                className="chart-card__legend-dot"
                style={{ backgroundColor: COLORS[item.name] }}
              />
              {item.name}
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="chart-card"
      >
        <h3 className="chart-card__title">Applications Overview</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data} barSize={40}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9ca3af" }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9ca3af" }} allowDecimals={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "transparent" }} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={COLORS[entry.name]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
