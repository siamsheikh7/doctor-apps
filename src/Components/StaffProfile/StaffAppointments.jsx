import React, { useState } from "react";
import {
  FaCalendarAlt,
  FaPlus,
  FaSearch,
  FaUser,
  FaVideo,
  FaClinicMedical,
  FaChartBar,
  FaUserFriends,
  FaCalendarCheck,
  FaEnvelope,
  FaCog,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import doctor_img from "../../assets/doctor.png";

const StaffAppointments = () => {
  const [view, setView] = useState("list");
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const appointments = [
    {
      id: 1,
      patient: "John Doe",
      date: "Oct 10, 2025",
      time: "10:00 AM",
      type: "Online",
      status: "Confirmed",
      doctor: "Dr. Siam",
    },
    {
      id: 2,
      patient: "Emily Smith",
      date: "Oct 11, 2025",
      time: "02:30 PM",
      type: "In-person",
      status: "Pending",
      doctor: "Dr. Siam",
    },
    {
      id: 3,
      patient: "Michael Lee",
      date: "Oct 12, 2025",
      time: "11:15 AM",
      type: "Online",
      status: "Cancelled",
      doctor: "Dr. Siam",
    },
  ];

  const statusColors = {
    Confirmed: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  const navItems = [
    { label: "Dashboard", icon: <FaChartBar />, path: "/staff-profile" },
    { label: "Patients", icon: <FaUserFriends />, path: "/patient-records" },
    { label: "Appointments", icon: <FaCalendarCheck />, path: "/appointments" },
    { label: "Messages", icon: <FaEnvelope />, path: "/message" },
    { label: "Settings", icon: <FaCog />, path: "/staff-settings" },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Topbar for small screens */}
      <div className="md:hidden bg-white shadow-md p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img
            src={doctor_img}
            alt="Doctor"
            className="w-10 h-10 rounded-full border-2 border-green-500"
          />
          <h2 className="font-bold text-gray-700">Dr. Siam Ahmed</h2>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? (
            <FaTimes className="text-2xl text-gray-700" />
          ) : (
            <FaBars className="text-2xl text-gray-700" />
          )}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`bg-white shadow-lg p-6 space-y-6 md:w-64 w-full md:flex md:flex-col absolute md:relative z-20 md:z-auto transition-transform duration-300 ${
          menuOpen ? "translate-y-0" : "-translate-y-full"
        } md:translate-y-0`}
      >
        <div className="flex flex-col items-center text-center md:block">
          <img
            src={doctor_img}
            alt="Doctor"
            className="w-24 h-24 rounded-full border-4 border-green-500 shadow-md mx-auto md:mx-0"
          />
          <h2 className="text-lg font-bold mt-3">Dr. Siam Ahmed</h2>
          <p className="text-sm text-gray-500">Cardiologist</p>
        </div>

        <nav className="space-y-2 mt-4">
          {navItems.map((item, i) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={i}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 ${
                  isActive
                    ? "bg-green-100 text-green-700 font-semibold"
                    : "text-gray-700 hover:bg-green-50 hover:text-green-600"
                }`}
              >
                {item.icon} {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 sm:p-6 md:p-8 space-y-6 mt-0 md:mt-0">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow-md gap-4">
          <h1 className="text-2xl font-bold text-gray-700 text-center md:text-left">
            Appointments
          </h1>
          <div className="flex flex-wrap justify-center md:justify-end gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition">
              <FaPlus /> Add New
            </button>
            <button
              onClick={() => setView(view === "list" ? "calendar" : "list")}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
            >
              <FaCalendarAlt />
              {view === "list" ? "Calendar View" : "List View"}
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-2xl shadow-md flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <FaSearch className="absolute left-3 top-3 text-gray-500" />
              <input
                type="text"
                placeholder="Search patient..."
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-3 w-full md:w-auto justify-center">
            <select className="px-4 py-2 border rounded-lg focus:ring-green-400">
              <option>Status</option>
              <option>Confirmed</option>
              <option>Pending</option>
              <option>Cancelled</option>
            </select>
            <select className="px-4 py-2 border rounded-lg focus:ring-green-400">
              <option>Type</option>
              <option>Online</option>
              <option>In-person</option>
            </select>
          </div>
        </div>

        {/* List View */}
        {view === "list" && (
          <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-md overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-3 text-gray-600">Patient</th>
                  <th className="p-3 text-gray-600">Doctor</th>
                  <th className="p-3 text-gray-600">Date</th>
                  <th className="p-3 text-gray-600">Time</th>
                  <th className="p-3 text-gray-600">Type</th>
                  <th className="p-3 text-gray-600">Status</th>
                  <th className="p-3 text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appt) => (
                  <tr
                    key={appt.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="p-3 flex items-center gap-2">
                      <FaUser className="text-gray-400" /> {appt.patient}
                    </td>
                    <td className="p-3">{appt.doctor}</td>
                    <td className="p-3">{appt.date}</td>
                    <td className="p-3">{appt.time}</td>
                    <td className="p-3 flex items-center gap-2">
                      {appt.type === "Online" ? (
                        <FaVideo className="text-green-500" />
                      ) : (
                        <FaClinicMedical className="text-blue-500" />
                      )}
                      {appt.type}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[appt.status]}`}
                      >
                        {appt.status}
                      </span>
                    </td>
                    <td className="p-3 flex flex-wrap gap-2">
                      <button className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition">
                        View
                      </button>
                      <button className="px-3 py-1 text-sm bg-yellow-100 text-yellow-600 rounded hover:bg-yellow-200 transition">
                        Reschedule
                      </button>
                      <button className="px-3 py-1 text-sm bg-red-100 text-red-600 rounded hover:bg-red-200 transition">
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Calendar View */}
        {view === "calendar" && (
          <div className="bg-white p-6 rounded-2xl shadow-md text-center text-gray-500">
            <p>📅 Calendar View Coming Soon...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffAppointments;
