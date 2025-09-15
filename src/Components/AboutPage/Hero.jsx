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
    <section className="relative overflow-hidden bg-gradient-to-br from-white to-blue-50 px-10">
      <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-gradient-to-tr from-blue-300 via-purple-300 to-pink-300 rounded-[50%_50%_50%_50%] opacity-30 blur-[180px] animate-blob"></div>
      <div className="absolute top-20 -right-28 w-[500px] h-[500px] bg-gradient-to-r from-green-300 via-teal-200 to-blue-200 rounded-[40%_60%_60%_40%] opacity-30 blur-[150px] animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 left-10 w-[450px] h-[450px] bg-gradient-to-l from-pink-200 via-red-200 to-yellow-200 rounded-[60%_40%_40%_60%] opacity-25 blur-[120px] animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 px-6 py-20 relative z-10">
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Quality Healthcare <br />
            <span className="text-blue-600">For Every Patient</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-md">
            Book trusted doctors and get professional treatment with modern facilities. Your health is our priority.
          </p>

          {/* Stats */}
          <div className="flex gap-6 flex-wrap">
            {[{ label: "Years Experience", value: experience },
              { label: "Qualified Doctors", value: doctors },
              { label: "Patients Served", value: patients }].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl px-6 py-5 text-center border border-gray-100"
              >
                <h2 className="text-3xl font-bold text-blue-600">{stat.value}+</h2>
                <p className="text-gray-700 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <button className="mt-4 bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition duration-300">
            Book Appointment
          </button>
        </motion.div>

        {/* Right Side - Rotating Images */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center items-center gap-6"
        >
          {/* Background Shapes behind doctors */}
          <div className="absolute -top-16 -left-8 w-64 h-64 bg-gradient-to-tr from-purple-400 via-pink-300 to-yellow-300 rounded-[30%_70%_50%_50%] shadow-xl opacity-40 animate-pulse-slow -z-10"></div>
          <div className="absolute top-12 left-28 w-56 h-56 bg-gradient-to-br from-green-300 via-blue-300 to-teal-200 rounded-[50%_30%_60%_40%] shadow-lg opacity-35 animate-pulse-slow animation-delay-2000 -z-10"></div>
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-gradient-to-l from-pink-200 via-red-300 to-purple-200 rounded-[60%_40%_40%_60%] shadow-xl opacity-30 animate-pulse-slow animation-delay-4000 -z-10"></div>

          {/* Doctors Images with rotation */}
          <div className="flex flex-col items-center gap-6 z-10">
            <motion.img
              src={doctor_img_1}
              alt="Doctor 1"
              className="w-64 rounded-3xl shadow-2xl"
              whileHover={{ rotate: 5, scale: 1.05 }}
              animate={{ rotate: [0, 6, -6, 0] }}
              transition={{ repeat: Infinity, duration: 8 }}
            />
            <div className="flex gap-6">
              <motion.img
                src={doctor_img_2}
                alt="Doctor 2"
                className="w-40 rounded-2xl shadow-xl"
                whileHover={{ rotate: 5, scale: 1.05 }}
                animate={{ rotate: [0, -4, 4, 0] }}
                transition={{ repeat: Infinity, duration: 10 }}
              />
              <motion.img
                src={doctor_img_3}
                alt="Doctor 3"
                className="w-40 rounded-2xl shadow-xl"
                whileHover={{ rotate: -5, scale: 1.05 }}
                animate={{ rotate: [0, 4, -4, 0] }}
                transition={{ repeat: Infinity, duration: 12 }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
