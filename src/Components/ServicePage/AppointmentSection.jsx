import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaDollarSign, FaVideo } from "react-icons/fa";
import doctor_img_1 from '../../assets/doctor-1.png';
import doctor_img_2 from '../../assets/doctor-2.png';
import doctor_img_3 from '../../assets/doctor-3.png';
import doctor_img_4 from '../../assets/doctor-6.png';



const doctors = [
  {
    id: 1,
    name: "Dr. John Doe",
    specialty: "Cardiology",
    photo: doctor_img_1,
    rating: 4.8,
    consultationType: "In-person",
    fee: 50,
    availableSlots: [
      { date: "2025-09-18", time: "10:30 AM" },
      { date: "2025-09-18", time: "2:00 PM" },
      { date: "2025-09-19", time: "11:00 AM" },
    ],
  },
  {
    id: 2,
    name: "Dr. Sarah Smith",
    specialty: "Pediatrics",
    photo: doctor_img_2,
    rating: 4.5,
    consultationType: "Online",
    fee: 40,
    availableSlots: [
      { date: "2025-09-17", time: "9:00 AM" },
      { date: "2025-09-17", time: "1:30 PM" },
      { date: "2025-09-20", time: "3:00 PM" },
    ],
  },
  {
    id: 3,
    name: "Dr. Mawa",
    specialty: "Pediatrics",
    photo: doctor_img_3,
    rating: 4.5,
    consultationType: "Online",
    fee: 40,
    availableSlots: [
      { date: "2025-09-17", time: "9:00 AM" },
      { date: "2025-09-17", time: "1:30 PM" },
      { date: "2025-09-20", time: "3:00 PM" },
    ],
  },
  {
    id: 4,
    name: "Dr. Siam Ahmed",
    specialty: "Pediatrics",
    photo: doctor_img_4,
    rating: 4.5,
    consultationType: "Online",
    fee: 40,
    availableSlots: [
      { date: "2025-09-17", time: "9:00 AM" },
      { date: "2025-09-17", time: "1:30 PM" },
      { date: "2025-09-20", time: "3:00 PM" },
    ],
  },
];
const specialties = ["All", ...new Set(doctors.map((doc) => doc.specialty))];
const AppointmentWithPopup = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const filteredDoctors =
    selectedCategory === "All"
      ? doctors
      : doctors.filter((doc) => doc.specialty === selectedCategory);

  const handleConfirm = () => {
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setSelectedDoctor(null);
    setSelectedSlot(null);
  };

  return (
    <section className="py-20 px-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-center">
          Book an Appointment
        </h2>
        <p className="text-gray-700 mb-12 text-center">
          Choose your preferred slot for any doctor.
        </p>
         {/* Specialty Filter */}
        <motion.div
          className="flex justify-center flex-wrap gap-4 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {specialties.map((cat) => (
            <button
              key={cat}
              onClick={() => { setSelectedCategory(cat); setSelectedDoctor(null); setSelectedSlot(null); }}
              className={`px-5 py-2 rounded-full cursor-pointer font-semibold transition ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-blue-900/80 to-indigo-900/70 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-blue-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>
        {/* Doctor Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredDoctors.map((doc, idx) => (
            <motion.div
              key={doc.id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              onClick={() => { setSelectedDoctor(doc); setSelectedSlot(null); }}
            >
              <div className="flex items-center mb-4">
                <img src={doc.photo} alt={doc.name} className="w-16 h-16 rounded-full mr-4 object-cover" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{doc.name}</h3>
                  <p className="text-gray-600">{doc.specialty}</p>
                </div>
              </div>

              <div className="flex justify-between mb-2">
                <span className="flex items-center gap-1 text-yellow-500"><FaStar /> {doc.rating}</span>
                <span className="flex items-center gap-1 text-gray-700"><FaDollarSign /> {doc.fee}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700 mb-2">
                <FaVideo /> {doc.consultationType}
              </div>
              <div className="text-sm text-gray-500">
                Next Available: {doc.availableSlots[0].date} at {doc.availableSlots[0].time}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Slots Selection */}
        {selectedDoctor && (
          <motion.div
            className="bg-white rounded-xl shadow-lg p-6 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-lg font-semibold mb-4">
              Available Slots for {selectedDoctor.name}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedDoctor.availableSlots.map((slot, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-4 border rounded-lg shadow font-medium transition text-left cursor-pointer ${
                    selectedSlot === slot
                      ? "bg-gradient-to-r from-blue-900/80 to-indigo-900/70 text-white border-blue-600"
                      : "bg-gray-100 border-gray-300 hover:bg-blue-50"
                  }`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <p className="font-semibold">{slot.date}</p>
                  <p className="">{slot.time}</p>
                  <p className="">{selectedDoctor.consultationType} | Fee: ${selectedDoctor.fee}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Confirm Appointment Button */}
        {selectedDoctor && selectedSlot && (
          <motion.div className="text-center">
            <motion.button
              className="bg-gradient-to-r from-blue-900/80 to-indigo-900/70 cursor-pointer text-white px-8 py-3 rounded-lg shadow-lg font-semibold hover:bg-blue-700 transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleConfirm}
            >
              Confirm Appointment
            </motion.button>
          </motion.div>
        )}

        <AnimatePresence>
          {showPopup && (
            <motion.div
              className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full text-center"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold mb-4 text-green-600">Appointment Confirmed!</h3>
                <p className="text-gray-700 mb-6">
                  You have booked an appointment with <strong>{selectedDoctor.name}</strong> on <strong>{selectedSlot.date}</strong> at <strong>{selectedSlot.time}</strong>.
                </p>
                <button
                  className="bg-gradient-to-r from-blue-900/80 to-indigo-900/70 cursor-pointer text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                  onClick={closePopup}
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default AppointmentWithPopup;
