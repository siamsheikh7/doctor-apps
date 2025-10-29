import React, { useState } from "react";
import {
  FaUser,
  FaPlus,
  FaSearch,
  FaPhone,
  FaEnvelope,
  FaMale,
  FaFemale,
  FaCalendarAlt,
  FaClock,
  FaCheck,
  FaTimes,
  FaChartBar,
  FaUserFriends,
  FaCalendarCheck,
  FaCog,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import doctor_img from "../../assets/doctor.png";

const Patients = () => {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const patients = [
    { id: 1, name: "John Doe", age: 32, gender: "Male", phone: "+880 123 456 789", email: "john@example.com", lastVisit: "Sep 30, 2025", status: "Active" },
    { id: 2, name: "Emily Smith", age: 28, gender: "Female", phone: "+880 987 654 321", email: "emily@example.com", lastVisit: "Oct 1, 2025", status: "Active" },
    { id: 3, name: "Michael Lee", age: 40, gender: "Male", phone: "+880 555 666 777", email: "michael@example.com", lastVisit: "Sep 28, 2025", status: "Inactive" },
  ];

  const appointments = [
    { id: 101, patientName: "John Doe", date: "Oct 05, 2025", time: "10:30 AM", doctor: "Dr. Sarah Connor", department: "Cardiology", status: "Pending" },
    { id: 102, patientName: "Emily Smith", date: "Oct 06, 2025", time: "12:00 PM", doctor: "Dr. James Parker", department: "Dermatology", status: "Approved" },
    { id: 103, patientName: "Michael Lee", date: "Oct 07, 2025", time: "02:00 PM", doctor: "Dr. Alice Brown", department: "Neurology", status: "Cancelled" },
  ];

  const statusColors = {
    Active: "bg-green-100 text-green-700",
    Inactive: "bg-gray-100 text-gray-600",
    Pending: "bg-yellow-100 text-yellow-700",
    Approved: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-600",
  };

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const menuItems = [
    { label: "Dashboard", icon: <FaChartBar />, path: "/staff-profile" },
    { label: "Patients", icon: <FaUserFriends />, path: "/patient-records" },
    { label: "Appointments", icon: <FaCalendarCheck />, path: "/appointments" },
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
          {menuOpen ? <FaTimes className="text-2xl text-gray-700" /> : <FaPlus className="text-2xl text-gray-700" />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`bg-white shadow-lg p-6 space-y-6 md:w-64 w-full md:flex md:flex-col absolute md:relative z-20 md:z-auto transition-transform duration-300 ${
          menuOpen ? "translate-y-0" : "-translate-y-full"
        } md:translate-y-0`}
      >
        <div className="flex flex-col items-center text-center md:block">
          <img src={doctor_img} alt="Doctor" className="w-24 h-24 rounded-full border-4 border-green-500 shadow-md mx-auto md:mx-0" />
          <h2 className="text-lg font-bold mt-3">Dr. Siam Ahmed</h2>
          <p className="text-sm text-gray-500">Cardiologist</p>
        </div>

        <nav className="space-y-2 mt-4">
          {menuItems.map((item, i) => (
            <Link
              key={i}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 ${
                location.pathname === item.path
                  ? "bg-green-100 text-green-700 font-semibold"
                  : "text-gray-700 hover:bg-green-50 hover:text-green-600"
              }`}
            >
              {item.icon} {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Right Content */}
      <div className="flex-1 p-8 space-y-12">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 rounded-2xl shadow-md text-white flex flex-col md:flex-row justify-between items-center">
          <h1 className="text-2xl font-bold">Patients Section</h1>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search patient..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 rounded-lg shadow hover:bg-green-700 transition">
              <FaPlus /> Add Patient
            </button>
          </div>
        </div>

        {/* Patients Table */}
        <div className="bg-white p-6 rounded-2xl shadow-md overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">Patient List</h2>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-sm text-gray-600">
                <th className="p-3">Name</th>
                <th className="p-3">Age</th>
                <th className="p-3">Gender</th>
                <th className="p-3">Contact</th>
                <th className="p-3">Last Visit</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="border-b hover:bg-gray-50 text-sm">
                  <td className="p-3 flex items-center gap-2 font-medium">{patient.name}</td>
                  <td className="p-3">{patient.age} yrs</td>
                  <td className="p-3">{patient.gender}</td>
                  <td className="p-3 flex flex-col gap-1">
                    <span className="flex items-center gap-1">{patient.phone}</span>
                    <span className="flex items-center gap-1">{patient.email}</span>
                  </td>
                  <td className="p-3">{patient.lastVisit}</td>
                  <td className="p-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[patient.status]}`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="p-3 flex gap-2">
                    <button className="px-3 py-1 bg-blue-100 text-blue-600 rounded hover:bg-blue-200">View</button>
                    <button className="px-3 py-1 bg-yellow-100 text-yellow-600 rounded hover:bg-yellow-200">Edit</button>
                    <button className="px-3 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200">Delete</button>
                  </td>
                </tr>
              ))}
              {filteredPatients.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-3 text-center text-gray-500">No patients found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Appointments Table */}
        <div className="bg-white p-6 rounded-2xl shadow-md overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">Appointments</h2>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-sm text-gray-600">
                <th className="p-3">Patient</th>
                <th className="p-3">Date & Time</th>
                <th className="p-3">Doctor</th>
                <th className="p-3">Department</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt.id} className="border-b hover:bg-gray-50 text-sm">
                  <td className="p-3">{appt.patientName}</td>
                  <td className="p-3 flex flex-col gap-1">
                    <span>{appt.date}</span>
                    <span>{appt.time}</span>
                  </td>
                  <td className="p-3">{appt.doctor}</td>
                  <td className="p-3">{appt.department}</td>
                  <td className="p-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[appt.status]}`}>{appt.status}</span>
                  </td>
                  <td className="p-3 flex gap-2">
                    <button className="px-3 py-1 bg-green-100 text-green-600 rounded hover:bg-green-200 flex items-center gap-1">
                      <FaCheck /> Approve
                    </button>
                    <button className="px-3 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200 flex items-center gap-1">
                      <FaTimes /> Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Patients;
