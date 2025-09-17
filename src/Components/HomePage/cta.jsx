import React from "react";
import { motion } from "framer-motion";
import { FaCalendarCheck } from "react-icons/fa";

const CallToAction = () => {
  return (
    <section className="relative py-16 px-6 md:px-10 bg-gradient-to-r from-blue-900/80 to-indigo-900/70 overflow-hidden">
      {/* Floating background shapes */}
      <div className="absolute -top-16 -left-16 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-30 -z-10 animate-pulse-slow"></div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-indigo-400 rounded-full blur-3xl opacity-20 -z-10 animate-spin-slow"></div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-extrabold text-white mb-6"
        >
          Ready to Take Care of Your Health?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/80 text-lg mb-12"
        >
          Book your appointment today and experience professional care with our trusted doctors. 
          Quick, simple, and seamless.
        </motion.p>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="/appointment"
          className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md text-white font-bold px-8 py-4 rounded-3xl shadow-lg hover:bg-white/30 transition-all"
        >
          <FaCalendarCheck className="text-yellow-300 text-xl" />
          Book Appointment
        </motion.a>
      </div>
    </section>
  );
};

export default CallToAction;
