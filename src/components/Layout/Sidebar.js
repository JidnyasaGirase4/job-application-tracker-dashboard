import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiGrid,
  FiBriefcase,
  FiBarChart2,
  FiSettings,
  FiChevronLeft,
  FiChevronRight,
  FiZap,
  FiBookmark,
  FiCalendar,
  FiHelpCircle,
} from "react-icons/fi";

const mainNav = [
  { id: "dashboard", label: "Dashboard", icon: FiGrid },
  { id: "applications", label: "Applications", icon: FiBriefcase },
  { id: "analytics", label: "Analytics", icon: FiBarChart2 },
];

const secondaryNav = [
  { id: "saved", label: "Saved Jobs", icon: FiBookmark },
  { id: "calendar", label: "Calendar", icon: FiCalendar },
  { id: "help", label: "Help & Support", icon: FiHelpCircle },
];

const bottomNav = [
  { id: "settings", label: "Settings", icon: FiSettings },
];

const iconVariants = {
  idle: { scale: 1, rotate: 0 },
  hover: { scale: 1.2, rotate: -8, transition: { type: "spring", stiffness: 400, damping: 12 } },
  tap: { scale: 0.9, rotate: 0 },
  active: {
    scale: [1, 1.3, 1],
    rotate: [0, -15, 0],
    transition: { duration: 0.4, ease: "easeInOut" },
  },
};

const logoVariants = {
  idle: { rotate: 0 },
  hover: {
    rotate: [0, -10, 10, -5, 0],
    transition: { duration: 0.6, ease: "easeInOut" },
  },
};

const logoGlowVariants = {
  animate: {
    boxShadow: [
      "0 0 8px rgba(129,140,248,0.3)",
      "0 0 20px rgba(129,140,248,0.5)",
      "0 0 8px rgba(129,140,248,0.3)",
    ],
    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
  },
};

function NavSection({ items, collapsed, activeTab, setActiveTab, label }) {
  return (
    <div>
      <AnimatePresence>
        {!collapsed && label && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="sidebar__section-label"
          >
            {label}
          </motion.p>
        )}
      </AnimatePresence>
      <div className="sidebar__nav-group">
        {items.map((item, i) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`sidebar__nav-item ${
                isActive ? "sidebar__nav-item--active" : "sidebar__nav-item--inactive"
              }`}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              whileHover="hover"
              whileTap="tap"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="sidebar__nav-item-bg"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                />
              )}
              <motion.div
                className="sidebar__nav-icon-wrapper"
                variants={iconVariants}
                animate={isActive ? "active" : "idle"}
              >
                <Icon className="sidebar__nav-icon" />
              </motion.div>
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="sidebar__nav-label"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Active indicator dot */}
              {isActive && collapsed && (
                <motion.div
                  className="sidebar__active-dot"
                  layoutId="activeDot"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 25 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export default function Sidebar({ collapsed, setCollapsed, activeTab, setActiveTab }) {
  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 256 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      className="sidebar"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="sidebar__header">
        <motion.div
          className="sidebar__logo"
          variants={logoGlowVariants}
          animate="animate"
          whileHover="hover"
        >
          <motion.div variants={logoVariants}>
            <FiZap className="sidebar__logo-icon" />
          </motion.div>
        </motion.div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="sidebar__brand"
            >
              JobTracker
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <nav className="sidebar__nav">
        <NavSection
          items={mainNav}
          collapsed={collapsed}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          label="Menu"
        />
        <div className="sidebar__section-divider">
          <NavSection
            items={secondaryNav}
            collapsed={collapsed}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            label="Workspace"
          />
        </div>
      </nav>

      <div className="sidebar__bottom">
        <NavSection
          items={bottomNav}
          collapsed={collapsed}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <motion.button
          onClick={() => setCollapsed(!collapsed)}
          className={`sidebar__collapse-btn ${collapsed ? "sidebar__collapse-btn--centered" : ""}`}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
          whileTap={{ scale: 0.95 }}
        >
          {collapsed ? (
            <motion.div
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <FiChevronRight className="sidebar__collapse-icon" />
            </motion.div>
          ) : (
            <>
              <FiChevronLeft className="sidebar__collapse-icon" />
              <span className="sidebar__collapse-text">Collapse</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.aside>
  );
}
