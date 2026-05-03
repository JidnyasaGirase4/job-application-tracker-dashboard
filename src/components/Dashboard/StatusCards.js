import React from "react";
import { FiFileText, FiPhone, FiXCircle, FiCheckCircle } from "react-icons/fi";

const statusConfig = {
  total: { label: "Total", icon: FiFileText, bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-200" },
  Applied: { label: "Applied", icon: FiFileText, bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200" },
  Interview: { label: "Interview", icon: FiPhone, bg: "bg-yellow-50", text: "text-yellow-600", border: "border-yellow-200" },
  Rejected: { label: "Rejected", icon: FiXCircle, bg: "bg-red-50", text: "text-red-600", border: "border-red-200" },
  Offer: { label: "Offer", icon: FiCheckCircle, bg: "bg-green-50", text: "text-green-600", border: "border-green-200" },
};

export default function StatusCards({ jobs }) {
  const counts = {
    total: jobs.length,
    Applied: jobs.filter((j) => j.status === "Applied").length,
    Interview: jobs.filter((j) => j.status === "Interview").length,
    Rejected: jobs.filter((j) => j.status === "Rejected").length,
    Offer: jobs.filter((j) => j.status === "Offer").length,
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
      {Object.entries(statusConfig).map(([key, config]) => {
        const Icon = config.icon;
        return (
          <div
            key={key}
            className={`${config.bg} ${config.border} border rounded-xl p-4 transition hover:shadow-md`}
          >
            <div className="flex items-center gap-2 mb-2">
              <Icon className={`w-5 h-5 ${config.text}`} />
              <span className={`text-sm font-medium ${config.text}`}>
                {config.label}
              </span>
            </div>
            <p className={`text-3xl font-bold ${config.text}`}>
              {counts[key]}
            </p>
          </div>
        );
      })}
    </div>
  );
}
