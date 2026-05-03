import React from "react";
import { motion } from "framer-motion";
import { FiSend, FiPhone, FiXCircle, FiCheckCircle, FiClock } from "react-icons/fi";

const statusIcons = {
  Applied: { icon: FiSend, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950/30" },
  Interview: { icon: FiPhone, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-950/30" },
  Rejected: { icon: FiXCircle, color: "text-red-500", bg: "bg-red-50 dark:bg-red-950/30" },
  Offer: { icon: FiCheckCircle, color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
};

const statusActions = {
  Applied: "Applied to",
  Interview: "Interview scheduled at",
  Rejected: "Rejected by",
  Offer: "Received offer from",
};

function timeAgo(dateStr) {
  if (!dateStr) return "";
  const now = new Date();
  const date = new Date(dateStr);
  const diff = Math.floor((now - date) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return date.toLocaleDateString();
}

export default function RecentActivity({ jobs }) {
  const recent = [...jobs]
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""))
    .slice(0, 5);

  if (recent.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="activity-card"
    >
      <div className="activity-card__header">
        <h3 className="activity-card__title">Recent Activity</h3>
        <FiClock className="activity-card__icon" />
      </div>
      <div className="activity-card__list">
        {recent.map((job, i) => {
          const config = statusIcons[job.status] || statusIcons.Applied;
          const Icon = config.icon;
          return (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * i }}
              className="activity-item group"
            >
              <div className={`activity-item__icon-wrapper group-hover:scale-110 ${config.bg}`}>
                <Icon className={`activity-item__icon ${config.color}`} />
              </div>
              <div className="activity-item__content">
                <p className="activity-item__text">
                  <span className="activity-item__action">{statusActions[job.status]}</span>{" "}
                  <span className="activity-item__company">{job.company}</span>
                </p>
                <p className="activity-item__role">{job.role}</p>
              </div>
              <span className="activity-item__time">{timeAgo(job.createdAt)}</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
