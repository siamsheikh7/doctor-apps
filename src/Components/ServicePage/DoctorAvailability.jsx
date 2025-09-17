import React, { useState } from "react";
import { motion } from "framer-motion";

// Sample doctor data
const doctors = [
  {
    name: "Dr. John Doe",
    specialty: "Cardiology",
    photo: "/assets/doctor1.png",
    availableDates: ["2025-09-18", "2025-09-19", "2025-09-21"],
  },
  {
    name: "Dr. Sarah Smith",
    specialty: "Pediatrics",
    photo: "/assets/doctor2.png",
    availableDates: ["2025-09-17", "2025-09-20", "2025-09-22"],
  },
  {
    name: "Dr. Alex Brown",
    specialty: "Dentistry",
    photo: "/assets/doctor3.png",
    availableDates: ["2025-09-18", "2025-09-21", "2025-09-23"],
  },
  {
    name: "Dr. Lisa Green",
    specialty: "Cardiology",
    photo: "/assets/doctor4.png",
    availableDates: ["2025-09-18", "2025-09-22"],
  },
];

// Extract unique specialties
const specialties = ["All", ...new Set(doctors.map((doc) => doc.specialty))];

const DoctorAvailability = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredDoctors =
    selectedCategory === "All"
      ? doctors
      : doctors.filter((doc) => doc.specialty === selectedCategory);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Doctor Availability
        </motion.h2>
        <motion.p
          className="text-gray-700 mb-12 text-center"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Filter doctors by specialty and check their available dates for booking.
        </motion.p>

        {/* Category Filter */}
        <motion.div
          className="flex justify-center flex-wrap gap-4 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {specialties.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full font-semibold transition ${
                selectedCategory === category
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-blue-50"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDoctors.map((doctor, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              {/* Doctor Info */}
              <div className="flex items-center mb-4">
                <img
                  src={doctor.photo}
                  alt={doctor.name}
                  className="w-16 h-16 rounded-full mr-4 object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{doctor.name}</h3>
                  <p className="text-gray-600">{doctor.specialty}</p>
                </div>
              </div>

              {/* Availability */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Available Dates:</h4>
                <div className="flex flex-wrap gap-2">
                  {doctor.availableDates.map((date, idx) => (
                    <motion.span
                      key={idx}
                      className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm hover:bg-blue-100 transition"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Book Appointment Button */}
              <motion.a
                href="#booking"
                className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book Appointment
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorAvailability;
