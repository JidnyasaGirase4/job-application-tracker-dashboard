import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, BarChart, Bar,
} from "recharts";
import { FiTrendingUp, FiClock, FiTarget, FiPercent } from "react-icons/fi";

const COLORS = {
  Applied: "#3b82f6",
  Interview: "#f59e0b",
  Offer: "#10b981",
  Rejected: "#ef4444",
};

const SOURCE_COLORS = ["#6366f1", "#06b6d4", "#f59e0b", "#10b981", "#ef4444", "#ec4899"];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-card" style={{ padding: "8px 12px", minWidth: "auto" }}>
        {label && <p style={{ fontSize: 11, color: "#9ca3af", marginBottom: 2 }}>{label}</p>}
        <p style={{ fontWeight: 600, fontSize: 13 }}>{payload[0].value} application{payload[0].value !== 1 ? "s" : ""}</p>
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage({ jobs }) {
  const analytics = useMemo(() => {
    // --- Weekly application timeline (last 8 weeks) ---
    const now = new Date();
    const weeks = [];
    for (let i = 7; i >= 0; i--) {
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - i * 7);
      weekStart.setHours(0, 0, 0, 0);
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 7);

      const count = jobs.filter((j) => {
        const d = new Date(j.dateApplied || j.createdAt);
        return d >= weekStart && d < weekEnd;
      }).length;

      weeks.push({
        label: weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        count,
      });
    }

    // --- Response rate ---
    const responded = jobs.filter((j) => j.status === "Interview" || j.status === "Offer" || j.status === "Rejected").length;
    const responseRate = jobs.length > 0 ? Math.round((responded / jobs.length) * 100) : 0;

    // --- Success rate ---
    const offers = jobs.filter((j) => j.status === "Offer").length;
    const successRate = jobs.length > 0 ? Math.round((offers / jobs.length) * 100) : 0;

    // --- Avg applications per week ---
    const dates = jobs.map((j) => new Date(j.dateApplied || j.createdAt).getTime()).filter(Boolean);
    let avgPerWeek = 0;
    if (dates.length > 1) {
      const earliest = Math.min(...dates);
      const latest = Math.max(...dates);
      const totalWeeks = Math.max(1, Math.ceil((latest - earliest) / (7 * 24 * 60 * 60 * 1000)));
      avgPerWeek = Math.round((jobs.length / totalWeeks) * 10) / 10;
    } else {
      avgPerWeek = jobs.length;
    }

    // --- Interview conversion rate ---
    const interviews = jobs.filter((j) => j.status === "Interview" || j.status === "Offer").length;
    const interviewRate = jobs.length > 0 ? Math.round((interviews / jobs.length) * 100) : 0;

    // --- Source breakdown ---
    const sourceCounts = {};
    jobs.forEach((j) => {
      const src = j.source || "Other";
      sourceCounts[src] = (sourceCounts[src] || 0) + 1;
    });
    const sourceData = Object.entries(sourceCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    // --- Top companies ---
    const companyCounts = {};
    jobs.forEach((j) => {
      const c = j.company || "Unknown";
      companyCounts[c] = (companyCounts[c] || 0) + 1;
    });
    const topCompanies = Object.entries(companyCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // --- Job type breakdown ---
    const typeCounts = {};
    jobs.forEach((j) => {
      const t = j.jobType || "Other";
      typeCounts[t] = (typeCounts[t] || 0) + 1;
    });
    const typeData = Object.entries(typeCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    return { weeks, responseRate, successRate, avgPerWeek, interviewRate, sourceData, topCompanies, typeData };
  }, [jobs]);

  if (jobs.length === 0) {
    return (
      <div className="analytics-empty">
        <p className="text-gray-400 text-sm text-center py-12">Add some applications to see your analytics.</p>
      </div>
    );
  }

  return (
    <div className="analytics">
      {/* Metric Cards Row */}
      <div className="analytics__metrics">
        {[
          { label: "Response Rate", value: `${analytics.responseRate}%`, icon: FiPercent, desc: "Applications with responses", gradient: "from-indigo-500 to-blue-600" },
          { label: "Interview Rate", value: `${analytics.interviewRate}%`, icon: FiTarget, desc: "Made it to interview", gradient: "from-amber-400 to-orange-500" },
          { label: "Success Rate", value: `${analytics.successRate}%`, icon: FiTrendingUp, desc: "Resulted in offers", gradient: "from-emerald-400 to-green-600" },
          { label: "Avg / Week", value: analytics.avgPerWeek, icon: FiClock, desc: "Applications per week", gradient: "from-rose-500 to-pink-600" },
        ].map((metric, i) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`stat-card bg-gradient-to-br ${metric.gradient}`}
            >
              <div className="stat-card__decoration-top" />
              <div className="stat-card__decoration-bottom" />
              <div className="stat-card__content">
                <div className="stat-card__header">
                  <span className="stat-card__label">{metric.label}</span>
                  <div className="stat-card__icon-wrapper">
                    <Icon className="stat-card__icon" />
                  </div>
                </div>
                <p className="stat-card__count">{metric.value}</p>
                <p className="stat-card__info">{metric.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Application Timeline */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="analytics__timeline-card chart-card">
        <h3 className="chart-card__title">Application Timeline (Last 8 Weeks)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={analytics.weeks}>
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9ca3af" }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9ca3af" }} allowDecimals={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={2.5} fill="url(#areaGrad)" dot={{ r: 4, fill: "#6366f1", strokeWidth: 0 }} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Source + Job Type Row */}
      <div className="analytics__breakdown-row">
        {/* Source Breakdown */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="chart-card">
          <h3 className="chart-card__title">Application Sources</h3>
          {analytics.sourceData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={analytics.sourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {analytics.sourceData.map((_, idx) => (
                      <Cell key={idx} fill={SOURCE_COLORS[idx % SOURCE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="chart-card__legend">
                {analytics.sourceData.map((item, idx) => (
                  <div key={item.name} className="chart-card__legend-item">
                    <div className="chart-card__legend-dot" style={{ backgroundColor: SOURCE_COLORS[idx % SOURCE_COLORS.length] }} />
                    {item.name} ({item.value})
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-gray-400 text-xs text-center py-8">No source data yet</p>
          )}
        </motion.div>

        {/* Job Type Breakdown */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="chart-card">
          <h3 className="chart-card__title">Job Types</h3>
          {analytics.typeData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={analytics.typeData} barSize={32} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9ca3af" }} allowDecimals={false} />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9ca3af" }} width={85} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "transparent" }} />
                <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                  {analytics.typeData.map((_, idx) => (
                    <Cell key={idx} fill={SOURCE_COLORS[idx % SOURCE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-400 text-xs text-center py-8">No type data yet</p>
          )}
        </motion.div>
      </div>

      {/* Top Companies */}
      {analytics.topCompanies.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="analytics__companies chart-card">
          <h3 className="chart-card__title">Top Companies Applied</h3>
          <div className="analytics__company-list">
            {analytics.topCompanies.map((company, idx) => (
              <div key={company.name} className="analytics__company-item">
                <div className="analytics__company-rank">{idx + 1}</div>
                <div className="analytics__company-info">
                  <span className="analytics__company-name">{company.name}</span>
                  <div className="analytics__company-bar-bg">
                    <motion.div
                      className="analytics__company-bar"
                      initial={{ width: 0 }}
                      animate={{ width: `${(company.count / analytics.topCompanies[0].count) * 100}%` }}
                      transition={{ delay: 0.4 + idx * 0.05, duration: 0.5 }}
                    />
                  </div>
                </div>
                <span className="analytics__company-count">{company.count}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
