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
  FaHeartbeat,
  FaPrescriptionBottleAlt,
  FaChartLine,
  FaStethoscope,
  FaDownload,
} from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const HealthRecords = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu toggle

  const vitalsData = [
    { date: "Sep 1", bp: 120, hr: 78 },
    { date: "Sep 5", bp: 118, hr: 76 },
    { date: "Sep 10", bp: 130, hr: 82 },
    { date: "Sep 15", bp: 115, hr: 74 },
    { date: "Sep 20", bp: 125, hr: 79 },
    { date: "Sep 25", bp: 122, hr: 77 },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`w-full md:w-64 bg-white shadow-lg p-6 flex flex-col md:h-auto h-fit z-20 transition-all duration-300 ${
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

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-8 space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-2xl text-white shadow-md">
          <h1 className="text-2xl font-bold">Patient Health Records 🩺</h1>
          <p className="mt-2 text-blue-100">
            Comprehensive overview of health data and history
          </p>
        </div>

        {/* Health Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {[
            {
              icon: <FaHeartbeat className="text-red-500 text-3xl" />,
              label: "Blood Pressure",
              value: "120/80 mmHg",
            },
            {
              icon: <FaStethoscope className="text-green-500 text-3xl" />,
              label: "Heart Rate",
              value: "78 bpm",
            },
            {
              icon: <FaPrescriptionBottleAlt className="text-blue-500 text-3xl" />,
              label: "Active Medications",
              value: "3",
            },
            {
              icon: <FaChartLine className="text-indigo-500 text-3xl" />,
              label: "Health Progress",
              value: "Stable",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="bg-white shadow-md p-6 rounded-2xl flex items-center gap-4 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
            >
              {card.icon}
              <div>
                <h2 className="text-lg font-semibold text-gray-800">{card.label}</h2>
                <p className="text-sm text-gray-600">{card.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Chart Section */}
        <div className="bg-white shadow-md rounded-2xl p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">
            Vitals Tracking (Last 30 Days)
          </h2>
          <div className="w-full min-w-[300px] h-64 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={vitalsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" tick={{ fill: "#6B7280" }} />
                <YAxis tick={{ fill: "#6B7280" }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="bp"
                  stroke="#ef4444"
                  strokeWidth={2}
                  name="Blood Pressure"
                />
                <Line
                  type="monotone"
                  dataKey="hr"
                  stroke="#10b981"
                  strokeWidth={2}
                  name="Heart Rate"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Records and Reports */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Medical History */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition-all">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Medical History
            </h2>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>• Hypertension - Diagnosed 2019</li>
              <li>• Type 2 Diabetes - Diagnosed 2021</li>
              <li>• Annual checkup completed - June 2025</li>
              <li>• No known allergies</li>
            </ul>
          </div>

          {/* Lab Reports */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition-all">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Lab Reports
            </h2>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>
                🧪 Blood Test - <span className="text-gray-800 font-medium">Normal</span>
              </li>
              <li>
                💉 Cholesterol - <span className="text-yellow-500 font-medium">Slightly High</span>
              </li>
              <li>
                🩸 Sugar Level - <span className="text-green-500 font-medium">Good</span>
              </li>
              <li>
                🦴 X-Ray Report - <span className="text-gray-800 font-medium">Normal</span>
              </li>
            </ul>
            <button className="mt-4 flex items-center gap-2 text-blue-600 hover:underline text-sm">
              <FaDownload /> Download All Reports
            </button>
          </div>
        </div>

        {/* Doctor Notes */}
        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition-all">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">
            Doctor’s Recommendations
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Continue current medication dosage for hypertension. Maintain a
            low-sodium diet and check blood pressure twice weekly. Schedule
            follow-up appointment in two weeks to review results. Encourage 30
            minutes of light exercise daily and monitor glucose level weekly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HealthRecords;
