import React from "react";
import { doctorsData } from "../../assets/doctors";
import { useNavigate } from "react-router-dom";
import { FaCalendarAlt } from "react-icons/fa";

const Doctors = () => {
  const navigate = useNavigate();

  const displayedDoctors = doctorsData.slice(0, 8);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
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
                onClick={() => navigate(`/doctor-appointment/${doctor.id}`)}
                className="mt-4 w-full cursor-pointer bg-blue-600 text-white rounded-xl py-2 flex items-center justify-center gap-2 hover:bg-blue-700 transition"
              >
                <FaCalendarAlt className="text-sm" /> Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>
      <div>
        <div className="mt-10 text-center justify-center items-center ">
          <button className="p-2 bg-blue-500 border-2xl text-white cursor-pointer">More Doctor's </button>
        </div>
      </div>
    </section>
  );
};

export default Doctors;
