import React, { useEffect, useState } from "react";
import axios from "axios";
import "../tenant.css"; // reuse or create a payments.css

export default function PaymentTable() {
  const [payments, setPayments] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [formVisible, setFormVisible] = useState(false);
  const [formData, setFormData] = useState({ tenant_id: "", room_id: "", amount: "", status: "pending" });

  // Fetch payments
  const fetchPayments = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/payments");
      setPayments(res.data);
    } catch (err) {
      console.error("Failed to fetch payments:", err);
    }
  };

  // Fetch tenants for dropdown
  const fetchTenants = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/tenants");
      setTenants(res.data);
    } catch (err) {
      console.error("Failed to fetch tenants:", err);
    }
  };

  useEffect(() => {
    fetchPayments();
    fetchTenants();
  }, []);

  // Open form for add
  const openForm = () => {
    setFormData({ tenant_id: "", room_id: "", amount: "", status: "pending" });
    setFormVisible(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/api/payments", formData);
      setFormVisible(false);
      fetchPayments();
    } catch (err) {
      console.error("Failed to save payment:", err);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await axios.patch(`http://127.0.0.1:8000/api/payments/${id}`, { status });
      fetchPayments();
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/api/payments/${id}`);
      fetchPayments();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="tenant-container">
      <h1>Payments Management</h1>
      <button onClick={openForm}>Add Payment</button>

      {/* Form Modal */}
      {formVisible && (
        <div className="modal" style={{ display: "block" }}>
          <div className="modal-content">
            <h2>Add Payment</h2>
            <form onSubmit={handleSubmit}>
              <select
                value={formData.tenant_id}
                onChange={(e) => setFormData({ ...formData, tenant_id: Number(e.target.value) })}
                required
              >
                <option value="">Select Tenant</option>
                {tenants.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Amount"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                required
              />
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
              </select>
              <div>
                <button type="submit">Save</button>
                <button type="button" onClick={() => setFormVisible(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payments Table */}
      <table className="tenant-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tenant</th>
            <th>Room</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {payments.length > 0 ? payments.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.tenant?.name || "N/A"}</td>
              <td>{p.room?.room_number || "N/A"}</td>
              <td>{p.amount}</td>
              <td>{p.status}</td>
              <td>
                {p.status === "pending" && (
                  <button onClick={() => handleStatusChange(p.id, "paid")}>Mark Paid</button>
                )}
                {p.status === "paid" && (
                  <button onClick={() => handleStatusChange(p.id, "pending")}>Mark Pending</button>
                )}
                <button onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          )) : (
            <tr>
              <td colSpan="6">No payments found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
