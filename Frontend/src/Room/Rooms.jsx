import React, { useEffect, useState } from "react";
import axios from "axios";
import "./rooms.css";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [formVisible, setFormVisible] = useState(false);
  const [formData, setFormData] = useState({
    room_number: "",
    room_type: "bed_spacer",
    capacity: 1,
    bed_price: 0,
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch rooms
  const fetchRooms = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/rooms");
      setRooms(res.data);
    } catch (err) {
      console.error("Failed to fetch rooms:", err);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  // Open modal
  const openForm = (room = null) => {
    if (room) {
      setFormData({
        room_number: room.room_number,
        room_type: room.room_type,
        capacity: room.capacity,
        bed_price: room.bed_price,
      });
      setEditingId(room.id);
    } else {
      setFormData({
        room_number: "",
        room_type: "bed_spacer",
        capacity: 1,
        bed_price: 0,
      });
      setEditingId(null);
    }
    setFormVisible(true);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(
          `http://127.0.0.1:8000/api/rooms/${editingId}`,
          formData
        );
      } else {
        await axios.post("http://127.0.0.1:8000/api/rooms", formData);
      }
      setFormVisible(false);
      setEditingId(null);
      fetchRooms();
    } catch (err) {
      console.error("Failed to save room:", err);
      alert("Error saving room. Check console for details.");
    }
  };

  // Delete room
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/api/rooms/${id}`);
      fetchRooms();
    } catch (err) {
      console.error("Failed to delete room:", err);
      alert("Error deleting room. Check console for details.");
    }
  };

  return (
    <div className="room-container">
      <h1>Admin Room Management</h1>
      <button className="add-btn" onClick={() => openForm()}>Add Room</button>

      {/* Modal */}
      {formVisible && (
        <div className="modal">
          <div className="modal-content">
            <h2>{editingId ? "Edit Room" : "Add Room"}</h2>
            <form onSubmit={handleSubmit} className="room-form">
              <label>Room Number</label>
              <input
                type="text"
                value={formData.room_number}
                onChange={(e) =>
                  setFormData({ ...formData, room_number: e.target.value })
                }
                required
              />

              <label>Room Type</label>
              <select
                value={formData.room_type}
                onChange={(e) =>
                  setFormData({ ...formData, room_type: e.target.value })
                }
              >
                <option value="bed_spacer">Bed Spacer</option>
                <option value="private">Private</option>
              </select>

              <label>Capacity</label>
              <input
                type="number"
                value={formData.capacity}
                onChange={(e) =>
                  setFormData({ ...formData, capacity: Number(e.target.value) })
                }
                required
                min={1}
              />

              <label>Bed Price</label>
              <input
                type="number"
                value={formData.bed_price}
                onChange={(e) =>
                  setFormData({ ...formData, bed_price: Number(e.target.value) })
                }
                required
                min={0}
              />

              <div className="form-buttons">
                <button type="submit">{editingId ? "Update" : "Add"}</button>
                <button type="button" onClick={() => setFormVisible(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Room Table */}
      <table className="room-table">
        <thead>
          <tr>
            <th>Room Number</th>
            <th>Type</th>
            <th>Capacity</th>
            <th>Bed Price</th>
            <th>Available Beds</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rooms.length > 0 ? rooms.map((room) => (
            <tr key={room.id}>
              <td>{room.room_number}</td>
              <td>{room.room_type}</td>
              <td>{room.capacity}</td>
              <td>{new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" }).format(room.bed_price)}</td>
              <td>{room.available_beds}</td>
              <td>
                <button onClick={() => openForm(room)}>Edit</button>
                <button onClick={() => handleDelete(room.id)}>Delete</button>
              </td>
            </tr>
          )) : (
            <tr>
              <td colSpan="6">No rooms found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
