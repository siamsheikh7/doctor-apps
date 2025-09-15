import React from "react";
import { FaUser } from "react-icons/fa";
import logo_img from "../../assets/doctor.png";

const Navbar = () => {
  return (
    <header>
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-md z-999 px-10 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo */}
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

          {/* Nav Links */}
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

          {/* Account Icon */}
          <button
            onClick={() => console.log("Navigate to login page")}
            className="p-3 rounded-full  text-black hover:bg-blue-600 hover:text-white cursor-pointer shadow-md hover:shadow-lg transition duration-300"
          >
            <FaUser className="text-lg" />
          </button>
        </div>
      </nav>

      {/* Spacer to prevent content from hiding behind navbar */}
      <div className="h-[80px]" />
    </header>
  );
};

export default Navbar;
