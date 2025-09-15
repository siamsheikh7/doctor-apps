import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import doctor_img_1 from "../../assets/doctor_img_1.png";
import doctor_img_2 from "../../assets/doctor_img_2.png";
import doctor_img_3 from "../../assets/doctor_img_3.png";

const Hero = () => {
  const [experience, setExperience] = useState(0);
  const [doctors, setDoctors] = useState(0);
  const [patients, setPatients] = useState(0);

  useEffect(() => {
    const animateCount = (setter, end, speed) => {
      let count = 0;
      const interval = setInterval(() => {
        count++;
        setter(count);
        if (count === end) clearInterval(interval);
      }, speed);
    };

    animateCount(setExperience, 7, 120);
    animateCount(setDoctors, 23, 40);
    animateCount(setPatients, 50, 30);
  }, []);

  return (
    <section className="relative bg-gradient-to-br from-white to-blue-50 overflow-hidden">
      {/* Decorative Wave Background */}
      <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-blue-100 via-blue-50 to-transparent clip-path-wave opacity-50" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 px-6 py-20 relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">
            Quality Healthcare <br />
            <span className="text-blue-600">For Every Patient</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-md">
            Book trusted doctors and get professional treatment with the comfort
            of modern facilities. Your health is our priority.
          </p>

          {/* Stats */}
          <div className="flex gap-6 flex-wrap">
            {[
              { label: "Years Experience", value: experience },
              { label: "Qualified Doctors", value: doctors },
              { label: "Patients Served", value: patients },
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white shadow-md rounded-xl px-5 py-4 text-center border border-gray-200"
              >
                <h2 className="text-3xl font-bold text-blue-600">
                  {stat.value}+
                </h2>
                <p className="text-gray-700 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <button className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition">
            Book Appointment
          </button>
        </motion.div>

        {/* Right Side - Images */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="relative flex justify-center"
        >
          {/* Background Shape */}
          <div className="absolute top-10 left-5 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40 -z-10" />

          <div className="flex flex-col gap-6 items-center">
            <img
              src={doctor_img_1}
              alt="Doctor 1"
              className="w-60 rounded-2xl shadow-lg hover:scale-105 transition-transform"
            />
            <div className="flex gap-4">
              <img
                src={doctor_img_2}
                alt="Doctor 2"
                className="w-36 rounded-2xl shadow-lg hover:scale-105 transition-transform"
              />
              <img
                src={doctor_img_3}
                alt="Doctor 3"
                className="w-36 rounded-2xl shadow-lg hover:scale-105 transition-transform"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
