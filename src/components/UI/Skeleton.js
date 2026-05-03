import React from "react";

export function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-card__header">
        <div className="skeleton-bar skeleton-bar--sm" />
        <div className="skeleton-bar skeleton-bar--circle" />
      </div>
      <div className="skeleton-bar skeleton-bar--lg" />
      <div className="skeleton-bar skeleton-bar--sm" />
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="skeleton-row">
      <div className="skeleton-bar skeleton-bar--icon" />
      <div className="skeleton-row__content">
        <div className="skeleton-bar skeleton-bar--md" />
        <div className="skeleton-bar skeleton-bar--sm" />
      </div>
      <div className="skeleton-bar skeleton-bar--badge" />
      <div className="skeleton-bar skeleton-bar--sm" />
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="dashboard__section" style={{ opacity: 0.6 }}>
      <div className="skeleton-grid">
        {[...Array(4)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
      <div className="skeleton-table">
        {[...Array(5)].map((_, i) => (
          <SkeletonRow key={i} />
        ))}
      </div>
    </div>
  );
}
