import React, { useState, useEffect } from "react";

const statusOptions = ["Applied", "Interview", "Rejected", "Offer"];
const jobTypeOptions = ["Full-time", "Part-time", "Contract", "Freelance", "Internship", "Remote"];
const sourceOptions = ["LinkedIn", "Naukri", "Indeed", "Company Website", "Referral", "Other"];

export default function JobForm({ onSubmit, onCancel, editingJob }) {
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "Applied",
    dateApplied: new Date().toISOString().split("T")[0],
    jobType: "Full-time",
    location: "",
    salary: "",
    jobUrl: "",
    source: "LinkedIn",
    contactPerson: "",
    contactEmail: "",
    skills: "",
    notes: "",
  });

  useEffect(() => {
    if (editingJob) {
      setFormData({
        company: editingJob.company || "",
        role: editingJob.role || "",
        status: editingJob.status || "Applied",
        dateApplied: editingJob.dateApplied || "",
        jobType: editingJob.jobType || "Full-time",
        location: editingJob.location || "",
        salary: editingJob.salary || "",
        jobUrl: editingJob.jobUrl || "",
        source: editingJob.source || "LinkedIn",
        contactPerson: editingJob.contactPerson || "",
        contactEmail: editingJob.contactEmail || "",
        skills: editingJob.skills || "",
        notes: editingJob.notes || "",
      });
    }
  }, [editingJob]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(formData);
  }

  return (
    <form onSubmit={handleSubmit} className="job-form">
      {/* Section: Company Info */}
      <p className="job-form__section-title">Company Info</p>
      <div className="job-form__grid">
        <div>
          <label className="job-form__label">Company Name *</label>
          <input
            type="text"
            name="company"
            required
            value={formData.company}
            onChange={handleChange}
            className="job-form__input"
            placeholder="e.g. Google"
          />
        </div>
        <div>
          <label className="job-form__label">Job Role *</label>
          <input
            type="text"
            name="role"
            required
            value={formData.role}
            onChange={handleChange}
            className="job-form__input"
            placeholder="e.g. Senior Frontend Developer"
          />
        </div>
        <div>
          <label className="job-form__label">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="job-form__input"
            placeholder="e.g. Bangalore, India"
          />
        </div>
        <div>
          <label className="job-form__label">Salary / CTC</label>
          <input
            type="text"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            className="job-form__input"
            placeholder="e.g. 12-18 LPA"
          />
        </div>
      </div>

      {/* Section: Application Details */}
      <p className="job-form__section-title">Application Details</p>
      <div className="job-form__grid">
        <div>
          <label className="job-form__label">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="job-form__input"
          >
            {statusOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="job-form__label">Date Applied</label>
          <input
            type="date"
            name="dateApplied"
            value={formData.dateApplied}
            onChange={handleChange}
            className="job-form__input"
          />
        </div>
        <div>
          <label className="job-form__label">Job Type</label>
          <select
            name="jobType"
            value={formData.jobType}
            onChange={handleChange}
            className="job-form__input"
          >
            {jobTypeOptions.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="job-form__label">Source</label>
          <select
            name="source"
            value={formData.source}
            onChange={handleChange}
            className="job-form__input"
          >
            {sourceOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Section: Contact & Links */}
      <p className="job-form__section-title">Contact & Links</p>
      <div className="job-form__grid">
        <div>
          <label className="job-form__label">Contact Person</label>
          <input
            type="text"
            name="contactPerson"
            value={formData.contactPerson}
            onChange={handleChange}
            className="job-form__input"
            placeholder="e.g. HR Name"
          />
        </div>
        <div>
          <label className="job-form__label">Contact Email</label>
          <input
            type="email"
            name="contactEmail"
            value={formData.contactEmail}
            onChange={handleChange}
            className="job-form__input"
            placeholder="e.g. hr@company.com"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="job-form__label">Job URL</label>
          <input
            type="url"
            name="jobUrl"
            value={formData.jobUrl}
            onChange={handleChange}
            className="job-form__input"
            placeholder="e.g. https://company.com/careers/job-id"
          />
        </div>
      </div>

      {/* Section: Additional */}
      <p className="job-form__section-title">Additional Info</p>
      <div>
        <label className="job-form__label">Required Skills</label>
        <input
          type="text"
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          className="job-form__input"
          placeholder="e.g. React, TypeScript, Node.js"
        />
      </div>
      <div>
        <label className="job-form__label">Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={3}
          className="job-form__textarea"
          placeholder="Interview rounds, follow-up dates, any remarks..."
        />
      </div>

      <div className="job-form__actions">
        <button type="submit" className="job-form__submit">
          {editingJob ? "Save Changes" : "Add Application"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="job-form__cancel">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
