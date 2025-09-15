import React from "react";
import { FaArrowRight } from "react-icons/fa";
import logo_img from "../../assets/doctor.png";

const Navbar = () => {
  return (
    <section>
      <nav className="bg-white shadow-md sticky top-0 z-50 px-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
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

         
          <ul className="hidden md:flex space-x-8">
            {["Home", "Services", "About", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="relative font-medium text-gray-700 hover:text-blue-600 transition duration-300"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {item}
                  <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-blue-600 transition-all duration-300 hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>

      
          <button
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 cursor-pointer rounded-2xl hover:bg-blue-700 transition duration-300"
            style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
          >
            Book Appointment
            <FaArrowRight />
          </button>
        </div>
      </nav>
    </section>
  );
};

export default Navbar;
