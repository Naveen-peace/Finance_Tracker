// src/layouts/AppLayout.jsx
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AppLayout() {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex h-screen bg-gradient-to-br from-purple-300 via-blue-200 to-teal-200">

      {/* Sidebar */}
      <Navbar open={open} setOpen={setOpen} />

      {/* Main Content */}
      <div
        className={`flex-1 transition-all duration-300 ${
          open ? "ml-[220px]" : "ml-[80px]"
        }`}
      >
        {/* Page content */}
        <div className="p-6 overflow-y-auto h-[90vh]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}