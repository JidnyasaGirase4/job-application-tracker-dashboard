import React from "react";
import { motion } from "framer-motion";
import { FiFileText, FiPhone, FiXCircle, FiCheckCircle } from "react-icons/fi";

const stats = [
  { key: "total", label: "Total Applications", icon: FiFileText, gradient: "from-violet-600 to-purple-500" },
  { key: "Applied", label: "Applied", icon: FiFileText, gradient: "from-sky-400 to-teal-500" },
  { key: "Interview", label: "Interviews", icon: FiPhone, gradient: "from-amber-400 to-orange-500" },
  { key: "Offer", label: "Offers", icon: FiCheckCircle, gradient: "from-emerald-400 to-green-600" },
  { key: "Rejected", label: "Rejected", icon: FiXCircle, gradient: "from-rose-500 to-pink-600" },
];

export default function StatCards({ jobs }) {
  const counts = {
    total: jobs.length,
    Applied: jobs.filter((j) => j.status === "Applied").length,
    Interview: jobs.filter((j) => j.status === "Interview").length,
    Rejected: jobs.filter((j) => j.status === "Rejected").length,
    Offer: jobs.filter((j) => j.status === "Offer").length,
  };

  return (
    <div className="stat-cards">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        const count = counts[stat.key];
        return (
          <motion.div
            key={stat.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className={`stat-card group bg-gradient-to-br ${stat.gradient}`}
          >
            <div className="stat-card__decoration-top" />
            <div className="stat-card__decoration-bottom" />
            <div className="stat-card__content">
              <div className="stat-card__header">
                <span className="stat-card__label">{stat.label}</span>
                <div className="stat-card__icon-wrapper group-hover:scale-110">
                  <Icon className="stat-card__icon" />
                </div>
              </div>
              <p className="stat-card__count">{count}</p>
              {stat.key === "total" && jobs.length > 0 && (
                <p className="stat-card__info">
                  {counts.Offer > 0
                    ? `${Math.round((counts.Offer / jobs.length) * 100)}% success rate`
                    : "Keep applying!"}
                </p>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
