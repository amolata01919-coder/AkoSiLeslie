import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Home, Users, BedDouble, Megaphone, LogOut, GitGraph, CardSim, Wallet } from "lucide-react";
import "../navigation.css"; // your sidebar styles

export default function Navbar() {
  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="bi bi-house">JBRC Boarding House</h2>

        <NavLink
          to="/admindashboard"
           end={true}
          className={({ isActive }) =>
            "nav-link" + (isActive ? " active" : "")
          }
        >
          <Home size={18} /> Dashboard
        </NavLink>

        <NavLink
          to="/admindashboard/tenant"
          className={({ isActive }) =>
            "nav-link" + (isActive ? " active" : "")
          }
        >
          <Users size={18} /> Tenants
        </NavLink>

        <NavLink
          to="/admindashboard/rooms"
          className={({ isActive }) =>
            "nav-link" + (isActive ? " active" : "")
          }
        >
          <BedDouble size={18} /> Rooms
        </NavLink>

       
        
        <NavLink
          to="/admindashboard/reportlist"
          className={({ isActive }) =>
            "nav-link" + (isActive ? " active" : "")
          }
        >
          <GitGraph size={18} /> Reports
        </NavLink>

         <NavLink
          to="/admindashboard/paymentstable"
          className={({ isActive }) =>
            "nav-link" + (isActive ? " active" : "")
          }
        >
          <Wallet size={18} /> Payment
        </NavLink>

        <NavLink
          to="/admindashboard/logout"
          className={({ isActive }) =>
            "nav-link logout" + (isActive ? " active" : "")
          }
        >
          <LogOut size={18} /> Logout
        </NavLink>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <Outlet /> {/* Nested routes will render here */}
      </main>
    </div>
  );
}
