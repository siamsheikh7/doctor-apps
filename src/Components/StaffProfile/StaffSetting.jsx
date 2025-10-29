import React, { useState } from "react";
import {
  FaChartBar,
  FaUserFriends,
  FaCalendarAlt,
  FaEnvelope,
  FaCog,
  FaSignOutAlt,
  FaEdit,
  FaLock,
  FaBell,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import doctor_img from "../../assets/doctor.png";

const StaffSetting = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "Dr. Siam Ahmed",
    email: "siam.doctor@email.com",
    phone: "+880 123 456 789",
    specialization: "Cardiologist",
    location: "Dhaka Medical Center, Dhaka",
  });

  const [notifications, setNotifications] = useState({
    appointments: true,
    messages: true,
    patientFeedback: false,
  });

  const location = useLocation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleToggle = (type) => {
    setNotifications({ ...notifications, [type]: !notifications[type] });
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  // Sidebar items with routes
  const menuItems = [
    { label: "Dashboard", icon: <FaChartBar />, path: "/staff-profile" },
    { label: "Patients", icon: <FaUserFriends />, path: "/patient-records" },
    { label: "Appointments", icon: <FaCalendarAlt />, path: "/appointments" },
    { label: "Messages", icon: <FaEnvelope />, path: "/message" },
    { label: "Settings", icon: <FaCog />, path: "/staff-settings" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg p-6 space-y-6">
        <div className="flex flex-col items-center text-center">
          <img
            src={doctor_img}
            alt="Doctor"
            className="w-24 h-24 rounded-full border-4 border-green-500 shadow-md"
          />
          <h2 className="text-lg font-bold mt-3">Dr. Siam Ahmed</h2>
          <p className="text-sm text-gray-500">Cardiologist</p>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item, i) => (
            <Link
              key={i}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 transition-all duration-300 ${
                location.pathname === item.path
                  ? "bg-green-50 text-green-600 font-semibold border-l-4 border-green-500"
                  : "hover:bg-green-50 hover:text-green-600"
              }`}
            >
              {item.icon} {item.label}
            </Link>
          ))}
        </nav>

        <button className="flex items-center gap-3 text-red-500 hover:text-red-700 transition mt-auto">
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* Main Settings Panel */}
      <div className="flex-1 p-8 space-y-8">
        {/* Page Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 rounded-2xl text-white shadow-md">
          <h1 className="text-2xl font-bold">Account Settings ⚙️</h1>
          <p className="mt-1 text-sm text-green-100">
            Manage your personal information, security, and notifications.
          </p>
        </div>

        {/* Personal Information */}
        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
              <FaEdit className="text-green-500" /> Personal Information
            </h2>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="text-sm bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
            >
              {isEditing ? "Cancel" : "Edit"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.keys(formData).map((key) => (
              <div key={key}>
                <label className="block text-gray-600 text-sm mb-1 capitalize">
                  {key}
                </label>
                <input
                  type="text"
                  name={key}
                  value={formData[key]}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400 transition ${
                    isEditing ? "bg-white" : "bg-gray-100 cursor-not-allowed"
                  }`}
                />
              </div>
            ))}
          </div>

          {isEditing && (
            <div className="mt-6 text-right">
              <button
                onClick={handleSave}
                className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition"
              >
                Save Changes
              </button>
            </div>
          )}
        </div>

        {/* Account Settings */}
        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
          <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2 mb-4">
            <FaLock className="text-green-500" /> Account Security
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-700">Change Password</p>
                <p className="text-sm text-gray-500">
                  Update your account password regularly to stay secure.
                </p>
              </div>
              <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition">
                Change
              </button>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-700">
                  Two-Step Verification
                </p>
                <p className="text-sm text-gray-500">
                  Add an extra layer of security to your account.
                </p>
              </div>
              <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-green-100 hover:text-green-600 transition">
                Enable
              </button>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
          <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2 mb-4">
            <FaBell className="text-green-500" /> Notification Preferences
          </h2>
          <div className="space-y-3">
            {Object.entries(notifications).map(([key, value]) => (
              <div
                key={key}
                className="flex justify-between items-center border-b pb-2 last:border-b-0"
              >
                <p className="capitalize text-gray-700">
                  {key.replace(/([A-Z])/g, " $1")}
                </p>
                <label className="inline-flex items-center cursor-pointer relative">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={() => handleToggle(key)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffSetting;
