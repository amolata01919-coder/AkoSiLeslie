// src/components/StatsCard.jsx
import React from "react";

export default function StatsCard({ icon, title, value, subtext, color }) {
  return (
    <div className="col-md-4">
      <div className="card shadow-sm text-center border-0">
        <div className="card-body">
          <i className={`bi ${icon} display-5 text-${color}`}></i>
          <h5 className="card-title mt-2">{title}</h5>
          <h2 className="fw-bold">{value}</h2>
          {subtext && <p className="text-muted small">{subtext}</p>}
        </div>
      </div>
    </div>
  );
}
