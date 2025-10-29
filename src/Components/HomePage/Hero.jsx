import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import doctor_img_1 from "../../assets/doctor_img_1.png";
import doctor_img_2 from "../../assets/doctor_img_2.png";
import doctor_img_3 from "../../assets/doctor_img_3.PNG";

const doctorsData = [
  { id: 1, name: "Dr. John Doe", category: "Cardiologist", img: doctor_img_1 },
  { id: 2, name: "Dr. Jane Smith", category: "Dermatologist", img: doctor_img_2 },
  { id: 3, name: "Dr. Sam Wilson", category: "Neurologist", img: doctor_img_3 },
];

const categories = ["Cardiologist", "Dermatologist", "Neurologist"];

const Hero = () => {
  const [experience, setExperience] = useState(0);
  const [doctorsCount, setDoctorsCount] = useState(0);
  const [patients, setPatients] = useState(0);

  const [popupOpen, setPopupOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", date: "" });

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
    animateCount(setDoctorsCount, 120, 40);
    animateCount(setPatients, 350, 20);
  }, []);

  const filteredDoctors = doctorsData.filter(
    (doc) => doc.category === selectedCategory
  );

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setStep(4);
  };

  const resetPopup = () => {
    setStep(1);
    setSelectedCategory(null);
    setSelectedDoctor(null);
    setFormData({ name: "", email: "", date: "" });
    setPopupOpen(false);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white to-blue-50 px-10">
      {/* Floating Background Blobs */}
      <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-gradient-to-tr from-blue-300 via-purple-300 to-pink-300 rounded-[50%] opacity-30 blur-[180px] animate-blob"></div>
      <div className="absolute top-20 -right-28 w-[500px] h-[500px] bg-gradient-to-r from-green-300 via-teal-200 to-blue-200 rounded-[40%_60%_60%_40%] opacity-30 blur-[150px] animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 left-10 w-[450px] h-[450px] bg-gradient-to-l from-pink-200 via-red-200 to-yellow-200 rounded-[60%_40%_40%_60%] opacity-25 blur-[120px] animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 px-6 py-20 relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Quality Healthcare <br />
            <span className="text-blue-600">For Every Patient</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-md">
            Book trusted doctors and get professional treatment with modern facilities. Your health is our priority.
          </p>

          <div className="flex gap-6 flex-wrap">
            {[{ label: "Years Experience", value: experience },
              { label: "Qualified Doctors", value: doctorsCount },
              { label: "Patients Served", value: patients }].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl px-6 py-5 text-center border border-gray-100 shadow-md"
              >
                <h2 className="text-3xl font-bold text-blue-600">{stat.value}+</h2>
                <p className="text-gray-700 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <button
            onClick={() => setPopupOpen(true)}
            className="mt-4 bg-gradient-to-r from-blue-900/80 to-indigo-900/70 text-white px-8 py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition duration-300"
          >
            Book Appointment
          </button>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center items-center gap-6"
        >
          <div className="absolute -top-16 -left-8 w-64 h-64 bg-gradient-to-tr from-purple-400 via-pink-300 to-yellow-300 rounded-[30%_70%_50%_50%] shadow-xl opacity-40 animate-pulse-slow -z-10"></div>
          <div className="absolute top-12 left-28 w-56 h-56 bg-gradient-to-br from-green-300 via-blue-300 to-teal-200 rounded-[50%_30%_60%_40%] shadow-lg opacity-35 animate-pulse-slow animation-delay-2000 -z-10"></div>
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-gradient-to-l from-pink-200 via-red-300 to-purple-200 rounded-[60%_40%_40%_60%] shadow-xl opacity-30 animate-pulse-slow animation-delay-4000 -z-10"></div>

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

      {/* ✅ New Popup Design */}
      <AnimatePresence>
        {popupOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50"
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-white/90 backdrop-blur-xl rounded-3xl w-11/12 md:w-2/5 p-8 shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={resetPopup}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl font-bold"
              >
                &times;
              </button>

              {/* Step Progress Bar */}
              <div className="w-full h-2 bg-gray-200 rounded-full mb-6">
                <div
                  className="h-2 bg-blue-600 rounded-full transition-all"
                  style={{ width: `${(step / 4) * 100}%` }}
                ></div>
              </div>

              {/* Step 1 - Category */}
              {step === 1 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <h2 className="text-xl font-bold text-gray-900">Choose a Category</h2>
                  <div className="grid grid-cols-1 gap-3">
                    {categories.map((cat, i) => (
                      <motion.button
                        key={i}
                        whileHover={{ scale: 1.03 }}
                        onClick={() => { setSelectedCategory(cat); setStep(2); }}
                        className="p-4 border border-gray-200 rounded-2xl bg-white hover:bg-blue-50 shadow-sm flex justify-between items-center"
                      >
                        <span className="text-lg font-medium">{cat}</span>
                        <span className="text-blue-600 font-bold">→</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 2 - Doctor */}
              {step === 2 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <h2 className="text-xl font-bold text-gray-900">Select Your Doctor</h2>
                  <div className="grid grid-cols-1 gap-3 max-h-64 overflow-y-auto">
                    {filteredDoctors.map((doc) => (
                      <motion.button
                        key={doc.id}
                        whileHover={{ scale: 1.03 }}
                        onClick={() => { setSelectedDoctor(doc); setStep(3); }}
                        className="flex items-center gap-4 p-4 border rounded-2xl bg-white hover:bg-blue-50 shadow-sm"
                      >
                        <img src={doc.img} alt={doc.name} className="w-12 h-12 rounded-full object-cover" />
                        <div className="text-left">
                          <p className="font-medium">{doc.name}</p>
                          <span className="text-sm text-gray-500">{doc.category}</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 3 - Form */}
              {step === 3 && selectedDoctor && (
                <motion.form
                  onSubmit={handleFormSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <h2 className="text-xl font-bold text-gray-900">Book Appointment</h2>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                  >
                    Confirm Appointment
                  </button>
                </motion.form>
              )}

              {/* Step 4 - Success */}
              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-4"
                >
                  <div className="text-green-600 text-5xl">✅</div>
                  <h2 className="text-2xl font-bold text-gray-900">Appointment Confirmed!</h2>
                  <p className="text-gray-600">
                    Your appointment with <b>{selectedDoctor?.name}</b> is booked.
                  </p>
                  <button
                    onClick={resetPopup}
                    className="px-6 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition"
                  >
                    Done
                  </button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
