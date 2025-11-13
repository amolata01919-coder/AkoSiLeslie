import React from "react";

export default function StatsOverview({ rooms, tenants, payments }) {
  const occupiedRooms = rooms.filter((r) => r.is_occupied).length;
  const availableRooms = rooms.length - occupiedRooms;

  const totalPayments = payments.reduce((sum, p) => sum + parseFloat(p.amount || 0), 0);
  const totalPaymentsThisMonth = payments
    .filter((p) => {
      const date = new Date(p.created_at);
      const now = new Date();
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    })
    .reduce((sum, p) => sum + parseFloat(p.amount || 0), 0);

  return (
    <div className="row g-4 mb-5">
      <StatCard
        icon="bi-door-open"
        color="text-primary"
        title="Total Rooms"
        value={rooms.length}
        subtitle={`${occupiedRooms} occupied, ${availableRooms} available`}
      />
      <StatCard
        icon="bi-people-fill"
        color="text-success"
        title="Active Tenants"
        value={tenants.length}
        subtitle="+3 from last month"
      />
      <StatCard
        icon="bi-cash-stack"
        color="text-warning"
        title="Payments (This Month)"
        value={`₱${totalPaymentsThisMonth.toLocaleString()}`}
        subtitle={`Total ₱${totalPayments.toLocaleString()} all-time`}
      />
    </div>
  );
}

function StatCard({ icon, color, title, value, subtitle }) {
  return (
    <div className="col-md-4">
      <div className="card shadow-sm text-center border-0">
        <div className="card-body">
          <i className={`bi ${icon} display-5 ${color}`}></i>
          <h5 className="mt-2">{title}</h5>
          <h2 className="fw-bold">{value}</h2>
          <p className="text-muted small">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}
