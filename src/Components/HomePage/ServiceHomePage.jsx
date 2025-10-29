import React from "react";
import { motion } from "framer-motion";
import { FaStethoscope, FaUserMd, FaHeartbeat, FaSyringe, FaHospitalAlt, FaBriefcaseMedical } from "react-icons/fa";

const services = [
  {
    icon: <FaStethoscope className="text-4xl text-blue-600" />,
    title: "General Checkup",
    description: "Comprehensive health assessments to ensure early detection and peace of mind.",
  },
  {
    icon: <FaUserMd className="text-4xl text-blue-600" />,
    title: "Specialist Doctors",
    description: "Access to experienced specialists for focused care in various fields.",
  },
  {
    icon: <FaHeartbeat className="text-4xl text-blue-600" />,
    title: "Cardiology Care",
    description: "Advanced heart care with modern facilities for accurate diagnosis.",
  },
  {
    icon: <FaSyringe className="text-4xl text-blue-600" />,
    title: "Vaccination",
    description: "Safe and reliable immunization services for all age groups.",
  },
  {
    icon: <FaHospitalAlt className="text-4xl text-blue-600" />,
    title: "Emergency Support",
    description: "24/7 emergency response with quick access to medical attention.",
  },
  {
    icon: <FaBriefcaseMedical className="text-4xl text-blue-600" />,
    title: "Health Packages",
    description: "Affordable and customizable health plans for individuals and families.",
  },
];

const ServiceHomePage = () => {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-20 px-18">
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Header */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
        >
          Our <span className="text-blue-600">Healthcare Services</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg text-gray-600 max-w-2xl mx-auto mb-12"
        >
          Providing comprehensive medical care with trusted professionals and modern facilities.
        </motion.p>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl p-8 flex flex-col items-center text-center border border-gray-100 transition"
            >
              <div className="bg-blue-100 p-4 rounded-full mb-4 shadow-inner">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceHomePage;
