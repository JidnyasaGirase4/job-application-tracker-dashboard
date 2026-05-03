import React from "react";
import JobCard from "./JobCard";
import { FiBriefcase } from "react-icons/fi";

export default function JobList({ jobs, onEdit, onDelete, onStatusChange }) {
  if (jobs.length === 0) {
    return (
      <div className="text-center py-16">
        <FiBriefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-400 mb-2">
          No applications found
        </h3>
        <p className="text-gray-400">
          Add your first job application to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}
