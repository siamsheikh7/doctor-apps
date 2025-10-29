import React, { useState } from "react";
import {
  FaUserMd,
  FaAward,
  FaUsers,
  FaStar,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCog,
  FaChartBar,
  FaUserFriends,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Link, useLocation } from "react-router-dom";
import doctor_img from "../../assets/doctor.png";

const StaffProfile = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const patientData = [
    { month: "Jan", patients: 40 },
    { month: "Feb", patients: 60 },
    { month: "Mar", patients: 35 },
    { month: "Apr", patients: 80 },
    { month: "May", patients: 55 },
    { month: "Jun", patients: 70 },
  ];

  const appointments = [
    { name: "John Doe", date: "Oct 6, 2025", time: "10:00 AM", type: "Online" },
    { name: "Emily Smith", date: "Oct 7, 2025", time: "02:30 PM", type: "In-person" },
    { name: "Michael Lee", date: "Oct 9, 2025", time: "11:15 AM", type: "Online" },
  ];

  const navItems = [
    { label: "Dashboard", icon: <FaChartBar />, path: "/staff-profile" },
    { label: "Patients", icon: <FaUserFriends />, path: "/patient-records" },
    { label: "Appointments", icon: <FaCalendarAlt />, path: "/appointments" },
    { label: "Messages", icon: <FaEnvelope />, path: "/message" },
    { label: "Settings", icon: <FaCog />, path: "/staff-settings" },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Top bar for small screens */}
      <div className="md:hidden bg-white shadow-md p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src={doctor_img} alt="Doctor" className="w-10 h-10 rounded-full border-2 border-green-500" />
          <h2 className="font-bold text-gray-700">Dr. Siam Ahmed</h2>
        </div>
        <button onClick={toggleMenu}>
          {menuOpen ? <FaTimes className="text-2xl text-gray-700" /> : <FaBars className="text-2xl text-gray-700" />}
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

        {/* Navigation */}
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
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 space-y-8 mt-0 md:mt-0">
        {/* Top Section */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 rounded-2xl text-white shadow-md">
          <h1 className="text-2xl font-bold">Welcome back, Dr. Siam 👋</h1>
          <p className="mt-2">12 Years Experience | Specialist in Cardiology</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[{
            icon: <FaUsers className="text-green-600 text-3xl" />,
            label: "Patients Treated",
            value: "1,200+",
          },{
            icon: <FaAward className="text-yellow-500 text-3xl" />,
            label: "Awards",
            value: "8",
          },{
            icon: <FaUserMd className="text-blue-500 text-3xl" />,
            label: "Years Experience",
            value: "12+",
          },{
            icon: <FaStar className="text-yellow-400 text-3xl" />,
            label: "Rating",
            value: "4.8",
          }].map((card, i) => (
            <div
              key={i}
              className="bg-white shadow-md p-6 rounded-2xl flex items-center gap-4 hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
            >
              {card.icon}
              <div>
                <h2 className="text-xl font-bold">{card.value}</h2>
                <p className="text-gray-600 text-sm">{card.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Middle Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Patients Chart */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
            <h2 className="text-lg font-semibold mb-4">Monthly Patients</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={patientData} barSize={40}>
                <defs>
                  <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#34D399" stopOpacity={0.3} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fill: "#4B5563" }} />
                <YAxis tick={{ fill: "#4B5563" }} />
                <Tooltip />
                <Bar dataKey="patients" fill="url(#colorPatients)" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Appointments */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
            <h2 className="text-lg font-semibold mb-4">Upcoming Appointments</h2>
            <ul className="space-y-3">
              {appointments.map((appt, index) => (
                <li
                  key={index}
                  className="flex justify-between items-center border-b pb-2 last:border-b-0 hover:bg-gray-50 p-2 rounded-md transition-all duration-200"
                >
                  <div>
                    <p className="font-medium">{appt.name}</p>
                    <p className="text-sm text-gray-500">
                      {appt.date} | {appt.time}
                    </p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-600 px-3 py-1 rounded-full">
                    {appt.type}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Rating */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
            <h2 className="text-lg font-semibold mb-4">Profile Rating</h2>
            <p className="text-lg font-bold text-yellow-500 mb-2">⭐ 4.8 / 5</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>⭐ 5 Stars - 85%</p>
              <p>⭐ 4 Stars - 10%</p>
              <p>⭐ 3 Stars - 3%</p>
              <p>⭐ 2 Stars - 2%</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
            <h2 className="text-lg font-semibold mb-4">Contact Info</h2>
            <div className="space-y-2 text-gray-700">
              <p className="flex items-center gap-2">
                <FaEnvelope /> siam.doctor@email.com
              </p>
              <p className="flex items-center gap-2">
                <FaPhone /> +880 123 456 789
              </p>
              <p className="flex items-center gap-2">
                <FaMapMarkerAlt /> Dhaka Medical Center, Dhaka
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffProfile;
