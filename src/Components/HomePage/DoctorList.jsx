import React from "react";
import { doctorsData } from "../../assets/doctors";
import { useNavigate } from "react-router-dom";
import { FaCalendarAlt } from "react-icons/fa";

const Doctors = () => {
  const navigate = useNavigate();

  // Show only first 8 doctors
  const displayedDoctors = doctorsData.slice(0, 8);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      {/* Section Title */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Our <span className="text-blue-600">Experienced</span> Doctors
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Meet our top medical specialists who are dedicated to providing 
          exceptional healthcare services for you and your family.
        </p>
      </div>

      {/* Doctors Grid */}
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {displayedDoctors.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1"
          >
            {/* Doctor Image */}
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-full h-60 object-cover rounded-t-2xl"
            />

            {/* Info Section */}
            <div className="p-5 text-center">
              <h3 className="text-lg font-semibold text-gray-800">{doctor.name}</h3>
              <p className="text-sm text-gray-500">{doctor.specialty}</p>
              <button
                onClick={() => console.log(`Booking appointment with ${doctor.name}`)}
                className="mt-4 w-full bg-blue-600 text-white rounded-xl py-2 flex items-center justify-center gap-2 hover:bg-blue-700 transition"
              >
                <FaCalendarAlt className="text-sm" /> Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* See All Doctors Button */}
      <div className="text-center mt-10">
        <button
          onClick={() => navigate("/services")} // or navigate("/doctors") if you have a doctors page
          className="px-6 py-3 bg-gray-800 text-white rounded-xl shadow-md hover:bg-gray-900 transition text-lg font-medium"
        >
          See All Doctors
        </button>
      </div>
    </section>
  );
};

export default Doctors;
