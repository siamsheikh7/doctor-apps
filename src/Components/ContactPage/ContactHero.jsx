import React from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";


const ContactHeroModern = () => {
  return (
    <section className="relative bg-blue-50 overflow-hidden">
      {/* Decorative Background Shapes */}
      <div className="absolute -top-20 -left-40 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl -z-10" />
      <div className="absolute -bottom-20 -right-40 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 py-24 lg:flex lg:items-center lg:justify-between gap-12">
        {/* Left Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:w-1/2"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Need Help? <span className="text-blue-600">Contact Us</span>
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            Our dedicated hospital staff is ready to assist you with appointments, billing, admissions, and more. Reach out anytime — we are here for you.
          </p>

          {/* Floating Info Cards */}
          <div className="mt-8 flex flex-wrap gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white shadow-lg rounded-2xl p-5 flex items-center gap-3 hover:shadow-2xl transition-shadow"
            >
              <FaPhoneAlt className="text-blue-600 w-6 h-6" />
              <div>
                <p className="text-gray-500 text-sm">Call Us</p>
                <p className="font-semibold text-gray-800">+1 800 123 456</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white shadow-lg rounded-2xl p-5 flex items-center gap-3 hover:shadow-2xl transition-shadow"
            >
              <FaEnvelope className="text-blue-600 w-6 h-6" />
              <div>
                <p className="text-gray-500 text-sm">Email Us</p>
                <p className="font-semibold text-gray-800">info@hospital.com</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

       
      </div>
    </section>
  );
};

export default ContactHeroModern;
