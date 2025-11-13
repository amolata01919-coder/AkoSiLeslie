import React from "react";
import "./rooms.css";

function getRoomStatus(room) {
  if (room.is_occupied) return "occupied";
  if (room.under_maintenance) return "maintenance";
  return "available";
}

function RoomCard({ room }) {
  const status = getRoomStatus(room);

  return (
    <div className={`room-card ${status}`} key={room.id}>
      <div className="room-image">
        <div className={`status-tag ${status}`}>{status}</div>
      </div>

      <div className="room-info">
        <h3>Room {room.room_number}</h3>
        <p>{room.room_type || "N/A"}</p>
        <h4>${room.price}/month</h4>
        <small>${room.deposit || 0} deposit</small>

        {room.tenant_name && (
          <div className="tenant-info">
            <p className="tenant-name">{room.tenant_name}</p>
            <p className="tenant-date">{room.rent_period}</p>
          </div>
        )}

        <div className="room-rating">
          ⭐ {room.rating || 4.5}{" "}
          <span>({room.reviews || 10} reviews)</span>
        </div>

        <div className="room-features">
          {(room.features || ["wifi", "bathroom"]).map((f, i) => (
            <span key={i} className="feature">
              {f}
            </span>
          ))}
        </div>

        <div className="room-actions">
          {room.is_occupied ? (
            <button className="view-btn">View Details</button>
          ) : (
            <button className="assign-btn">Assign Tenant</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function RoomGrid({ rooms }) {
  return (
    <div className="rooms-grid">
      {rooms.map((room) => (
        <RoomCard key={room.id} room={room} />
      ))}
    </div>
  );
}
