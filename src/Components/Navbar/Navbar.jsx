import React from "react";
import { FaArrowRight } from "react-icons/fa";
import logo_img from "../../assets/doctor.png";

const Navbar = () => {
  return (
    <header>
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-md z-50 px-10 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo Section */}
          <div className="flex items-center cursor-pointer">
            <span
              className="flex items-center gap-1 text-2xl font-bold text-blue-700 tracking-wide"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              D
              <img
                src={logo_img}
                alt="logo"
                className="h-5 w-5 object-contain"
              />
              ctorCare
            </span>
          </div>

          {/* Menu Links */}
          <ul className="hidden md:flex space-x-8">
            {["Home", "Services", "About", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="relative font-medium text-gray-700 hover:text-blue-600 transition duration-300 group"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {item}
                  <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>

          {/* Button */}
          <button
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition duration-300 shadow-md hover:shadow-lg"
            style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
          >
            Book Appointment
            <FaArrowRight />
          </button>
        </div>
      </nav>

      {/* Spacer div so content is not hidden behind fixed navbar */}
      <div className="h-[80px]" />
    </header>
  );
};

export default Navbar;
