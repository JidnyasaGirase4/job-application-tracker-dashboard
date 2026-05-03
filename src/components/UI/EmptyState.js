import React from "react";
import { motion } from "framer-motion";
import { FiBriefcase, FiPlus } from "react-icons/fi";

export default function EmptyState({ onAdd }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="empty-state"
    >
      <div className="empty-state__icon-wrapper">
        <div className="empty-state__icon-bg">
          <FiBriefcase className="empty-state__icon" />
        </div>
        <div className="empty-state__icon-badge">
          <FiPlus className="empty-state__icon-badge-icon" />
        </div>
      </div>
      <h3 className="empty-state__title">No applications yet</h3>
      <p className="empty-state__desc">
        Start tracking your job applications. Add your first application to see
        your progress here.
      </p>
      <button onClick={onAdd} className="empty-state__btn">
        <FiPlus className="empty-state__btn-icon" />
        Add Your First Application
      </button>
    </motion.div>
  );
}
