// Layout.jsx
import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import "../layout.css";

export default function Layout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h2 className="logo">BoardingHouse</h2>
       <NavLink to="/admindashboard">Dashboard</NavLink>
<NavLink to="/admindashboard/tenant">Tenants</NavLink>
<NavLink to="/admindashboard/rooms">Rooms</NavLink>
<NavLink to="/admindashboard/announcements">Announcements</NavLink>
<NavLink to="/admindashboard/logout">Logout</NavLink>

      </aside>

      <main className="main-content">
        <Outlet /> {/* Nested routes will render here */}
      </main>
    </div>
  );
}
