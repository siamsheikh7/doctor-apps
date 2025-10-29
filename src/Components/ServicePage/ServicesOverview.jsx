import React from "react";
import { motion } from "framer-motion";
import { FaHeartbeat, FaTooth, FaBrain, FaChild, FaStethoscope, FaSyringe } from "react-icons/fa";

const servicesData = [
  { icon: <FaHeartbeat size={30} />, title: "Cardiology", desc: "Heart checkups, ECG, and stress tests." },
  { icon: <FaBrain size={30} />, title: "Neurology", desc: "Brain and nervous system consultations." },
  { icon: <FaChild size={30} />, title: "Pediatrics", desc: "Comprehensive child care services." },
  { icon: <FaTooth size={30} />, title: "Dentistry", desc: "Dental exams, cleaning, and treatments." },
  { icon: <FaStethoscope size={30} />, title: "General Medicine", desc: "Routine health checkups and care." },
  { icon: <FaSyringe size={30} />, title: "Vaccination", desc: "All essential vaccinations available." },
];

const ServicesOverview = () => {
  return (
    <section className="py-20 px-10 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Our Medical Specialties
        </motion.h2>
        <motion.p
          className="text-gray-700 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Explore our expert services and specialized care to keep you and your family healthy.
        </motion.p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              className="bg-blue-50 rounded-xl p-6 shadow-lg hover:shadow-xl cursor-pointer transition"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <div className="text-blue-600 mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-700 mb-4">{service.desc}</p>
              <a
                href="#booking"
                className="text-blue-600 font-semibold hover:underline"
              >
                Book Appointment
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
