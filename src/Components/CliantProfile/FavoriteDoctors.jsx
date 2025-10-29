import React, { useState } from "react";
import { FaBell } from "react-icons/fa";
import {
  FaUser,
  FaStar,
  FaCalendarCheck,
  FaStethoscope,
  FaUserMd,
  FaHeartbeat,
  FaSignOutAlt,
  FaHistory,
  FaChartLine,
} from "react-icons/fa";
import doctorImg1 from "../../assets/doctor-1.png";
import doctorImg2 from "../../assets/doctor-2.png";
import doctorImg3 from "../../assets/doctor-3.png";
import { Link, useLocation } from "react-router-dom";

const FavoriteDoctors = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [menuOpen, setMenuOpen] = useState(false);

  const favoriteDoctors = [
    {
      name: "Dr. Jane Smith",
      specialty: "Cardiologist",
      rating: 4.8,
      availability: "Mon-Fri",
      img: doctorImg1,
    },
    {
      name: "Dr. Siam Ahmed",
      specialty: "Neurologist",
      rating: 4.6,
      availability: "Tue-Thu",
      img: doctorImg2,
    },
    {
      name: "Dr. Rafiq Hasan",
      specialty: "Dermatologist",
      rating: 4.9,
      availability: "Mon, Wed, Fri",
      img: doctorImg3,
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
          <h2 className="mt-4 text-xl font-bold text-gray-700">
            Dr. Jane Smith
          </h2>
          <p className="text-sm text-gray-500">Cardiologist</p>
        </div>

        <nav className="space-y-3 flex-1">
          <Link
            to="/profile"
            className={`flex items-center gap-2 ${
              currentPath === "/" ? "text-green-600 font-semibold" : "text-gray-600"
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
      </div>

      {/* Toggle button for mobile */}
      <button
        className="md:hidden bg-white shadow-md px-4 py-2 flex items-center justify-between"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="font-semibold text-gray-700">Menu</span>
        <FaBell className="text-gray-500" />
      </button>

      {/* Right Content */}
      <div className="flex-1 p-4 sm:p-6 md:p-8 space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 rounded-2xl shadow-md flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          <div>
            <h1 className="text-2xl font-bold">My Favorite Doctors 👨‍⚕️</h1>
            <p className="text-purple-100 mt-1">
              Review and manage your favorite doctors easily
            </p>
          </div>
        </div>

        {/* Favorite Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteDoctors.map((doc, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-xl transition"
            >
              <img
                src={doc.img}
                alt={doc.name}
                className="w-24 h-24 rounded-full border-4 border-purple-500 shadow-md"
              />
              <h3 className="text-lg font-bold mt-4">{doc.name}</h3>
              <p className="text-sm text-gray-500">{doc.specialty}</p>
              <div className="flex items-center mt-2 gap-2">
                <FaStar className="text-yellow-400" /> <span>{doc.rating}</span>
              </div>
              <p className="text-gray-600 mt-1 text-sm">
                Available: {doc.availability}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full justify-center">
                <button className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 transition w-full sm:w-auto">
                  View Profile
                </button>
                <button className="bg-green-500 text-white px-4 py-2 rounded-full hover:bg-green-600 transition w-full sm:w-auto">
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FavoriteDoctors;
