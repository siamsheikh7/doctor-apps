import React from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaHospital, FaCreditCard } from "react-icons/fa";

const quickContacts = [
  {
    id: 1,
    title: "Reception",
    description: "For appointment inquiries and general support.",
    icon: <FaHospital className="w-6 h-6 text-white" />,
    contact: "+1 234 567 890",
    gradient: "from-blue-400 to-blue-600",
  },
  {
    id: 2,
    title: "Billing & Payments",
    description: "For bills, insurance, and payment assistance.",
    icon: <FaCreditCard className="w-6 h-6 text-white" />,
    contact: "+1 234 567 891",
    gradient: "from-green-400 to-green-600",
  },
  {
    id: 3,
    title: "Admissions",
    description: "Patient admission support and information.",
    icon: <FaEnvelope className="w-6 h-6 text-white" />,
    contact: "+1 234 567 892",
    gradient: "from-purple-400 to-purple-600",
  },
  {
    id: 4,
    title: "Emergency",
    description: "24/7 emergency support line.",
    icon: <FaPhoneAlt className="w-6 h-6 text-white" />,
    contact: "+1 234 567 893",
    gradient: "from-red-400 to-red-600",
  },
];

const QuickContactResponsive = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
          Quick Contact
        </h2>
        <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-sm sm:text-base">
          Reach the right department immediately. Our team is ready to help you 24/7.
        </p>
      </div>

      {/* Responsive Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {quickContacts.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all p-6 flex flex-col items-center text-center"
          >
            {/* Icon Circle */}
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br ${card.gradient} mb-4 flex-shrink-0`}
            >
              {card.icon}
            </div>

            {/* Text */}
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-1">
              {card.title}
            </h3>
            <p className="text-gray-500 mb-3 text-sm sm:text-base">
              {card.description}
            </p>

            {/* Contact */}
            <p className="text-blue-600 font-semibold text-sm sm:text-base flex items-center gap-2">
              <FaPhoneAlt /> {card.contact}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default QuickContactResponsive;
