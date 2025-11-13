// src/components/ReportsList.jsx
import React from "react";

export default function ReportsList({ reports }) {
  return (
    <div className="mb-5">
      <h3 className="fw-semibold mb-3">
        <i className="bi bi-graph-up-arrow text-info me-2"></i> Reports Overview
      </h3>
      {reports.length > 0 ? (
        <ul className="list-group shadow-sm">
          {reports.slice(0, 5).map((report) => (
            <li
              key={report.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span>{report.title}</span>
              <span className="badge bg-secondary">
                {new Date(report.created_at).toLocaleDateString()}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="alert alert-light">No reports available yet.</div>
      )}
    </div>
  );
}
