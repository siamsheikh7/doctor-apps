import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import { FaHeart, FaRegCommentDots } from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import doctor_blog_1 from "../../assets/doctor-blog-1.jpg";
import doctor_blog_2 from "../../assets/doctor-blog-2.jpg";
import doctor_blog_3 from "../../assets/doctor-blog-3.jpg";
import doctor_blog_4 from "../../assets/doctor-blog-4.jpg";
import doctor_blog_5 from "../../assets/doctor-blog-5.jpg";
import doctor_blog_6 from "../../assets/doctor-blog-6.jpg";

const blogs = [
  {
    id: 1,
    image: doctor_blog_1,
    title: "5 Tips for a Healthy Lifestyle",
    date: "Sep 18, 2025",
    description: "Discover practical steps to stay fit and maintain your health with ease.",
    likes: 120,
    comments: 15,
  },
  {
    id: 2,
    image: doctor_blog_2,
    title: "Understanding Mental Health",
    date: "Sep 14, 2025",
    description: "Learn about the importance of mental well-being and how to manage stress.",
    likes: 98,
    comments: 12,
  },
  {
    id: 3,
    image: doctor_blog_3,
    title: "Top 10 Nutrition Myths Busted",
    date: "Sep 10, 2025",
    description: "Separate facts from fiction with these evidence-based nutrition tips.",
    likes: 145,
    comments: 20,
  },
  {
    id: 4,
    image: doctor_blog_4,
    title: "Daily Routine for Busy People",
    date: "Sep 05, 2025",
    description: "Quick workouts you can do anywhere to stay active even with a packed schedule.",
    likes: 80,
    comments: 8,
  },
  {
    id: 5,
    image: doctor_blog_5,
    title: "The Science of Good Sleep",
    date: "Aug 30, 2025",
    description: "Improve your sleep quality with these doctor-approved tips and techniques.",
    likes: 200,
    comments: 30,
  },
  {
    id: 6,
    image: doctor_blog_6,
    title: " Regular Health Checkups",
    date: "Aug 20, 2025",
    description: "Preventive care is key — find out why annual checkups matter.",
    likes: 110,
    comments: 9,
  },
];

const ServicesPageBlog = () => {
  return (
    <section className="py-20 px-6 lg:px-15 bg-gray-50">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-gray-900"
        >
          Our Latest Blogs
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-gray-600"
        >
          Explore health tips, doctor advice, and the latest medical updates in our blog section.
        </motion.p>
      </div>

      <Swiper
        spaceBetween={30}
        slidesPerView={3}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        
        autoplay={{ delay: 3500 }}
        modules={[ Autoplay]}
        className="pb-12"
      >
        {blogs.map((blog, index) => (
          <SwiperSlide key={blog.id}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white mb-4 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 flex flex-col"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-800 mb-1">
                  {blog.title}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{blog.date}</p>
                <p className="text-gray-600 mb-4 line-clamp-3">{blog.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-4 text-gray-500">
                    <span className="flex items-center gap-1">
                      <FaHeart className="text-red-500" /> {blog.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaRegCommentDots /> {blog.comments}
                    </span>
                  </div>
                  <button className="bg-gradient-to-r from-blue-900/80 to-indigo-900/70 cursor-pointer hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition">
                    Read More
                  </button>
                </div>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default ServicesPageBlog;
