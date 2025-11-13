import React from "react";
import "./rooms.css";


export default function RoomTable({ rooms }) {
  return (
    <table className="room-table">
      <thead>
        <tr>
          <th>Room #</th>
          <th>Status</th>
          <th>Tenants</th>
          <th>Monthly Income</th>
        </tr>
      </thead>
      <tbody>
        {rooms.map((room) => (
          <tr key={room.id}>
            <td>{room.room_number}</td>
            <td
              className={
                room.is_occupied
                  ? "occupied"
                  : room.under_maintenance
                  ? "maintenance"
                  : "available"
              }
            >
              {room.is_occupied
                ? "Occupied"
                : room.under_maintenance
                ? "Maintenance"
                : "Available"}
            </td>
            <td>{room.tenant_count || 0}</td>
            <td>${room.income}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
