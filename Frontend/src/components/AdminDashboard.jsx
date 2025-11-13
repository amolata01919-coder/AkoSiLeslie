import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function AdminDashboard() {
  const [rooms, setRooms] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [roomRes, tenantRes, paymentRes] = await Promise.all([
          axios.get("http://127.0.0.1:8000/api/rooms").catch(() => ({ data: [] })),
          axios.get("http://127.0.0.1:8000/api/tenants").catch(() => ({ data: [] })),
          axios.get("http://127.0.0.1:8000/api/payments").catch(() => ({ data: [] })),
        ]);

        setRooms(roomRes.data || []);
        setTenants(tenantRes.data || []);
        setPayments(paymentRes.data || []);
      } catch (error) {
        console.error("Error loading dashboard data:", error);
      }
    };

    fetchData();
  }, []);

  // ====== Dashboard Calculations ======
  const occupiedRooms = rooms.filter((r) => r.is_occupied).length;
  const availableRooms = rooms.length - occupiedRooms;

  const totalRevenue = payments.reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0);
  const totalTenants = tenants.length;
  const totalRooms = rooms.length;

  // Payments this month
  const totalPaymentsThisMonth = payments
    .filter((p) => {
      if (!p.created_at) return false;
      const date = new Date(p.created_at);
      const now = new Date();
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    })
    .reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0);

  return (
    <div className="container my-5">
      <h1 className="mb-4 text-center fw-bold">🏠 JBRC Admin Dashboard</h1>

      {/* ====== Summary Cards ====== */}
      <div className="row g-4 mb-5">
        {/* Total Rooms */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 text-center">
            <div className="card-body">
              <i className="bi bi-door-open display-5 text-primary"></i>
              <h5 className="mt-2 fw-semibold">Total Rooms</h5>
              <h2 className="fw-bold">{totalRooms}</h2>
              <p className="text-muted small">
                {occupiedRooms} occupied, {availableRooms} available
              </p>
            </div>
          </div>
        </div>

        {/* Total Tenants */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 text-center">
            <div className="card-body">
              <i className="bi bi-people-fill display-5 text-success"></i>
              <h5 className="mt-2 fw-semibold">Total Tenants</h5>
              <h2 className="fw-bold">{totalTenants}</h2>
              <p className="text-muted small">Active tenants in the system</p>
            </div>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 text-center">
            <div className="card-body">
              <i className="bi bi-cash-stack display-5 text-warning"></i>
              <h5 className="mt-2 fw-semibold">Total Revenue</h5>
              <h2 className="fw-bold">₱{totalRevenue.toLocaleString()}</h2>
              <p className="text-muted small">
                ₱{totalPaymentsThisMonth.toLocaleString()} this month
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ====== Recent Payments Table ====== */}
      <div className="mb-5">
        <h3 className="fw-semibold mb-3">
          <i className="bi bi-wallet2 text-warning me-2"></i> Recent Payments
        </h3>
        <div className="table-responsive shadow-sm">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Tenant</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.length > 0 ? (
                payments.slice(0, 5).map((p) => (
                  <tr key={p.id}>
                    <td>{p.tenant?.name || p.tenant_name || "N/A"}</td>
                    <td>₱{(parseFloat(p.amount) || 0).toLocaleString()}</td>
                    <td>{p.method || "Cash"}</td>
                    <td>
                      <span
                        className={`badge ${
                          p.status === "paid" ? "bg-success" : "bg-secondary"
                        }`}
                      >
                        {p.status || "pending"}
                      </span>
                    </td>
                    <td>
                      {p.created_at
                        ? new Date(p.created_at).toLocaleDateString()
                        : "—"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    No payments recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
