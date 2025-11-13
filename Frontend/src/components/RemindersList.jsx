// src/components/RemindersList.jsx
import React from "react";

export default function RemindersList({ reminders }) {
  return (
    <div className="mb-5">
      <h3 className="fw-semibold mb-3">
        <i className="bi bi-bell text-danger me-2"></i> Reminders
      </h3>
      {reminders.length > 0 ? (
        <ul className="list-group shadow-sm">
          {reminders.slice(0, 5).map((r) => (
            <li
              key={r.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span>{r.message}</span>
              <span className="badge bg-danger">
                Due: {new Date(r.due_date).toLocaleDateString()}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="alert alert-light">All caught up! No reminders.</div>
      )}
    </div>
  );
}
