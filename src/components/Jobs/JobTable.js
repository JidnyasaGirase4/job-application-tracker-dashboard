import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiEdit2, FiTrash2, FiChevronUp, FiChevronDown, FiCalendar, FiMapPin, FiBookmark, FiSearch, FiX } from "react-icons/fi";

const statusClassMap = {
  Applied: "job-table__status--applied",
  Interview: "job-table__status--interview",
  Rejected: "job-table__status--rejected",
  Offer: "job-table__status--offer",
};

export default function JobTable({
  jobs,
  onEdit,
  onDelete,
  onStatusChange,
  statusFilter,
  setStatusFilter,
  searchTerm,
  setSearchTerm,
  onSave,
  savedJobIds = [],
}) {
  const [sortField, setSortField] = useState("createdAt");
  const [sortDir, setSortDir] = useState("desc");
  const statuses = ["Applied", "Interview", "Rejected", "Offer"];

  function handleSort(field) {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  }

  const sorted = [...jobs].sort((a, b) => {
    const aVal = (a[sortField] || "").toString().toLowerCase();
    const bVal = (b[sortField] || "").toString().toLowerCase();
    if (sortDir === "asc") return aVal.localeCompare(bVal);
    return bVal.localeCompare(aVal);
  });

  function SortIcon({ field }) {
    if (sortField !== field) return null;
    return sortDir === "asc" ? (
      <FiChevronUp className="job-table__sort-icon" />
    ) : (
      <FiChevronDown className="job-table__sort-icon" />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="job-table"
    >
      {/* Search & Filter Toolbar */}
      <div className="job-table__toolbar">
        <div className="job-table__search">
          <FiSearch className="job-table__search-icon" />
          <input
            type="text"
            placeholder="Search by company or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="job-table__search-input"
            aria-label="Search applications"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="job-table__search-clear"
              aria-label="Clear search"
            >
              <FiX className="job-table__search-clear-icon" />
            </button>
          )}
        </div>

        <div className="job-table__filters">
          {["All", ...statuses].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`job-table__filter-btn ${
                statusFilter === s ? "job-table__filter-btn--active" : "job-table__filter-btn--inactive"
              }`}
            >
              {s}
              {s !== "All" && (
                <span className="job-table__filter-count">
                  {jobs.filter((j) => j.status === s).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Active filters info */}
      {(searchTerm || statusFilter !== "All") && (
        <div className="job-table__active-filters">
          <span className="job-table__results-count">
            {sorted.length} result{sorted.length !== 1 ? "s" : ""} found
          </span>
          {(searchTerm || statusFilter !== "All") && (
            <button
              onClick={() => { setSearchTerm(""); setStatusFilter("All"); }}
              className="job-table__clear-all"
            >
              Clear all filters
            </button>
          )}
        </div>
      )}

      {/* Mobile Card Layout */}
      <div className="job-cards-mobile">
        <AnimatePresence>
          {sorted.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ delay: i * 0.03 }}
              className="job-card-mobile"
            >
              <div className="job-card-mobile__header">
                <div className="job-card-mobile__info">
                  <p className="job-card-mobile__company">{job.company}</p>
                  <p className="job-card-mobile__role">{job.role}</p>
                </div>
                <select
                  value={job.status}
                  onChange={(e) => onStatusChange(job.id, e.target.value)}
                  className={`job-table__status-select ${statusClassMap[job.status]}`}
                  aria-label={`Change status for ${job.company}`}
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="job-card-mobile__meta">
                {job.location && (
                  <span className="job-card-mobile__meta-item">
                    <FiMapPin className="job-card-mobile__meta-icon" />
                    {job.location}
                  </span>
                )}
                <span className="job-card-mobile__meta-item">
                  <FiCalendar className="job-card-mobile__meta-icon" />
                  {job.dateApplied}
                </span>
                {job.jobType && (
                  <span className="job-card-mobile__meta-item">{job.jobType}</span>
                )}
                {job.salary && (
                  <span className="job-card-mobile__meta-item">{job.salary}</span>
                )}
              </div>

              <div className="job-card-mobile__actions">
                <button
                  onClick={() => onSave(job.id)}
                  className={`job-card-mobile__action-btn ${savedJobIds.includes(job.id) ? "job-card-mobile__action-btn--saved" : "job-card-mobile__action-btn--save"}`}
                  aria-label={`Save ${job.company}`}
                >
                  <FiBookmark className={`job-card-mobile__action-icon ${savedJobIds.includes(job.id) ? "fill-current" : ""}`} />
                  {savedJobIds.includes(job.id) ? "Saved" : "Save"}
                </button>
                <button
                  onClick={() => onEdit(job)}
                  className="job-card-mobile__action-btn job-card-mobile__action-btn--edit"
                  aria-label={`Edit ${job.company}`}
                >
                  <FiEdit2 className="job-card-mobile__action-icon" />
                  Edit
                </button>
                <button
                  onClick={() => onDelete(job.id)}
                  className="job-card-mobile__action-btn job-card-mobile__action-btn--delete"
                  aria-label={`Delete ${job.company}`}
                >
                  <FiTrash2 className="job-card-mobile__action-icon" />
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Desktop Table Layout */}
      <div className="job-table__scroll-desktop">
        <table className="job-table__table">
          <thead>
            <tr className="job-table__thead-row">
              {[
                { key: "company", label: "Company" },
                { key: "role", label: "Role" },
                { key: "status", label: "Status" },
                { key: "dateApplied", label: "Date" },
              ].map(({ key, label }) => (
                <th key={key} onClick={() => handleSort(key)} className="job-table__th">
                  <span className="job-table__th-content">
                    {label}
                    <SortIcon field={key} />
                  </span>
                </th>
              ))}
              <th className="job-table__th--actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {sorted.map((job, i) => (
                <motion.tr
                  key={job.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.02 }}
                  className="job-table__row group"
                >
                  <td className="job-table__cell">
                    <div>
                      <p className="job-table__company">{job.company}</p>
                      {job.location && <p className="job-table__notes">{job.location}</p>}
                    </div>
                  </td>
                  <td className="job-table__cell">
                    <div>
                      <span className="job-table__role">{job.role}</span>
                      {job.jobType && <p className="job-table__notes">{job.jobType}{job.salary ? ` · ${job.salary}` : ""}</p>}
                    </div>
                  </td>
                  <td className="job-table__cell">
                    <select
                      value={job.status}
                      onChange={(e) => onStatusChange(job.id, e.target.value)}
                      className={`job-table__status-select ${statusClassMap[job.status]}`}
                      aria-label={`Change status for ${job.company}`}
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="job-table__cell">
                    <span className="job-table__date">{job.dateApplied}</span>
                  </td>
                  <td className="job-table__cell">
                    <div className="job-table__actions">
                      <button
                        onClick={() => onSave(job.id)}
                        className="job-table__action-btn job-table__action-btn--save"
                        aria-label={`Save ${job.company}`}
                        title={savedJobIds.includes(job.id) ? "Remove from saved" : "Save Job"}
                      >
                        <FiBookmark className={`job-table__action-icon--save ${savedJobIds.includes(job.id) ? "fill-current text-amber-500" : ""}`} />
                      </button>
                      <button
                        onClick={() => onEdit(job)}
                        className="job-table__action-btn job-table__action-btn--edit"
                        aria-label={`Edit ${job.company}`}
                      >
                        <FiEdit2 className="job-table__action-icon--edit" />
                      </button>
                      <button
                        onClick={() => onDelete(job.id)}
                        className="job-table__action-btn job-table__action-btn--delete"
                        aria-label={`Delete ${job.company}`}
                      >
                        <FiTrash2 className="job-table__action-icon--delete" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {sorted.length === 0 && (
        <div className="job-table__empty">No applications match your filters.</div>
      )}
    </motion.div>
  );
}
