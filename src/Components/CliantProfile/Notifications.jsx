import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaUser,
  FaHeartbeat,
  FaCalendarCheck,
  FaStar,
  FaUserMd,
  FaSignOutAlt,
  FaBell,
  FaPills,
  FaMoneyBill,
  FaCog,
} from "react-icons/fa";

const Notification = () => {
  const [filter, setFilter] = useState("all");
  const location = useLocation();
  const currentPath = location.pathname;
  const [menuOpen, setMenuOpen] = useState(false); // for mobile menu

  const notifications = [
    {
      id: 1,
      type: "appointment",
      icon: <FaCalendarCheck />,
      title: "Appointment Confirmed",
      message:
        "Your appointment with Dr. Siam Ahmed is confirmed for October 10, 2025 at 11:00 AM.",
      time: "2 hours ago",
      unread: true,
    },
    {
      id: 2,
      type: "prescription",
      icon: <FaPills />,
      title: "New Prescription Added",
      message: "Dr. Rafi Hasan added a new prescription to your medical record.",
      time: "5 hours ago",
      unread: true,
    },
    {
      id: 3,
      type: "billing",
      icon: <FaMoneyBill />,
      title: "Payment Successful",
      message: "Your payment of $75 for consultation has been received.",
      time: "1 day ago",
      unread: false,
    },
    {
      id: 4,
      type: "system",
      icon: <FaCog />,
      title: "Security Alert",
      message: "You logged in from a new device (Chrome, Windows).",
      time: "2 days ago",
      unread: false,
    },
  ];

  const filteredNotifications =
    filter === "all"
      ? notifications
      : notifications.filter((n) => n.type === filter);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`w-full md:w-64 bg-white shadow-lg p-6 flex flex-col z-20 transition-all duration-300 ${
          menuOpen ? "block" : "hidden md:flex"
        }`}
      >
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto rounded-full bg-gray-200 flex items-center justify-center shadow">
            <FaUser className="text-gray-500 text-4xl" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-gray-700">John Doe</h2>
          <p className="text-sm text-gray-500">Patient ID: #10234</p>
        </div>

        <nav className="space-y-3 flex-1">
          <Link
            to="/profile"
            className={`flex items-center gap-2 ${
              currentPath === "/profile"
                ? "text-green-600 font-semibold"
                : "text-gray-600"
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
            <FaUser /> Notification
          </Link>
          <Link
            to="/settings"
            className={`flex items-center gap-2 ${
              currentPath === "/settings"
                ? "text-green-600 font-semibold"
                : "text-gray-600"
            } hover:text-green-600 transition`}
          >
            <FaUser /> Setting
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

      {/* Right Section */}
      <div className="flex-1 p-4 sm:p-6 md:p-8 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 rounded-2xl shadow-md flex flex-col sm:flex-row justify-between sm:items-center gap-3">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <FaBell /> Notifications
            </h1>
            <p className="text-green-100 text-sm">
              Stay updated with your latest alerts and health updates
            </p>
          </div>
          <button className="bg-green-500 hover:bg-green-700 px-4 py-2 rounded-full text-sm shadow transition">
            Mark all as read
          </button>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3">
          {[
            { name: "All", value: "all" },
            { name: "Appointments", value: "appointment" },
            { name: "Prescriptions", value: "prescription" },
            { name: "Billing", value: "billing" },
            { name: "System", value: "system" },
          ].map((btn) => (
            <button
              key={btn.value}
              onClick={() => setFilter(btn.value)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition ${
                filter === btn.value
                  ? "bg-green-600 text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-green-50"
              }`}
            >
              {btn.name}
            </button>
          ))}
        </div>

        {/* Notifications */}
        <div className="space-y-4">
          {filteredNotifications.map((n) => (
            <div
              key={n.id}
              className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 rounded-2xl shadow-md border transition hover:shadow-lg ${
                n.unread ? "bg-green-50 border-green-200" : "bg-white border-gray-200"
              }`}
            >
              <div
                className={`w-12 h-12 flex items-center justify-center rounded-full text-xl shrink-0 ${
                  n.unread ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-500"
                }`}
              >
                {n.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{n.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{n.message}</p>
                <span className="text-xs text-gray-400 mt-2 inline-block">{n.time}</span>
              </div>
              {n.unread && <span className="w-3 h-3 bg-green-500 rounded-full mt-1 sm:mt-2"></span>}
            </div>
          ))}

          {filteredNotifications.length === 0 && (
            <div className="text-center text-gray-500 py-20 bg-white rounded-2xl shadow-md">
              No notifications found for this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notification;
