import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Navbar from "./components/Navbar.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import Tenant from "./components/Tenant.jsx";
import Rooms from "./Room/Rooms.jsx";
import Announcements from "./components/Announcements.jsx";
import Logout from "./components/Logout.jsx";
import Register from "./pages/Register.jsx";
import PaymentsTable from "./components/PaymentsTable.jsx";
import ReportList from "./components/ReportList.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public route */}
        <Route path="/" element={<Login />} />
                 <Route path="/register" element={<Register />} />

        {/* Admin layout with sidebar */}
        <Route path="/admindashboard" element={<Navbar />}>
          <Route index element={<AdminDashboard />} />
          <Route path="tenant" element={<Tenant />} />
          <Route path="paymentstable" element={<PaymentsTable />} />
          <Route path="reportlist" element={<ReportList />} />

          <Route path="rooms" element={<Rooms />} />
          <Route path="announcements" element={<Announcements />} />
          <Route path="logout" element={<Logout />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
