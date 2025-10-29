import React from "react";
import { motion } from "framer-motion";
import { FaCalendarCheck, FaUserMd, FaSmileBeam } from "react-icons/fa";

const AboutHero = () => {
  return (
    <section className="relative bg-gradient-to-r from-blue-50 to-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 relative z-10"
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-snug">
            About <span className="text-blue-600">MediConnect</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl">
            We are committed to making healthcare simple, accessible, and
            reliable. Our platform helps you connect with trusted doctors, book
            appointments, and take control of your health — anytime, anywhere.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-900/80 to-indigo-900/70 cursor-pointer hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-full shadow-lg transition"
            >
              <FaCalendarCheck /> Book an Appointment
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-blue-600 text-blue-600 cursor-pointer hover:bg-blue-50 font-medium px-6 py-3 rounded-full transition"
            >
              Learn More
            </motion.button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="absolute inset-0 flex items-center justify-center -z-10">
            <div className="w-[350px] h-[350px] bg-gradient-to-tr from-blue-100 to-blue-300 rounded-full blur-3xl opacity-50"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-6 left-6 bg-white shadow-xl rounded-2xl px-5 py-3 flex flex-col items-start border border-gray-100"
          >
            <FaCalendarCheck className="text-blue-600 text-lg" />
            <span className="text-2xl font-bold text-blue-600">10k+</span>
            <span className="text-gray-600 text-sm">Appointments Booked</span>
          </motion.div>


          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute top-8 left-60 bg-white shadow-xl rounded-2xl px-5 py-3 flex flex-col items-start border border-gray-100"
          >
            <FaUserMd className="text-green-600 text-lg" />
            <span className="text-2xl font-bold text-green-600">50+</span>
            <span className="text-gray-600 text-sm">Expert Doctors</span>
          </motion.div>


          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="absolute bottom-6 right-6 bg-white shadow-xl rounded-2xl px-5 py-3 flex flex-col items-start border border-gray-100"
          >
            <FaSmileBeam className="text-orange-500 text-lg" />
            <span className="text-2xl font-bold text-orange-500">4.8★</span>
            <span className="text-gray-600 text-sm">Patient Rating</span>
          </motion.div>

          <div className="absolute -top-8 -right-10 w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 opacity-20 rotate-45 rounded-3xl blur-xl"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;
