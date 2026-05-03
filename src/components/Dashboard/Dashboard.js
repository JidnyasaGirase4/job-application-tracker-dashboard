import React, { useState, useEffect, useCallback } from "react";
import {
  collection, addDoc, updateDoc, deleteDoc, doc, query, where, onSnapshot,
} from "firebase/firestore";
import { db } from "../../firebase/config";
import { useAuth } from "../../contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

import Sidebar from "../Layout/Sidebar";
import Navbar from "../Layout/Navbar";
import StatCards from "./StatCards";
import Charts from "./Charts";
import RecentActivity from "./RecentActivity";
import AnalyticsPage from "./AnalyticsPage";
import JobTable from "../Jobs/JobTable";
import JobForm from "../Jobs/JobForm";
import Modal from "../UI/Modal";
import EmptyState from "../UI/EmptyState";
import { DashboardSkeleton } from "../UI/Skeleton";

import { FiPlus, FiBookmark, FiCalendar, FiMail, FiMapPin, FiPhone, FiBriefcase as FiBriefcaseIcon } from "react-icons/fi";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [savedJobIds, setSavedJobIds] = useState(() => {
    const stored = localStorage.getItem("savedJobIds");
    return stored ? JSON.parse(stored) : [];
  });
  const { currentUser } = useAuth();

  useEffect(() => {
    const q = query(
      collection(db, "jobs"),
      where("userId", "==", currentUser.uid)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const jobsData = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
      setJobs(jobsData);
      setLoading(false);
    });
    return unsubscribe;
  }, [currentUser.uid]);

  const filterJobs = useCallback(() => {
    let result = [...jobs];
    if (statusFilter !== "All") {
      result = result.filter((j) => j.status === statusFilter);
    }
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (j) => j.company.toLowerCase().includes(term) || j.role.toLowerCase().includes(term)
      );
    }
    setFilteredJobs(result);
  }, [jobs, statusFilter, searchTerm]);

  useEffect(() => { filterJobs(); }, [filterJobs]);

  async function handleAddJob(formData) {
    try {
      await addDoc(collection(db, "jobs"), {
        ...formData, userId: currentUser.uid, createdAt: new Date().toISOString(),
      });
      setShowModal(false);
      toast.success("Application added successfully");
    } catch { toast.error("Failed to add application"); }
  }

  async function handleUpdateJob(formData) {
    try {
      await updateDoc(doc(db, "jobs", editingJob.id), formData);
      setEditingJob(null);
      toast.success("Application updated");
    } catch { toast.error("Failed to update application"); }
  }

  async function handleDeleteJob(jobId) {
    if (window.confirm("Delete this application?")) {
      try {
        await deleteDoc(doc(db, "jobs", jobId));
        toast.success("Application deleted");
      } catch { toast.error("Failed to delete application"); }
    }
  }

  async function handleStatusChange(jobId, newStatus) {
    try {
      await updateDoc(doc(db, "jobs", jobId), { status: newStatus });
      toast.success(`Status updated to ${newStatus}`);
    } catch { toast.error("Failed to update status"); }
  }

  function handleSaveJob(jobId) {
    setSavedJobIds((prev) => {
      const updated = prev.includes(jobId)
        ? prev.filter((id) => id !== jobId)
        : [...prev, jobId];
      localStorage.setItem("savedJobIds", JSON.stringify(updated));
      if (updated.includes(jobId)) {
        toast.success("Job saved!");
      } else {
        toast("Job removed from saved", { icon: "🗑️" });
      }
      return updated;
    });
  }

  const savedJobs = jobs.filter((job) => savedJobIds.includes(job.id));

  function handleEdit(job) { setEditingJob(job); }

  function handleTabChange(tab) {
    setActiveTab(tab);
    setMobileSidebar(false);
  }

  const sidebarWidth = sidebarCollapsed ? 72 : 256;

  // Responsive: track if desktop
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 1024 : false
  );

  useEffect(() => {
    function handleResize() {
      setIsDesktop(window.innerWidth >= 1024);
      if (window.innerWidth >= 1024) setMobileSidebar(false);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="dashboard">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          activeTab={activeTab}
          setActiveTab={handleTabChange}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebar && (
        <>
          <div className="sidebar-overlay" onClick={() => setMobileSidebar(false)} />
          <div className="sidebar--mobile">
            <Sidebar
              collapsed={false}
              setCollapsed={() => setMobileSidebar(false)}
              activeTab={activeTab}
              setActiveTab={handleTabChange}
            />
          </div>
        </>
      )}

      {/* Main Content */}
      <motion.div
        className="dashboard__main"
        style={{ marginLeft: isDesktop ? sidebarWidth : 0 }}
      >
        <Navbar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onMenuToggle={() => setMobileSidebar(!mobileSidebar)}
          jobs={jobs}
        />

        <main className="dashboard__content">
          {loading ? (
            <DashboardSkeleton />
          ) : (
            <AnimatePresence mode="wait">
              {/* Dashboard Tab */}
              {activeTab === "dashboard" && (
                <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="dashboard__section">
                  <div className="page-header">
                    <div>
                      <h1 className="page-header__title">Dashboard</h1>
                      <p className="page-header__subtitle">Track and manage your job applications</p>
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowModal(true)} className="page-header__action">
                      <FiPlus className="page-header__action-icon" />
                      <span className="page-header__action-text">Add Application</span>
                    </motion.button>
                  </div>
                  <StatCards jobs={jobs} />
                  <div className="dashboard__charts-activity">
                    <div className="dashboard__charts-col">
                      <Charts jobs={jobs} />
                    </div>
                    <div>
                      <RecentActivity jobs={jobs} />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Applications Tab */}
              {activeTab === "applications" && (
                <motion.div key="applications" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="dashboard__section">
                  <div className="page-header">
                    <div>
                      <h1 className="page-header__title">Applications</h1>
                      <p className="page-header__subtitle">{filteredJobs.length} application{filteredJobs.length !== 1 ? "s" : ""}</p>
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowModal(true)} className="page-header__action">
                      <FiPlus className="page-header__action-icon" />
                      Add Application
                    </motion.button>
                  </div>
                  {jobs.length === 0 ? (
                    <EmptyState onAdd={() => setShowModal(true)} />
                  ) : (
                    <JobTable jobs={filteredJobs} onEdit={handleEdit} onDelete={handleDeleteJob} onStatusChange={handleStatusChange} statusFilter={statusFilter} setStatusFilter={setStatusFilter} searchTerm={searchTerm} setSearchTerm={setSearchTerm} onSave={handleSaveJob} savedJobIds={savedJobIds} />
                  )}
                </motion.div>
              )}

              {/* Analytics Tab */}
              {activeTab === "analytics" && (
                <motion.div key="analytics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="dashboard__section">
                  <div>
                    <h1 className="page-header__title">Analytics</h1>
                    <p className="page-header__subtitle">Visualize your job search progress</p>
                  </div>
                  <AnalyticsPage jobs={jobs} />
                </motion.div>
              )}

              {/* Settings Tab */}
              {activeTab === "settings" && (
                <motion.div key="settings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="dashboard__section">
                  <div>
                    <h1 className="page-header__title">Settings</h1>
                    <p className="page-header__subtitle">Manage your profile & account</p>
                  </div>

                  {/* Candidate Profile Card */}
                  <div className="candidate-card">
                    <div className="candidate-card__banner" />
                    <div className="candidate-card__body">
                      <div className="candidate-card__avatar">
                        <span className="candidate-card__avatar-text">
                          {currentUser?.email?.substring(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <div className="candidate-card__info">
                        <h2 className="candidate-card__name">Jidnyasa Girase</h2>
                        <p className="candidate-card__role">Frontend Developer </p>
                      </div>
                    </div>

                    <div className="candidate-card__details">
                      <div className="candidate-detail">
                        <FiMail className="candidate-detail__icon" />
                        <div>
                          <p className="candidate-detail__label">Email</p>
                          <p className="candidate-detail__value">{currentUser?.email}</p>
                        </div>
                      </div>
                      <div className="candidate-detail">
                        <FiMapPin className="candidate-detail__icon" />
                        <div>
                          <p className="candidate-detail__label">Location</p>
                          <p className="candidate-detail__value">Bangalore, India</p>
                        </div>
                      </div>
                      <div className="candidate-detail">
                        <FiPhone className="candidate-detail__icon" />
                        <div>
                          <p className="candidate-detail__label">Phone</p>
                          <p className="candidate-detail__value">+91 XXXXX XXXXX</p>
                        </div>
                      </div>
                      <div className="candidate-detail">
                        <FiBriefcaseIcon className="candidate-detail__icon" />
                        <div>
                          <p className="candidate-detail__label">Experience</p>
                          <p className="candidate-detail__value">1+ Years</p>
                        </div>
                      </div>
                    </div>

                    <div className="candidate-card__skills">
                      <p className="candidate-card__skills-title">Skills</p>
                      <div className="candidate-card__skills-list">
                        {["React.js", "JavaScript", "TypeScript", "HTML/CSS", "Tailwind CSS", "Node.js", "Firebase", "Git"].map((skill) => (
                          <span key={skill} className="candidate-card__skill-tag">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Stats Summary */}
                  <div className="candidate-stats">
                    <div className="candidate-stats__item">
                      <p className="candidate-stats__number">{jobs.length}</p>
                      <p className="candidate-stats__label">Total Applied</p>
                    </div>
                    <div className="candidate-stats__item">
                      <p className="candidate-stats__number">{jobs.filter(j => j.status === "Interview").length}</p>
                      <p className="candidate-stats__label">Interviews</p>
                    </div>
                    <div className="candidate-stats__item">
                      <p className="candidate-stats__number">{jobs.filter(j => j.status === "Offer").length}</p>
                      <p className="candidate-stats__label">Offers</p>
                    </div>
                    <div className="candidate-stats__item">
                      <p className="candidate-stats__number">
                        {jobs.length > 0 ? Math.round((jobs.filter(j => j.status === "Offer").length / jobs.length) * 100) : 0}%
                      </p>
                      <p className="candidate-stats__label">Success Rate</p>
                    </div>
                  </div>

                  {/* Account Card */}
                  <div className="settings-card">
                    <h3 className="settings-card__title">Account</h3>
                    <p className="settings-card__text">
                      Signed in as <span className="settings-card__email">{currentUser?.email}</span>
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Saved Jobs Tab */}
              {activeTab === "saved" && (
                <motion.div key="saved" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="dashboard__section">
                  <div>
                    <h1 className="page-header__title">Saved Jobs</h1>
                    <p className="page-header__subtitle">{savedJobs.length} saved job{savedJobs.length !== 1 ? "s" : ""}</p>
                  </div>
                  {savedJobs.length === 0 ? (
                    <div className="placeholder-card">
                      <div className="placeholder-content">
                        <div className="placeholder-icon-wrapper placeholder-icon-wrapper--amber">
                          <FiBookmark className="placeholder-icon placeholder-icon--amber" />
                        </div>
                        <h3 className="placeholder-title">No saved jobs yet</h3>
                        <p className="placeholder-desc">Click the bookmark icon on any job in the Applications tab to save it here.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="saved-jobs-grid">
                      <AnimatePresence>
                        {savedJobs.map((job, idx) => (
                          <motion.div
                            key={job.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: idx * 0.1 }}
                            className="saved-job-card"
                          >
                            <div className="saved-job-card__header">
                              <div className="saved-job-card__company-info">
                                <div className="saved-job-card__avatar">
                                  {job.company.substring(0, 1)}
                                </div>
                                <div>
                                  <h3 className="saved-job-card__company">{job.company}</h3>
                                  <p className="saved-job-card__role">{job.role}</p>
                                </div>
                              </div>
                              <button onClick={() => handleSaveJob(job.id)} title="Remove from saved">
                                <FiBookmark className="saved-job-card__bookmark" />
                              </button>
                            </div>
                            <div className="saved-job-card__details">
                              {job.location && (
                                <span className="saved-job-card__detail">
                                  <FiMapPin className="saved-job-card__detail-icon" /> {job.location}
                                </span>
                              )}
                              {job.salary && (
                                <span className="saved-job-card__detail">
                                  ₹ {job.salary}
                                </span>
                              )}
                              {job.jobType && (
                                <span className="saved-job-card__detail">
                                  <FiBriefcaseIcon className="saved-job-card__detail-icon" /> {job.jobType}
                                </span>
                              )}
                            </div>
                            {job.skills && (
                              <div className="saved-job-card__skills">
                                {job.skills.split(",").map((skill) => (
                                  <span key={skill.trim()} className="saved-job-card__skill-tag">{skill.trim()}</span>
                                ))}
                              </div>
                            )}
                            <div className="saved-job-card__footer">
                              <span className="saved-job-card__source">
                                {job.source ? `via ${job.source}` : ""} · {job.dateApplied}
                              </span>
                              <span className={`saved-job-card__status saved-job-card__status--${job.status?.toLowerCase()}`}>
                                {job.status}
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Calendar Tab */}
              {activeTab === "calendar" && (
                <motion.div key="calendar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="dashboard__section">
                  <div>
                    <h1 className="page-header__title">Calendar</h1>
                    <p className="page-header__subtitle">Track your interview schedule</p>
                  </div>
                  <div className="placeholder-card">
                    <div className="placeholder-content">
                      <div className="placeholder-icon-wrapper placeholder-icon-wrapper--sky">
                        <FiCalendar className="placeholder-icon placeholder-icon--sky" />
                      </div>
                      <h3 className="placeholder-title">Your interview calendar</h3>
                      <p className="placeholder-desc">View upcoming interviews, follow-up reminders, and application deadlines all in one place.</p>
                      {jobs.filter((j) => j.status === "Interview").length > 0 && (
                        <div className="calendar-list">
                          {jobs.filter((j) => j.status === "Interview").map((job) => (
                            <div key={job.id} className="calendar-item">
                              <div className="calendar-item__dot" />
                              <div className="calendar-item__content">
                                <p className="calendar-item__company">{job.company}</p>
                                <p className="calendar-item__role">{job.role}</p>
                              </div>
                              <span className="calendar-item__date">{job.dateApplied}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Help Tab */}
              {activeTab === "help" && (
                <motion.div key="help" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="dashboard__section">
                  <div>
                    <h1 className="page-header__title">Help & Support</h1>
                    <p className="page-header__subtitle">Get help with using JobTracker</p>
                  </div>
                  <div className="help-grid">
                    {[
                      { title: "Getting Started", desc: "Learn how to add your first job application and track your progress.", icon: "🚀" },
                      { title: "Managing Applications", desc: "Edit, delete, and update the status of your applications easily.", icon: "📋" },
                      { title: "Using Analytics", desc: "Understand your job search patterns with charts and statistics.", icon: "📊" },
                      { title: "Tips & Best Practices", desc: "Maximize your success rate with these job search strategies.", icon: "💡" },
                    ].map((item) => (
                      <div key={item.title} className="help-card group">
                        <span className="help-card__emoji">{item.icon}</span>
                        <h3 className="help-card__title group-hover:text-indigo-600 dark:group-hover:text-indigo-400">{item.title}</h3>
                        <p className="help-card__desc">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}

          {/* Table on dashboard when jobs exist */}
          {activeTab === "dashboard" && !loading && jobs.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="applications__table-wrapper">
              <JobTable jobs={filteredJobs} onEdit={handleEdit} onDelete={handleDeleteJob} onStatusChange={handleStatusChange} statusFilter={statusFilter} setStatusFilter={setStatusFilter} searchTerm={searchTerm} setSearchTerm={setSearchTerm} onSave={handleSaveJob} savedJobIds={savedJobIds} />
            </motion.div>
          )}

          {activeTab === "dashboard" && !loading && jobs.length === 0 && (
            <EmptyState onAdd={() => setShowModal(true)} />
          )}
        </main>
      </motion.div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="New Application">
        <JobForm onSubmit={handleAddJob} onCancel={() => setShowModal(false)} />
      </Modal>

      <Modal isOpen={!!editingJob} onClose={() => setEditingJob(null)} title="Edit Application">
        <JobForm editingJob={editingJob} onSubmit={handleUpdateJob} onCancel={() => setEditingJob(null)} />
      </Modal>
    </div>
  );
}
