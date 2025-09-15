import React from "react";
import { motion } from "framer-motion";
import { FaUserMd, FaClock, FaHeartbeat, FaSmile } from "react-icons/fa";
import about_img from "../../assets/team.jpg";
import about_img_1 from "../../assets/team-1.jpg";
import about_img_2 from "../../assets/team-2.jpg";
import about_img_3 from "../../assets/team-3.jpg";
import logo_img from "../../assets/doctor.png";

const AboutHomePage = () => {
  const keyPoints = [
    {
      icon: <FaUserMd className="text-3xl text-blue-600" />,
      title: "Qualified Doctors",
      text: "Experienced and trusted professionals available for every need.",
    },
    {
      icon: <FaClock className="text-3xl text-blue-600" />,
      title: "24/7 Availability",
      text: "Round-the-clock support for emergency and scheduled consultations.",
    },
    {
      icon: <FaHeartbeat className="text-3xl text-blue-600" />,
      title: "Personalized Care",
      text: "Tailored treatment plans focused on your long-term health.",
    },
    {
      icon: <FaSmile className="text-3xl text-blue-600" />,
      title: "Patient Satisfaction",
      text: "Trusted by thousands of patients with a 98% satisfaction rate.",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-white to-blue-50 py-20 px-15">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side - Creative Image Grid */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative grid grid-cols-2 gap-4"
        >
          {/* Background Shape */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="absolute -top-10 -left-10 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10"
          />

          {/* Image 1 */}
          <motion.img
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 200 }}
            src={about_img}
            alt="Team 1"
            className="rounded-2xl shadow-lg w-full h-56 object-cover row-span-2"
          />

          {/* Image 2 */}
          <motion.img
            whileHover={{ scale: 1.05, rotate: -2 }}
            transition={{ type: "spring", stiffness: 200 }}
            src={about_img_1}
            alt="Team 2"
            className="rounded-2xl shadow-lg w-full h-40 object-cover"
          />

          {/* Image 3 */}
          <motion.img
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 200 }}
            src={about_img_2}
            alt="Team 3"
            className="rounded-2xl shadow-lg w-full h-40 object-cover"
          />

          {/* Image 4 - Positioned Overlapping */}
          <motion.img
            whileHover={{ scale: 1.08 }}
            transition={{ type: "spring", stiffness: 200 }}
            src={about_img_3}
            alt="Team 4"
            className="absolute bottom-[-20px] right-[-20px] w-32 h-32 rounded-2xl shadow-2xl border-4 border-white object-cover"
          />
        </motion.div>

        {/* Right Side - Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
          >
            <div className="flex gap-5">
            About <span
                          className="flex items-center gap-1 text-5xl font-bold text-blue-700 tracking-wide"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          D
                          <img
                            src={logo_img}
                            alt="logo"
                            className="h-5 w-5 object-contain"
                          />
                          ctorCare
                        </span>
                 </div>       
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-600 text-lg leading-relaxed"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            We are dedicated to transforming healthcare by connecting patients
            with qualified doctors through an easy-to-use digital platform. Our
            mission is to make quality healthcare accessible, affordable, and
            reliable for everyone.
          </motion.p>

          {/* Key Points */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
            {keyPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="flex items-start gap-4 bg-white p-4 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition"
              >
                <div className="p-3 bg-blue-100 rounded-full">{point.icon}</div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">
                    {point.title}
                  </h4>
                  <p className="text-gray-600 text-sm">{point.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

         
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHomePage;
