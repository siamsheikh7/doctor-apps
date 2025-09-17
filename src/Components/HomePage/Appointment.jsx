import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCalendarCheck, FaTimesCircle } from "react-icons/fa";

const AppointmentBooking = () => {
  const [formData, setFormData] = useState({
    name: "",
    sername: "",
    phone: "",
    doctor: "",
    date: "",
    time: "",
  });
  const [errors, setErrors] = useState({});
  const [showPopup, setShowPopup] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // Validate form
  const validateForm = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "First name is required";
    if (!formData.sername.trim()) newErrors.sername = "Second name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.doctor.trim()) newErrors.doctor = "Please select a doctor";
    if (!formData.date.trim()) newErrors.date = "Select a date";
    if (!formData.time.trim()) newErrors.time = "Select a time";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    console.log("Appointment Data:", formData);
    setShowPopup(true);

    setFormData({
      name: "",
      sername: "",
      phone: "",
      doctor: "",
      date: "",
      time: "",
    });
  };

  return (
    <section
      className="relative py-28 px-6 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1588776814546-ec74e2ec5a50?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-indigo-900/80 backdrop-blur-sm"></div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative max-w-4xl mx-auto bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl p-10 md:p-14"
      >
        <motion.h2
          initial={{ scale: 0.9 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-extrabold text-white text-center mb-6"
        >
          <FaCalendarCheck className="inline-block mr-3 text-yellow-300" />
          Book Your Appointment
        </motion.h2>

        <p className="text-center text-white/80 max-w-xl mx-auto mb-10">
          Select your doctor, pick a time, and get confirmed instantly.
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* First Name */}
          <div>
            <motion.input
              whileFocus={{ scale: 1.02 }}
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="First Name"
              className={`px-5 py-4 rounded-xl w-full bg-white/80 backdrop-blur-md text-gray-800 shadow-lg focus:outline-none focus:ring-2 transition-all ${
                errors.name ? "ring-2 ring-red-400" : "focus:ring-yellow-300"
              }`}
            />
            {errors.name && <p className="text-red-300 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Second Name */}
          <div>
            <motion.input
              whileFocus={{ scale: 1.02 }}
              name="sername"
              value={formData.sername}
              onChange={handleChange}
              placeholder="Second Name"
              className={`px-5 py-4 rounded-xl w-full bg-white/80 backdrop-blur-md text-gray-800 shadow-lg focus:outline-none focus:ring-2 transition-all ${
                errors.sername ? "ring-2 ring-red-400" : "focus:ring-yellow-300"
              }`}
            />
            {errors.sername && <p className="text-red-300 text-sm mt-1">{errors.sername}</p>}
          </div>

          {/* Phone */}
          <div>
            <motion.input
              whileFocus={{ scale: 1.02 }}
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className={`px-5 py-4 rounded-xl w-full bg-white/80 backdrop-blur-md text-gray-800 shadow-lg focus:outline-none focus:ring-2 transition-all ${
                errors.phone ? "ring-2 ring-red-400" : "focus:ring-yellow-300"
              }`}
            />
            {errors.phone && <p className="text-red-300 text-sm mt-1">{errors.phone}</p>}
          </div>

          {/* Doctor Select */}
          <div>
            <motion.select
              whileFocus={{ scale: 1.02 }}
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              className={`px-5 py-4 rounded-xl w-full bg-white/80 backdrop-blur-md text-gray-800 shadow-lg focus:outline-none focus:ring-2 transition-all ${
                errors.doctor ? "ring-2 ring-red-400" : "focus:ring-yellow-300"
              }`}
            >
              <option value="">Select Doctor</option>
              <option value="smith">Dr. Smith – Cardiologist</option>
              <option value="emma">Dr. Emma – Dentist</option>
              <option value="john">Dr. John – Pediatrician</option>
            </motion.select>
            {errors.doctor && <p className="text-red-300 text-sm mt-1">{errors.doctor}</p>}
          </div>

          {/* Date + Time */}
          <div>
            <motion.input
              whileFocus={{ scale: 1.02 }}
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              className={`px-5 py-4 rounded-xl w-full bg-white/80 backdrop-blur-md text-gray-800 shadow-lg focus:outline-none focus:ring-2 transition-all ${
                errors.date ? "ring-2 ring-red-400" : "focus:ring-yellow-300"
              }`}
            />
            {errors.date && <p className="text-red-300 text-sm mt-1">{errors.date}</p>}
          </div>

          <div>
            <motion.input
              whileFocus={{ scale: 1.02 }}
              name="time"
              type="time"
              value={formData.time}
              onChange={handleChange}
              className={`px-5 py-4 rounded-xl w-full bg-white/80 backdrop-blur-md text-gray-800 shadow-lg focus:outline-none focus:ring-2 transition-all ${
                errors.time ? "ring-2 ring-red-400" : "focus:ring-yellow-300"
              }`}
            />
            {errors.time && <p className="text-red-300 text-sm mt-1">{errors.time}</p>}
          </div>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#facc15" }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="col-span-1 cursor-pointer md:col-span-2 py-4 bg-yellow-400 text-gray-900 font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all"
          >
            Confirm Appointment
          </motion.button>
        </form>
      </motion.div>

      {/* POPUP MODAL */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="bg-white rounded-3xl shadow-2xl p-8 max-w-md text-center"
            >
              <FaCalendarCheck className="text-green-500 text-5xl mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Appointment Confirmed!
              </h3>
              <p className="text-gray-600 mb-6">
                We have received your booking. Our team will contact you soon.
              </p>
              <button
                onClick={() => setShowPopup(false)}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl transition"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AppointmentBooking;
