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
  FaCog,
  FaLock,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState({
    appointments: true,
    prescriptions: true,
    billing: true,
    promotions: false,
  });

  return (
    <div
      className={`flex flex-col md:flex-row min-h-screen ${
        darkMode ? "bg-gray-900" : "bg-gray-100"
      }`}
    >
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

        <button className="mt-6 flex items-center gap-2 text-red-500 hover:text-red-700">
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* Toggle button for mobile */}
      <button
        className="md:hidden bg-white shadow-md px-4 py-2 flex items-center justify-between"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="font-semibold text-gray-700">Menu</span>
        <FaBell className="text-gray-500" />
      </button>

      {/* Right Side – Settings Section */}
      <div className="flex-1 p-4 sm:p-6 md:p-8 space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 rounded-2xl shadow-md flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <FaCog /> Settings
            </h1>
            <p className="text-green-100 text-sm">
              Manage your account, privacy, and preferences
            </p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-green-500 hover:bg-green-700 px-4 py-2 rounded-full text-sm shadow transition w-full sm:w-auto"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* Account Information */}
        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <FaUser className="text-green-500" /> Account Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="text-sm text-gray-500">Email</label>
              <div className="relative mt-1">
                <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full border border-gray-300 rounded-lg p-2 pl-10 focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-500">Phone</label>
              <div className="relative mt-1">
                <FaPhone className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="+880 123 456 789"
                  className="w-full border border-gray-300 rounded-lg p-2 pl-10 focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-500">Address</label>
              <div className="relative mt-1">
                <FaMapMarkerAlt className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Dhaka, Bangladesh"
                  className="w-full border border-gray-300 rounded-lg p-2 pl-10 focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
          </div>
          <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
            Save Changes
          </button>
        </div>

        {/* Security Settings */}
        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <FaLock className="text-green-500" /> Security Settings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="password"
              placeholder="Old Password"
              className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500"
            />
            <input
              type="password"
              placeholder="New Password"
              className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500"
            />
          </div>
          <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
            Update Password
          </button>
        </div>

        {/* Notification Preferences */}
        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <FaBell className="text-green-500" /> Notification Preferences
          </h2>
          <div className="space-y-3">
            {Object.keys(notifications).map((key) => (
              <div
                key={key}
                className="flex justify-between items-center border-b pb-2 last:border-b-0"
              >
                <p className="capitalize text-gray-700">
                  {key.replace(/([A-Z])/g, " $1")}
                </p>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications[key]}
                    onChange={() =>
                      setNotifications({
                        ...notifications,
                        [key]: !notifications[key],
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-500 transition"></div>
                  <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full peer-checked:translate-x-5 transition"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <FaUser className="text-green-500" /> Privacy Settings
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <p className="text-gray-700">Show my profile to doctors</p>
              <input type="checkbox" className="toggle toggle-success" />
            </div>
            <div className="flex justify-between items-center">
              <p className="text-gray-700">
                Share my medical history automatically
              </p>
              <input type="checkbox" className="toggle toggle-success" />
            </div>
            <div className="flex justify-between items-center">
              <p className="text-gray-700">Allow saving session data</p>
              <input type="checkbox" className="toggle toggle-success" />
            </div>
          </div>
        </div>

        {/* Delete Account */}
        <div className="text-center">
          <button className="mt-6 text-red-500 border border-red-500 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
