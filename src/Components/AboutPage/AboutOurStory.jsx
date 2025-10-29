import React from "react";
import { motion } from "framer-motion";
import { FaUsers, FaHeartbeat, FaAward } from "react-icons/fa";
import storyImg from "../../assets/team-2.jpg"; 

const OurStory = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 py-24 overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative border-l-4 border-blue-200 pl-8 space-y-10"
        >
          <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">
            Our <span className="text-blue-600">Journey</span>
          </h2>
          <p className=" text-gray-600 max-w-lg">
            From a small startup to a trusted healthcare platform — our story is about making quality healthcare accessible to everyone, everywhere.
          </p>

          {[
            {
              year: "2015",
              icon: <FaUsers />,
              title: "Founded with Vision",
              text: "Started with a mission to connect patients with reliable doctors easily."
            },
            {
              year: "2018",
              icon: <FaHeartbeat />,
              title: "Telemedicine Introduced",
              text: "Expanded services to include online consultations and 24/7 support."
            },
            {
              year: "2023",
              icon: <FaAward />,
              title: "Trusted by Thousands",
              text: "Now serving 10k+ patients monthly with a 4.8★ rating."
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.3 }}
              className="relative pl-8"
            >
         
              <div className="absolute left-[-35px] top-3 w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow-lg flex items-center justify-center text-white text-xs font-bold">
                {item.year.slice(-2)}
              </div>

              <h4 className="text-lg font-bold flex items-center gap-2">
                <span className="text-blue-600 text-lg">{item.icon}</span> {item.title}
              </h4>
              <p className="text-gray-600">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative flex justify-center"
        >
          <img
            src={storyImg}
            alt="Our Story"
            className="rounded-3xl shadow-xl w-[50%] object-cover hover:scale-105 transition-transform duration-500"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute -bottom-6 left-6 bg-white shadow-xl rounded-2xl px-6 py-4 border border-gray-100"
          >
            <span className="text-3xl font-bold text-blue-600">10+</span>
            <p className="text-gray-600 text-sm">Years Experience</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute top-6 right-6 bg-white shadow-xl rounded-2xl px-6 py-4 border border-gray-100"
          >
            <span className="text-3xl font-bold text-green-600">50+</span>
            <p className="text-gray-600 text-sm">Expert Doctors</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurStory;
