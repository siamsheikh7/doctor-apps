import React, { useState } from "react";
import {
  FaUser,
  FaHeartbeat,
  FaCalendarCheck,
  FaStar,
  FaUserMd,
  FaSignOutAlt,
  FaHistory,
  FaChartLine,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const Profile = () => {
  const [selectedTab, setSelectedTab] = useState("overview");
  const location = useLocation();
  const currentPath = location.pathname;
  const [menuOpen, setMenuOpen] = useState(false);

  const patientDetails = {
    name: "John Doe",
    age: 34,
    gender: "Male",
    phone: "+880 123 456 789",
    bloodGroup: "O+",
    address: "Dhaka, Bangladesh",
    lastVisit: "September 25, 2025",
    conditions: ["Hypertension", "Mild Diabetes"],
  };

  const patientHistory = [
    { date: "2025-09-25", description: "Routine check-up", doctor: "Dr. Siam Ahmed" },
    { date: "2025-07-10", description: "Cardiology consultation", doctor: "Dr. Rafi Hasan" },
    { date: "2025-05-05", description: "Blood test and ECG", doctor: "Dr. Siam Ahmed" },
  ];

  const favoriteDoctors = [
    { name: "Dr. Siam Ahmed", specialty: "Cardiologist" },
    { name: "Dr. Rafi Hasan", specialty: "Endocrinologist" },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`w-full md:w-64 bg-white shadow-lg p-6 flex flex-col md:h-screen transition-all duration-300 ${
          menuOpen ? "block" : "hidden md:flex"
        }`}
      >
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto rounded-full bg-gray-200 flex items-center justify-center shadow">
            <FaUser className="text-gray-500 text-4xl" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-gray-700">{patientDetails.name}</h2>
          <p className="text-sm text-gray-500">Patient ID: #10234</p>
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
              currentPath === "/health-records" ? "text-green-600 font-semibold" : "text-gray-600"
            } hover:text-green-600 transition`}
          >
            <FaHeartbeat /> Health Records
          </Link>

          <Link
            to="/my-appointments"
            className={`flex items-center gap-2 ${
              currentPath === "/my-appointments" ? "text-green-600 font-semibold" : "text-gray-600"
            } hover:text-green-600 transition`}
          >
            <FaStar /> My Appointment
          </Link>

          <Link
            to="/favorite-doctors"
            className={`flex items-center gap-2 ${
              currentPath === "/favorite-doctors" ? "text-green-600 font-semibold" : "text-gray-600"
            } hover:text-green-600 transition`}
          >
            <FaUserMd /> Favorite Doctors
          </Link>

          <Link
            to="/notifications"
            className={`flex items-center gap-2 ${
              currentPath === "/notifications" ? "text-green-600 font-semibold" : "text-gray-600"
            } hover:text-green-600 transition`}
          >
            <FaUser /> Notification
          </Link>

          <Link
            to="/settings"
            className={`flex items-center gap-2 ${
              currentPath === "/settings" ? "text-green-600 font-semibold" : "text-gray-600"
            } hover:text-green-600 transition`}
          >
            <FaUser /> Setting
          </Link>
        </nav>

        <button className="mt-6 flex items-center gap-2 text-red-500 hover:text-red-700 justify-center md:justify-start">
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden bg-white shadow-md px-4 py-2 flex items-center justify-between"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="font-semibold text-gray-700">Menu</span>
      </button>

      {/* Main Content */}
      <div className="flex-1 p-4 sm:p-6 md:p-8 space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-4 sm:p-6 rounded-2xl shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">Patient Profile 🩺</h1>
            <p className="text-green-100 text-sm">Detailed health and visit history of the patient</p>
          </div>
          <span className="text-xs sm:text-sm bg-green-500 px-3 py-1 rounded-full shadow">Active Patient</span>
        </div>

        {/* Patient Info */}
        <div className="bg-white shadow-md rounded-2xl p-4 sm:p-6 hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <FaUser className="text-green-500" /> Personal Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(patientDetails).map(([key, value]) => (
              <div key={key}>
                <p className="text-sm text-gray-500 capitalize">{key}</p>
                <p className="font-medium text-gray-800">{Array.isArray(value) ? value.join(", ") : value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Health Summary & Service History */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white shadow-md rounded-2xl p-4 sm:p-6 hover:shadow-lg transition">
            <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <FaChartLine className="text-green-500" /> Health Summary
            </h2>
            <ul className="space-y-3">
              <li className="flex justify-between text-sm sm:text-base"><span className="text-gray-600">BMI:</span> <span className="font-semibold text-gray-800">23.4</span></li>
              <li className="flex justify-between text-sm sm:text-base"><span className="text-gray-600">Blood Pressure:</span> <span className="font-semibold text-gray-800">120/80 mmHg</span></li>
              <li className="flex justify-between text-sm sm:text-base"><span className="text-gray-600">Heart Rate:</span> <span className="font-semibold text-gray-800">76 bpm</span></li>
              <li className="flex justify-between text-sm sm:text-base"><span className="text-gray-600">Glucose Level:</span> <span className="font-semibold text-gray-800">98 mg/dL</span></li>
            </ul>
          </div>

          <div className="bg-white shadow-md rounded-2xl p-4 sm:p-6 hover:shadow-lg transition">
            <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <FaHistory className="text-green-500" /> Service History
            </h2>
            <ul className="space-y-3">
              {patientHistory.map((record, i) => (
                <li key={i} className="border-b pb-2 last:border-b-0">
                  <p className="font-medium text-gray-800 text-sm sm:text-base">{record.description}</p>
                  <p className="text-xs sm:text-sm text-gray-500">{record.date} — {record.doctor}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Favorite Doctors */}
        <div className="bg-white shadow-md rounded-2xl p-4 sm:p-6 hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <FaStar className="text-green-500" /> Favorite Doctors
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {favoriteDoctors.map((doc, i) => (
              <div key={i} className="border rounded-xl p-4 flex flex-col items-center text-center hover:bg-green-50 transition">
                <div className="w-16 h-16 bg-green-100 flex items-center justify-center rounded-full mb-2">
                  <FaUserMd className="text-green-600 text-2xl" />
                </div>
                <p className="font-semibold text-gray-800">{doc.name}</p>
                <p className="text-sm text-gray-500">{doc.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
