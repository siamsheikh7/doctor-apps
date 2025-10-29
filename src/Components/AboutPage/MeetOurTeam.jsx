import React from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import doctor_img_1 from "../../assets/doctor-4.PNG";
import doctor_img_2 from "../../assets/doctor-12.png";
import doctor_img_3 from "../../assets/doctor-2.png";
import doctor_img_4 from "../../assets/doctor-20.png";

const staffMembers = [
  {
    id: 1,
    name: "Emily Watson",
    role: "Front Desk Receptionist",
    phone: "+1 234 567 890",
    email: "emily@hospital.com",
    image: doctor_img_1,
  },
  {
    id: 2,
    name: "John Carter",
    role: "Billing & Payment Officer",
    phone: "+1 234 567 891",
    email: "john@hospital.com",
    image: doctor_img_2,
  },
  {
    id: 3,
    name: "Sophia Lee",
    role: "Patient Admission Manager",
    phone: "+1 234 567 892",
    email: "sophia@hospital.com",
    image: doctor_img_3,
  },
  {
    id: 4,
    name: "David Miller",
    role: "Insurance & Claims Officer",
    phone: "+1 234 567 893",
    email: "david@hospital.com",
    image: doctor_img_4,
  },
];

const ContactAuthorities = () => {
  return (
    <section className="relative max-w-7xl mx-auto px-6 py-20">
      {/* Decorative Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-blue-50 via-white to-blue-50" />

      {/* Heading */}
      <div className="text-center mb-16">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-gray-800"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Contact Our Hospital Staff
        </motion.h2>
        <motion.p
          className="text-gray-600 mt-3 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          Get in touch with the right person for appointments, billing,
          admissions, or insurance support. Our team is ready to help you 24/7.
        </motion.p>
      </div>

      {/* Staff Cards */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {staffMembers.map((staff, index) => (
          <motion.div
            key={staff.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all border border-gray-100"
          >
            {/* Perfect Image Container */}
            <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
              <img
                src={staff.image}
                alt={staff.name}
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>

            {/* Info Section */}
            <div className="p-6 text-center">
              <h3 className="text-xl font-bold text-gray-800">{staff.name}</h3>
              <p className="text-blue-600 font-medium mt-1">{staff.role}</p>

              <div className="mt-4 space-y-2">
                <p className="flex items-center justify-center gap-2 text-gray-600">
                  <FaPhoneAlt className="text-blue-500" /> {staff.phone}
                </p>
                <p className="flex items-center justify-center gap-2 text-gray-600">
                  <FaEnvelope className="text-blue-500" /> {staff.email}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Contact Section */}
      <motion.div
        className="mt-20 text-center bg-gradient-to-r from-blue-900/80 to-indigo-900/70 text-white rounded-3xl shadow-lg p-8 max-w-3xl mx-auto"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <h3 className="text-2xl font-bold mb-3">Main Hospital Contact</h3>
        <p className="mb-2">📞 +1 800 123 456</p>
        <p className="mb-2">📧 info@hospital.com</p>
        <p>📍 123 Main Street, City, Country</p>
      </motion.div>
    </section>
  );
};

export default ContactAuthorities;
