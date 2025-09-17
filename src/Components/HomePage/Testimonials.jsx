import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { FaQuoteLeft } from "react-icons/fa";

import patient1 from "../../assets/patins-1.png";
import patient2 from "../../assets/testimonials-1.png";
import patient3 from "../../assets/testimonials-2.png";
import patient4 from "../../assets/testimonials-3.PNG";
import patient5 from "../../assets/testimonials-4.png";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Patient",
    image: patient1,
    text: "DoctorCare made booking my appointment so easy! The doctor was very professional and the process was smooth",
  },
  {
    id: 2,
    name: "David Lee",
    role: "Patient",
    image: patient2,
    text: "I loved the quick response and friendly doctors. I could book and consult from home without waiting in long queues.",
  },
  {
    id: 3,
    name: "Emily Carter",
    role: "Patient",
    image: patient3,
    text: "This platform saved me so much time. The reminders, support, and care were excellent. Truly a next-level experience!",
  },
  {
    id: 4,
    name: "Nipa Rani",
    role: "Patient",
    image: patient4,
    text: "This platform saved me so much time. The reminders, support, and care were excellent. Truly a next-level experience!",
  },
  {
    id: 5,
    name: "Mawa Moha-rani",
    role: "Patient",
    image: patient5,
    text: "This platform saved me so much time. The reminders, support, and care were excellent. Truly a next-level experience!",
  },
];

const TestimonialsModern = () => {
  return (
    <section className="relative py-32 px-6 md:px-12 bg-gradient-to-b from-indigo-50 via-blue-50 to-white overflow-hidden">
      {/* Floating Background Shapes */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30 -z-10 animate-pulse-slow"></div>
      <div className="absolute -bottom-32 -right-24 w-80 h-80 bg-blue-200 rounded-full blur-3xl opacity-20 -z-10 animate-spin-slow"></div>

      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
        >
          Our Patients Love Us
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-600 text-lg"
        >
          See why thousands trust DoctorCare for seamless, professional, and fast appointments.
        </motion.p>
      </div>

      {/* Swiper Carousel */}
      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {testimonials.map((t, index) => (
          <SwiperSlide key={t.id}>
            <motion.div
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              whileHover={{ scale: 1.05, rotateX: -3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/70 backdrop-blur-lg mb-6 shadow-2xl rounded-2xl p-8 flex flex-col justify-between h-full mx-2 cursor-pointer hover:shadow-3xl transition-all"
            >
              <FaQuoteLeft className="text-blue-500 text-2xl mb-4" />
              <p className="text-gray-700 text-lg mb-6">{t.text}</p>
              <div className="flex items-center gap-4 mt-auto">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover shadow-md"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{t.name}</h4>
                  <p className="text-gray-500 text-sm">{t.role}</p>
                </div>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default TestimonialsModern;
