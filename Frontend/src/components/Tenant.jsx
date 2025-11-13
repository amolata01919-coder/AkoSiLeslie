import React, { useEffect, useState } from "react";
import axios from "axios";
import "../tenant.css";

export default function Tenant() {
  const [tenants, setTenants] = useState([]);
  const [pending, setPending] = useState([]);
  const [pendingVisible, setPendingVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [formData, setFormData] = useState({ full_name: "", room_number: "", is_paid: false });
  const [editingId, setEditingId] = useState(null);
  const [rooms, setRooms] = useState([]);

  // Fetch tenants from API
  const fetchTenants = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/tenants");

      // Active tenants vs pending
      const activeTenants = res.data.filter(t => t.status.toLowerCase() === "active");
      const pendingRequests = res.data.filter(t => t.status.toLowerCase() === "pending");

      setTenants(activeTenants);
      setPending(pendingRequests);
    } catch (error) {
      console.error("Failed to fetch tenants:", error);
    }
  };

  // Fetch rooms
  const fetchRooms = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/rooms");
      setRooms(res.data);
    } catch (error) {
      console.error("Failed to fetch rooms:", error);
    }
  };

  useEffect(() => {
    fetchTenants();
    fetchRooms();
  }, []);

  const openForm = (tenant = null) => {
    if (tenant) {
      setFormData({
        full_name: tenant.full_name,
        room_number: tenant.room_number || "",
        is_paid: tenant.is_paid
      });
      setEditingId(tenant.id);
    } else {
      setFormData({ full_name: "", room_number: "", is_paid: false });
      setEditingId(null);
    }
    setFormVisible(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData };
      if (editingId) {
        await axios.put(`http://127.0.0.1:8000/api/tenants/${editingId}`, payload);
      } else {
        await axios.post("http://127.0.0.1:8000/api/tenants", payload);
      }
      setFormVisible(false);
      setEditingId(null);
      fetchTenants();
    } catch (error) {
      console.error("Failed to save tenant:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/api/tenants/${id}`);
      fetchTenants();
    } catch (error) {
      console.error(error);
    }
  };

  const handleApprove = async (id) => {
    try {
      await axios.post(`http://127.0.0.1:8000/api/tenants/${id}/approve`);
      fetchTenants();
    } catch (error) {
      console.error(error);
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.post(`http://127.0.0.1:8000/api/tenants/${id}/reject`);
      fetchTenants();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="tenant-container">
      <h1 className="tenant-title">
        Tenant Management
        {pending.length > 0 && (
          <button className="pending-btn" onClick={() => setPendingVisible(true)}>
            Pending Requests ({pending.length})
          </button>
        )}
      </h1>

      <button className="add-btn" onClick={() => openForm()}>Add Tenant</button>

      {/* Modal Form */}
      {formVisible && (
        <div className="modal" style={{ display: 'block' }}>
          <div className="modal-content">
            <h2>{editingId ? "Edit Tenant" : "Add Tenant"}</h2>
            <form onSubmit={handleSubmit} className="tenant-form">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                required
              />
              <select
                value={formData.room_number}
                onChange={(e) => setFormData({ ...formData, room_number: Number(e.target.value) })}
              >
                <option value="">Select Room</option>
                {rooms.map(r => (
                  <option key={r.id} value={r.room_number}>{r.room_number} ({r.room_type})</option>
                ))}
              </select>
              <label>
                Paid:
                <input
                  type="checkbox"
                  checked={formData.is_paid}
                  onChange={(e) => setFormData({ ...formData, is_paid: e.target.checked })}
                />
              </label>
              <div className="form-buttons">
                <button type="submit">{editingId ? "Update" : "Add"}</button>
                <button type="button" onClick={() => setFormVisible(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pending Modal */}
      {pendingVisible && (
        <div className="modal" style={{ display: 'block' }}>
          <div className="modal-content">
            <h2>Pending Tenant Requests</h2>
            <button className="close-btn" onClick={() => setPendingVisible(false)}>X</button>
            <table className="tenant-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Room</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pending.map(t => (
                  <tr key={t.id}>
                    <td>{t.id}</td>
                    <td>{t.full_name}</td>
                    <td>{t.room_number || "Not Assigned"}</td>
                    <td>
                      <button onClick={() => handleApprove(t.id)}>Approve</button>
                      <button onClick={() => handleReject(t.id)}>Reject</button>
                      <button onClick={() => openForm(t)}>Edit</button>
                      <button onClick={() => handleDelete(t.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {pending.length === 0 && (
                  <tr><td colSpan="4">No pending requests</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Approved Tenants Table */}
      <h2>Approved Tenants</h2>
      <table className="tenant-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Room Number</th>
            <th>Room Type</th>
            <th>Paid</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tenants.map(t => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.full_name}</td>
              <td>{t.room_number || "Not Assigned"}</td>
              <td>{t.room_type || "Not Assigned"}</td>
              <td className={t.is_paid ? "paid" : "unpaid"}>{t.is_paid ? "Paid" : "Unpaid"}</td>
              <td>
                <button onClick={() => openForm(t)}>Edit</button>
                <button onClick={() => handleDelete(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {tenants.length === 0 && (
            <tr><td colSpan="6">No tenants found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
