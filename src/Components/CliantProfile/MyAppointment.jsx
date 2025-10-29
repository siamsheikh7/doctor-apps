import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaUser,
  FaCalendarCheck,
  FaFileMedical,
  FaStar,
  FaBell,
  FaSignOutAlt,
  FaUserMd,
  FaStethoscope,
  FaClock,
  FaRegCalendarAlt,
  FaCheckCircle,
  FaHistory,
  FaHeartbeat,
} from "react-icons/fa";

const PatientAppointment = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [menuOpen, setMenuOpen] = useState(false); // for mobile menu

  const appointment = {
    doctor: "Dr. Jane Smith",
    specialty: "Cardiologist",
    date: "October 8, 2025",
    time: "10:30 AM",
    type: "In-person",
    status: "Confirmed",
    location: "Heart Care Center, Room 205",
  };

  const history = [
    {
      date: "Sept 20, 2025",
      doctor: "Dr. Siam Ahmed",
      type: "Online",
      status: "Completed",
    },
    {
      date: "Aug 10, 2025",
      doctor: "Dr. Jane Smith",
      type: "In-person",
      status: "Completed",
    },
    {
      date: "July 1, 2025",
      doctor: "Dr. Rafiq Hasan",
      type: "Online",
      status: "Cancelled",
    },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`w-full md:w-64 bg-white shadow-lg p-6 flex flex-col z-20 transition-all duration-300 ${
          menuOpen ? "block" : "hidden md:flex"
        }`}
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto rounded-full bg-gray-200 flex items-center justify-center shadow">
            <FaUser className="text-gray-500 text-4xl" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-gray-700">Dr. Jane Smith</h2>
          <p className="text-sm text-gray-500">Cardiologist</p>
        </div>

        <nav className="space-y-3 flex-1">
          <Link
            to="/profile"
            className={`flex items-center gap-2 ${
              currentPath === "/profile" ? "text-green-600 font-semibold" : "text-gray-600"
            } hover:text-green-600 transition`}
          >
            <FaCalendarCheck /> Profile
          </Link>
          <Link
            to="/health-records"
            className={`flex items-center gap-2 ${
              currentPath === "/health-records"
                ? "text-green-600 font-semibold"
                : "text-gray-600"
            } hover:text-green-600 transition`}
          >
            <FaHeartbeat /> Health Records
          </Link>
          <Link
            to="/my-appointments"
            className={`flex items-center gap-2 ${
              currentPath === "/my-appointments"
                ? "text-green-600 font-semibold"
                : "text-gray-600"
            } hover:text-green-600 transition`}
          >
            <FaStar /> My Appointment
          </Link>
          <Link
            to="/favorite-doctors"
            className={`flex items-center gap-2 ${
              currentPath === "/favorite-doctors"
                ? "text-green-600 font-semibold"
                : "text-gray-600"
            } hover:text-green-600 transition`}
          >
            <FaUserMd /> Favorite Doctors
          </Link>
          <Link
            to="/notifications"
            className={`flex items-center gap-2 ${
              currentPath === "/notifications"
                ? "text-green-600 font-semibold"
                : "text-gray-600"
            } hover:text-green-600 transition`}
          >
            <FaBell /> Notifications
          </Link>
          <Link
            to="/settings"
            className={`flex items-center gap-2 ${
              currentPath === "/settings"
                ? "text-green-600 font-semibold"
                : "text-gray-600"
            } hover:text-green-600 transition`}
          >
            <FaUser /> Settings
          </Link>
        </nav>

        <button className="mt-6 flex items-center gap-2 text-red-500 hover:text-red-700 justify-center md:justify-start">
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* Mobile toggle button */}
      <button
        className="md:hidden bg-white shadow-md px-4 py-2 flex items-center justify-between w-full"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="font-semibold text-gray-700">Menu</span>
        <FaBell className="text-gray-500" />
      </button>

      {/* Right Content */}
      <div className="flex-1 p-4 sm:p-6 md:p-8 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-2xl shadow-md">
          <h1 className="text-xl sm:text-2xl font-bold">My Appointments 🩺</h1>
          <p className="text-blue-100 mt-1 text-sm sm:text-base">
            Track your scheduled visits and review your previous appointments
          </p>
        </div>

        {/* Upcoming Appointment */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <FaStethoscope className="text-blue-500" /> Upcoming Appointment
          </h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 text-sm sm:text-base">
              <p className="text-gray-600">
                <strong>Doctor:</strong> {appointment.doctor}
              </p>
              <p className="text-gray-600">
                <strong>Specialty:</strong> {appointment.specialty}
              </p>
              <p className="text-gray-600">
                <strong>Location:</strong> {appointment.location}
              </p>
            </div>
            <div className="space-y-2 text-sm sm:text-base">
              <p className="text-gray-600 flex items-center gap-2">
                <FaRegCalendarAlt className="text-blue-500" />
                <strong>Date:</strong> {appointment.date}
              </p>
              <p className="text-gray-600 flex items-center gap-2">
                <FaClock className="text-blue-500" />
                <strong>Time:</strong> {appointment.time}
              </p>
              <p className="text-gray-600">
                <strong>Type:</strong> {appointment.type}
              </p>
              <p className="text-gray-600">
                <strong>Status:</strong>{" "}
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    appointment.status === "Confirmed"
                      ? "bg-green-100 text-green-700"
                      : appointment.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {appointment.status}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Appointment History */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <FaHistory className="text-indigo-500" /> Previous Appointments
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-xs sm:text-sm">
              <thead className="bg-gray-50 text-gray-700 font-semibold">
                <tr>
                  <th className="px-6 py-3 text-left">Date</th>
                  <th className="px-6 py-3 text-left">Doctor</th>
                  <th className="px-6 py-3 text-left">Type</th>
                  <th className="px-6 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item, i) => (
                  <tr key={i} className="border-b hover:bg-gray-50 transition">
                    <td className="px-6 py-3 text-gray-700">{item.date}</td>
                    <td className="px-6 py-3 text-gray-700">{item.doctor}</td>
                    <td className="px-6 py-3 text-gray-700">{item.type}</td>
                    <td className="px-6 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : item.status === "Cancelled"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Follow-up Progress */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <FaCheckCircle className="text-green-500" /> Appointment Progress
          </h2>
          <div className="flex justify-between items-center mt-8 relative">
            {[{ step: "Booked", completed: true }, { step: "Confirmed", completed: true }, { step: "Completed", completed: false }].map((item, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className={`w-10 h-10 flex items-center justify-center rounded-full ${item.completed ? "bg-green-500 text-white" : "bg-gray-200 text-gray-500"}`}>
                  {item.completed ? "✓" : index + 1}
                </div>
                <p className={`mt-2 text-xs sm:text-sm ${item.completed ? "text-green-600" : "text-gray-600"}`}>
                  {item.step}
                </p>
              </div>
            ))}
            {/* Connecting Line */}
            <div className="absolute top-5 left-14 right-14 h-1 bg-gray-200 z-0">
              <div className="h-1 bg-green-500 w-2/4"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientAppointment;
