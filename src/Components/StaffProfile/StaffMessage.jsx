import React, { useState } from "react";
import {
  FaChartBar,
  FaUserFriends,
  FaCalendarAlt,
  FaEnvelope,
  FaCog,
  FaSignOutAlt,
  FaPaperPlane,
  FaSmile,
  FaPaperclip,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import doctor_img from "../../assets/doctor.png";

const MessagesPage = () => {
  const [selectedChat, setSelectedChat] = useState("John Doe");
  const [message, setMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const conversations = [
    { id: 1, name: "John Doe", lastMsg: "See you tomorrow!", time: "2m ago" },
    { id: 2, name: "Sarah Smith", lastMsg: "Thanks, doctor!", time: "10m ago" },
    { id: 3, name: "Michael Lee", lastMsg: "Can we reschedule?", time: "1h ago" },
    { id: 4, name: "Emma Watson", lastMsg: "Okay, noted.", time: "3h ago" },
  ];

  const chatHistory = [
    { sender: "John Doe", text: "Hello Doctor!", time: "10:30 AM" },
    { sender: "Me", text: "Hi John, how are you?", time: "10:32 AM" },
    { sender: "John Doe", text: "I’m feeling much better today.", time: "10:34 AM" },
    { sender: "Me", text: "Great to hear! Keep taking your medicine.", time: "10:35 AM" },
  ];

  const menuItems = [
    { label: "Dashboard", icon: <FaChartBar />, path: "/staff-profile" },
    { label: "Patients", icon: <FaUserFriends />, path: "/patient-records" },
    { label: "Appointments", icon: <FaCalendarAlt />, path: "/appointments" },
    { label: "Messages", icon: <FaEnvelope />, path: "/message" },
    { label: "Settings", icon: <FaCog />, path: "/staff-settings" },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Top Bar (Mobile) */}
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

        {/* Navigation */}
        <nav className="space-y-2 mt-4">
          {menuItems.map((item, i) => (
            <Link
              key={i}
              to={item.path}
              onClick={() => setMenuOpen(false)}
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

        <button className="flex items-center gap-3 text-red-500 hover:text-red-700 transition mt-4">
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* Main Chat Section */}
      <div className="flex-1 flex flex-col md:flex-row mt-0 md:mt-0">
        {/* Chat List */}
        <div className="w-full md:w-1/3 bg-white shadow-md border-r flex flex-col rounded-tr-2xl">
          <div className="p-4 border-b bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-tl-2xl">
            <h2 className="text-lg font-semibold text-center md:text-left">Conversations</h2>
          </div>

          <ul className="flex-1 overflow-y-auto divide-y">
            {conversations.map((chat) => (
              <li
                key={chat.id}
                onClick={() => setSelectedChat(chat.name)}
                className={`p-4 cursor-pointer transition-all duration-200 ${
                  selectedChat === chat.name
                    ? "bg-green-50 border-l-4 border-green-500"
                    : "hover:bg-gray-50"
                }`}
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-gray-700">{chat.name}</h3>
                  <span className="text-xs text-gray-400">{chat.time}</span>
                </div>
                <p className="text-sm text-gray-500 truncate">{chat.lastMsg}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col bg-gray-50">
          {/* Header */}
          <div className="p-4 bg-white border-b shadow-sm flex items-center justify-between rounded-tr-2xl">
            <div>
              <h2 className="text-lg font-semibold text-gray-700">
                {selectedChat}
              </h2>
              <p className="text-sm text-green-500">● Online</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 sm:p-6 space-y-4 overflow-y-auto">
            {chatHistory.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.sender === "Me" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-4 py-2 rounded-2xl shadow max-w-[80%] sm:max-w-[60%] ${
                    msg.sender === "Me"
                      ? "bg-green-500 text-white rounded-br-none"
                      : "bg-white text-gray-800 rounded-bl-none"
                  }`}
                >
                  <p className="break-words">{msg.text}</p>
                  <span className="block text-xs mt-1 opacity-70">
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-3 sm:p-4 bg-white border-t flex items-center gap-2 sm:gap-3 rounded-b-2xl">
            <button className="text-gray-500 hover:text-gray-700">
              <FaSmile />
            </button>
            <button className="text-gray-500 hover:text-gray-700">
              <FaPaperclip />
            </button>
            <input
              type="text"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 px-3 sm:px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <button className="bg-green-500 text-white p-3 rounded-full hover:bg-green-600 transition">
              <FaPaperPlane />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
