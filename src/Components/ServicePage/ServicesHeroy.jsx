import React from "react";
import { motion } from "framer-motion";


const Hero = () => {
  return (
    <section className="relative px-10 bg-gradient-to-r from-blue-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:flex lg:items-center lg:justify-between py-20">
        {/* Text Content */}
        <motion.div
          className="lg:w-1/2"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl/15 font-bold text-gray-900 mb-4">
            Expert Healthcare, <span className="text-blue-600">At Your Fingertips</span>
          </h1>
          <p className="text-gray-700 text-lg sm:text-xl mb-6">
            Book appointments with top specialists easily and get the care you deserve.
          </p>

          {/* CTA Buttons */}
          <motion.div
            className="flex gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <a
              href="#booking"
              className="bg-gradient-to-r from-blue-900/80 to-indigo-900/70 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
            >
              Book Appointment
            </a>
            <a
              href="#services"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
            >
              View Services
            </a>
          </motion.div>
        </motion.div>

        {/* Image / Illustration */}
        <motion.div
          className="mt-10 lg:mt-0 lg:w-1/2 flex justify-center lg:justify-end"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >        
        </motion.div>
      </div>

      {/* Floating Elements / Motion Icons */}
      <motion.div
        className="absolute top-10 left-10 w-16 h-16 bg-blue-100 rounded-full opacity-50"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-40 left-70 w-16 h-16 bg-blue-100 rounded-full opacity-50"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-50 right-40 w-16 h-16 bg-blue-200 rounded-full opacity-40"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-50 right-120 w-34 h-34 bg-blue-200 rounded-full opacity-40"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-80 w-24 h-24 bg-blue-200 rounded-full opacity-40"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-24 h-24 bg-blue-200 rounded-full opacity-40"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

    </section>
  );
};

export default Hero;
