import React from "react";
import { FiEdit2, FiTrash2, FiCalendar, FiFileText } from "react-icons/fi";

const statusStyles = {
  Applied: "bg-blue-100 text-blue-700",
  Interview: "bg-yellow-100 text-yellow-700",
  Rejected: "bg-red-100 text-red-700",
  Offer: "bg-green-100 text-green-700",
};

export default function JobCard({ job, onEdit, onDelete, onStatusChange }) {
  const statuses = ["Applied", "Interview", "Rejected", "Offer"];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-800 truncate">
            {job.company}
          </h3>
          <p className="text-gray-500 text-sm truncate">{job.role}</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-3 ${
            statusStyles[job.status] || "bg-gray-100 text-gray-700"
          }`}
        >
          {job.status}
        </span>
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
        <FiCalendar className="w-4 h-4" />
        <span>{job.dateApplied}</span>
      </div>

      {job.notes && (
        <div className="flex items-start gap-2 text-sm text-gray-500 mb-4 bg-gray-50 rounded-lg p-3">
          <FiFileText className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <p className="line-clamp-2">{job.notes}</p>
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <select
          value={job.status}
          onChange={(e) => onStatusChange(job.id, e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none cursor-pointer"
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(job)}
            className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
            title="Edit"
          >
            <FiEdit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(job.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
            title="Delete"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
