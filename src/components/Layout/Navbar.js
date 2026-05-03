import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiSun, FiMoon, FiLogOut, FiBell, FiSearch, FiMenu, FiX } from "react-icons/fi";

export default function Navbar({ searchTerm, setSearchTerm, onMenuToggle, jobs = [] }) {
  const { currentUser, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("pointerdown", handleClick);
    return () => document.removeEventListener("pointerdown", handleClick);
  }, []);

  async function handleLogout() {
    try {
      await logout();
      navigate("/login");
    } catch {
      console.error("Failed to log out");
    }
  }

  const initials = currentUser?.email
    ? currentUser.email.substring(0, 2).toUpperCase()
    : "U";

  // Build notifications from recent jobs
  const notifications = [...jobs]
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""))
    .slice(0, 6)
    .map((job) => {
      const actions = {
        Applied: "You applied to",
        Interview: "Interview scheduled at",
        Rejected: "Update from",
        Offer: "Offer received from",
      };
      return {
        id: job.id,
        text: `${actions[job.status] || "Update from"} ${job.company}`,
        sub: job.role,
        time: timeAgo(job.createdAt),
        status: job.status,
      };
    });

  const unreadCount = notifications.length;

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <div className="navbar__left">
          <button onClick={onMenuToggle} className="navbar__menu-btn" aria-label="Toggle menu">
            <FiMenu className="navbar__menu-icon" />
          </button>
          <div className="navbar__search">
            <FiSearch className="navbar__search-icon" />
            <input
              type="text"
              placeholder="Search applications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="navbar__search-input"
              aria-label="Search applications"
            />
          </div>
        </div>

        <div className="navbar__right">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggle}
            className="navbar__icon-btn"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? (
              <FiSun className="navbar__theme-icon--sun" />
            ) : (
              <FiMoon className="navbar__theme-icon--moon" />
            )}
          </motion.button>

          {/* Notification Bell */}
          <div ref={notifRef} className="notif-wrapper">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowNotifications(!showNotifications)}
              className="navbar__icon-btn notif-btn"
              aria-label="Notifications"
            >
              <FiBell className="navbar__bell-icon" />
              {unreadCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="navbar__bell-dot"
                >
                  {unreadCount}
                </motion.span>
              )}
            </motion.button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="notif-panel"
                >
                  <div className="notif-panel__header">
                    <h3 className="notif-panel__title">Notifications</h3>
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="notif-panel__close"
                      aria-label="Close notifications"
                    >
                      <FiX className="notif-panel__close-icon" />
                    </button>
                  </div>

                  <div className="notif-panel__list">
                    {notifications.length === 0 ? (
                      <div className="notif-panel__empty">
                        <FiBell className="notif-panel__empty-icon" />
                        <p>No notifications yet</p>
                        <span>Your activity will appear here</span>
                      </div>
                    ) : (
                      notifications.map((notif, i) => (
                        <motion.div
                          key={notif.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.04 }}
                          className="notif-item"
                        >
                          <div className={`notif-item__dot notif-item__dot--${notif.status.toLowerCase()}`} />
                          <div className="notif-item__content">
                            <p className="notif-item__text">{notif.text}</p>
                            <p className="notif-item__sub">{notif.sub}</p>
                          </div>
                          <span className="notif-item__time">{notif.time}</span>
                        </motion.div>
                      ))
                    )}
                  </div>

                  {notifications.length > 0 && (
                    <div className="notif-panel__footer">
                      <button
                        onClick={() => setShowNotifications(false)}
                        className="notif-panel__footer-btn"
                      >
                        Mark all as read
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="navbar__divider" />

          <div className="navbar__user">
            <div className="navbar__avatar">{initials}</div>
            <p className="navbar__email">{currentUser?.email}</p>
          </div>

          <button onClick={handleLogout} className="navbar__logout-btn" aria-label="Logout">
            <FiLogOut className="navbar__logout-icon" />
          </button>
        </div>
      </div>
    </header>
  );
}

function timeAgo(dateStr) {
  if (!dateStr) return "";
  const now = new Date();
  const date = new Date(dateStr);
  const diff = Math.floor((now - date) / 1000);
  if (diff < 60) return "now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d`;
  return date.toLocaleDateString();
}
