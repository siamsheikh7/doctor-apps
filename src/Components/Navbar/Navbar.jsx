import React, { useState, useEffect } from "react";
import {
  FaUser,
  FaBars,
  FaTimes,
  FaUserCircle,
  FaSignOutAlt,
  FaCogs,
  FaCalendarCheck,
  FaFileMedical,
  FaStar,
  FaBell,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import logo_img from "../../assets/doctor.png";

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Popup states
  const [isRolePopupOpen, setIsRolePopupOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("signup"); // signup | login
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userImage, setUserImage] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isStaff, setIsStaff] = useState(false); // differentiate Patient vs Staff popup

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setIsPopupOpen(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setUserImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <header>
      {/* ================= Navbar ================= */}
      <nav
        className={`fixed top-0 left-0 px-6 w-full bg-white/90 backdrop-blur-md z-50 transition-all duration-300 ${
          isScrolled ? "shadow-md" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 md:px-10 py-3 md:py-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-1 text-xl md:text-2xl font-bold text-blue-700 tracking-wide"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            D
            <img src={logo_img} alt="logo" className="h-6 w-6 object-contain" />
            ctorCare
          </Link>

          {/* Menu */}
          <ul className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`relative font-medium transition duration-300 group ${
                    location.pathname === item.path
                      ? "text-blue-600"
                      : "text-gray-700 hover:text-blue-600"
                  }`}
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {item.name}
                  <span
                    className={`absolute left-0 bottom-[-4px] h-[2px] bg-blue-600 transition-all duration-300 ${
                      location.pathname === item.path
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Side */}
          <div className="flex items-center gap-2 sm:gap-3 relative">
            {!isLoggedIn ? (
              <button
                onClick={() => setIsRolePopupOpen(true)}
                className="p-2 sm:p-3 rounded-full text-black hover:bg-blue-600 hover:text-white shadow-md hover:shadow-lg transition"
              >
                <FaUser className="text-lg" />
              </button>
            ) : (
              <>
                {/* Patient Dropdown */}
                {!isStaff && (
                  <div
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <img
                      src={userImage || "https://via.placeholder.com/40"}
                      alt="User"
                      className="w-10 h-10 rounded-full border-2 border-blue-600 cursor-pointer"
                    />
                    {dropdownOpen && (
                      <div className="absolute right-0 mt-3 w-56 bg-white/90 backdrop-blur-md rounded-xl shadow-xl border border-gray-100 z-50">
                        <ul className="flex flex-col py-2">
                          <Link to="/profile"><li className="px-4 py-2 hover:bg-blue-50 flex items-center gap-2 cursor-pointer">
                            <FaUserCircle /> Profile
                          </li></Link>
                          <Link to="/health-records"><li className="px-4 py-2 hover:bg-blue-50 flex items-center gap-2 cursor-pointer">
                            <FaFileMedical /> Health Records
                          </li></Link>
                          <Link to="/my-appointments"><li className="px-4 py-2 hover:bg-blue-50 flex items-center gap-2 cursor-pointer">
                            <FaCalendarCheck /> My Appointments
                          </li></Link>
                          <Link to="/favorite-doctors"><li className="px-4 py-2 hover:bg-blue-50 flex items-center gap-2 cursor-pointer">
                            <FaStar /> Favorite Doctors
                          </li></Link>
                          <Link to="/notifications"><li className="px-4 py-2 hover:bg-blue-50 flex items-center gap-2 cursor-pointer">
                            <FaBell /> Notifications
                          </li></Link>
                          <li className="border-t my-2" />
                        <Link to="/settings">  <li className="px-4 py-2 hover:bg-blue-50 flex items-center gap-2 cursor-pointer">
                            <FaCogs /> Settings
                          </li></Link>
                          <li
                            className="px-4 py-2 hover:bg-red-50 flex items-center gap-2 cursor-pointer text-red-600"
                            onClick={() => setIsLoggedIn(false)}
                          >
                            <FaSignOutAlt /> Logout
                          </li>
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Staff/Doctor Dropdown */}
                {isStaff && (
                  <div
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <img
                      src={userImage || "https://via.placeholder.com/40"}
                      alt="Staff"
                      className="w-10 h-10 rounded-full border-2 border-green-600 cursor-pointer"
                    />
                    {dropdownOpen && (
                      <div className="absolute right-0 mt-3 w-60 bg-white/90 backdrop-blur-md rounded-xl shadow-xl border border-gray-100 z-50">
                        <ul className="flex flex-col py-2">
                          
                         <Link to="/staff-profile"> <li className="px-4 py-2 hover:bg-green-50 flex items-center gap-2 cursor-pointer">
                            <FaUserCircle /> Profile
                          </li></Link>
                         <Link to="/appointments"> <li className="px-4 py-2 hover:bg-green-50 flex items-center gap-2 cursor-pointer">
                            <FaCalendarCheck /> Appointments
                          </li></Link>
                         <Link to="/patient-records"> <li className="px-4 py-2 hover:bg-green-50 flex items-center gap-2 cursor-pointer">
                            <FaFileMedical /> Patient Records
                          </li></Link>
                          <Link to="/message"><li className="px-4 py-2 hover:bg-blue-50 flex items-center gap-2 cursor-pointer">
                            <FaBell /> Message
                          </li></Link>
                          <Link to="/staff-settings"><li className="px-4 py-2 hover:bg-green-50 flex items-center gap-2 cursor-pointer">
                            <FaCogs /> Settings
                          </li></Link>
                          <li className="border-t my-2" />
                          <li
                            className="px-4 py-2 hover:bg-red-50 flex items-center gap-2 cursor-pointer text-red-600"
                            onClick={() => setIsLoggedIn(false)}
                          >
                            <FaSignOutAlt /> Logout
                          </li>
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-2xl text-gray-700 hover:text-blue-600 transition"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-md border-t border-gray-200">
            <ul className="flex flex-col items-center gap-4 py-5">
              {menuItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className={`text-lg font-medium ${
                      location.pathname === item.path
                        ? "text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      <div className="h-[70px] md:h-[80px]" />

      {/* ================= Role Selection Popup ================= */}
      {isRolePopupOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl w-[90%] max-w-md shadow-2xl relative overflow-hidden p-6">
            <button
              className="absolute top-3 right-3 text-gray-600 hover:text-black"
              onClick={() => setIsRolePopupOpen(false)}
            >
              <FaTimes />
            </button>

            <div className="flex justify-center items-center mb-4">
              <img src={logo_img} alt="logo" className="h-10 w-10 mr-2" />
              <h2 className="text-2xl font-bold text-blue-700">DoctorCare</h2>
            </div>

            <p className="text-center text-gray-600 mb-6">
              Please select your role to continue
            </p>

            <div className="flex flex-col gap-4">
              <button
                onClick={() => {
                  setIsRolePopupOpen(false);
                  setIsPopupOpen(true);
                  setIsStaff(false); // patient
                  setActiveTab("login");
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 rounded-xl shadow-md hover:opacity-90 transition"
              >
                I am a Patient
              </button>
              <button
                onClick={() => {
                  setIsRolePopupOpen(false);
                  setIsPopupOpen(true);
                  setIsStaff(true); // staff
                  setActiveTab("signup");
                }}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold py-3 rounded-xl shadow-md hover:opacity-90 transition"
              >
                I am Staff
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= Auth Popup (Patient or Staff) ================= */}
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl w-[90%] max-w-md shadow-2xl relative overflow-hidden">
            <button
              className="absolute cursor-pointer top-3 right-3 text-gray-600 hover:text-black"
              onClick={() => setIsPopupOpen(false)}
            >
              <FaTimes />
            </button>

            {/* Tabs */}
            <div className="flex justify-between">
              <button
                onClick={() => setActiveTab("login")}
                className={`w-1/2 py-3 font-semibold transition cursor-pointer ${
                  activeTab === "login"
                    ? "bg-gradient-to-r from-blue-900/80 to-indigo-900/70 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setActiveTab("signup")}
                className={`w-1/2 py-3 font-semibold transition cursor-pointer ${
                  activeTab === "signup"
                    ? "bg-gradient-to-r from-blue-900/80 to-indigo-900/70 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Sign Up
              </button>
            </div>

            <div className="p-6">
              {/* ================= Patient Popup ================= */}
              {!isStaff ? (
                activeTab === "login" ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="text-xl font-bold text-center text-gray-800 mb-2">
                      Welcome Back 👋
                    </h2>
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                      required
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                      required
                    />
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-900/80 to-indigo-900/70 cursor-pointer text-white rounded-xl py-2 hover:bg-blue-700 transition"
                    >
                      Login
                    </button>
                    <p className="text-sm text-center text-gray-600">
                      Don’t have an account?{" "}
                      <span
                        className="text-blue-600/80 font-semibold hover:underline cursor-pointer"
                        onClick={() => setActiveTab("signup")}
                      >
                        Sign Up
                      </span>
                    </p>
                  </form>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="text-xl font-bold text-center text-gray-800 mb-2">
                      Create Your Account 🚀
                    </h2>
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                      required
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                      required
                    />
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Upload Profile Image
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="w-full text-sm text-gray-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-900/80 to-indigo-900/70 cursor-pointer text-white rounded-xl py-2 hover:bg-blue-700 transition"
                    >
                      Sign Up
                    </button>
                    <p className="text-sm text-center text-gray-600">
                      Already have an account?{" "}
                      <span
                        className="text-blue-600/80 font-semibold hover:underline cursor-pointer"
                        onClick={() => setActiveTab("login")}
                      >
                        Login
                      </span>
                    </p>
                  </form>
                )
              ) : (
                /* ================= Staff Popup ================= */
                activeTab === "login" ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="text-xl font-bold text-center text-gray-800 mb-2">
                      Staff Login 👋
                    </h2>
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-green-400 outline-none"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-green-400 outline-none"
                      required
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-green-400 outline-none"
                      required
                    />
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 cursor-pointer text-white rounded-xl py-2 hover:opacity-90 transition"
                    >
                      Login
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="text-xl font-bold text-center text-gray-800 mb-2">
                      Staff Sign Up 🚀
                    </h2>
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-green-400 outline-none"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-green-400 outline-none"
                      required
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-green-400 outline-none"
                      required
                    />
                    <input
                      type="password"
                      placeholder="Confirm Password"
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-green-400 outline-none"
                      required
                    />
                    <select className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-green-400 outline-none" required>
                      <option value="">Select Role</option>
                      <option value="Doctor">Doctor</option>
                      <option value="Nurse">Nurse</option>
                      <option value="Office Staff">Office Staff</option>
                    </select>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Upload Profile Image
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="w-full text-sm text-gray-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 cursor-pointer text-white rounded-xl py-2 hover:opacity-90 transition"
                    >
                      Sign Up
                    </button>
                  </form>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
