import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const FooterProfessional = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="relative bg-gradient-to-r from-blue-900/80 via-indigo-800 to-indigo-900/70 text-white py-16 px-6 md:px-15 overflow-hidden">
      {/* Background shapes */}
      <div className="absolute -top-24 -left-20 w-80 h-80 bg-purple-700 rounded-full blur-3xl opacity-20 animate-pulse-slow -z-10"></div>
      <div className="absolute -bottom-24 -right-20 w-96 h-96 bg-blue-700 rounded-full blur-3xl opacity-20 animate-pulse-slow -z-10"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-4">DoctorCare</h2>
          <p className="text-gray-300 text-sm sm:text-base">
            Connecting patients with trusted doctors quickly and safely. Providing accessible, reliable healthcare for everyone.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {["Home", "About", "Services", "Doctors", "Contact"].map((link, i) => (
              <li key={i}>
                <a href={`/${link.toLowerCase()}`} className="text-zinc-300 hover:text-yellow-400 transition">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-3 text-gray-300 text-sm sm:text-base">
            <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-yellow-400"/> 123 Health Street, City</li>
            <li className="flex items-center gap-2"><FaPhoneAlt className="text-yellow-400"/> +8801305-207045</li>
            <li className="flex items-center gap-2"><FaEnvelope className="text-yellow-400"/> support@doctorcare.com</li>
          </ul>
          <div className="flex gap-4 mt-4">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
              <a key={i} href="#" className="bg-white/20 hover:bg-yellow-400 p-2 rounded-full transition">
                <Icon className="text-white hover:text-gray-900"/>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-xl font-semibold mb-4">Newsletter</h3>
          <p className="text-gray-300 text-sm sm:text-base mb-4">
            Subscribe to get the latest updates and health tips.
          </p>
          {subscribed ? (
            <p className="text-green-400 font-semibold">✅ Successfully Subscribed!</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 w-full px-4 py-3 rounded-2xl border text-white border-gray-300  focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base"
              />
              <button type="submit" className="w-full mt-3 items-center justify-center text-center px-5 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-2xl hover:bg-yellow-500 transition text-sm sm:text-base">
                Subscribe
              </button>
            </form>
          )}
        </motion.div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 border-t border-white/20 pt-8 text-center text-gray-400 text-sm sm:text-base">
        &copy; {new Date().getFullYear()} DoctorCare. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterProfessional;
