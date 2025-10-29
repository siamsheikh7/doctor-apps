import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// 30+ FAQ items
const faqs = [
  { question: "How can I book an appointment?", answer: "You can book appointments online by selecting a doctor, date, and time. Confirmation is instant." },
  { question: "Can I reschedule my appointment?", answer: "Yes! Reschedule anytime from your profile or contact our support team." },
  { question: "What payment methods do you accept?", answer: "We accept credit cards, debit cards, PayPal, and supported insurance providers." },
  { question: "Are the doctors certified?", answer: "All doctors are fully certified, licensed, and verified for your safety." },
  { question: "Is my personal information safe?", answer: "We use industry-standard encryption and secure servers to protect your data." },
  { question: "Do you offer online consultations?", answer: "Yes, you can consult doctors online through our platform." },
  { question: "Can I cancel an appointment?", answer: "Yes, cancellations are allowed up to 24 hours before the appointment." },
  { question: "Are there emergency services?", answer: "Yes, we provide 24/7 emergency support for urgent cases." },
  { question: "How do I contact support?", answer: "You can contact support via chat, email, or phone anytime." },
  { question: "Can I get prescriptions online?", answer: "Yes, certified doctors can provide prescriptions digitally after consultation." },
  { question: "Do you offer family packages?", answer: "Yes, we have family plans to cover multiple members." },
  { question: "Are there any hidden fees?", answer: "No, all fees are transparent during booking." },
  { question: "Can I choose a specific doctor?", answer: "Yes, select the doctor you prefer from the doctor list." },
  { question: "Do you have pediatric doctors?", answer: "Yes, we have qualified pediatricians available." },
  { question: "How do I update my profile?", answer: "Go to your account settings and update your personal information." },
  { question: "Do you provide health tips?", answer: "Yes, we share regular health tips in our blog section." },
  { question: "Can I leave a review?", answer: "Yes, after your consultation, you can leave a review on your doctor." },
  { question: "Is there a mobile app?", answer: "Yes, our platform is available on both iOS and Android." },
  { question: "Do you provide lab test bookings?", answer: "Yes, you can book lab tests directly from your dashboard." },
  { question: "How do I reset my password?", answer: "Use the 'Forgot Password' link on the login page to reset it." },
  { question: "Can I consult multiple doctors?", answer: "Yes, you can book consultations with multiple doctors if needed." },
  { question: "Do you offer mental health consultations?", answer: "Yes, certified psychologists and psychiatrists are available online." },
  { question: "Can I request home visits?", answer: "Currently, home visits are limited, but you can check availability per doctor." },
  { question: "Is there a loyalty program?", answer: "Yes, we offer loyalty rewards for regular patients." },
  { question: "Can I download my medical records?", answer: "Yes, all your records are available in your profile for download." },
  { question: "Are there discounts for seniors?", answer: "Yes, we provide special discounts for senior citizens." },
  { question: "How long does an appointment last?", answer: "Appointments typically last 15–30 minutes depending on the consultation." },
  { question: "Do you offer vaccination services?", answer: "Yes, vaccination appointments can be booked through the platform." },
  { question: "Are follow-up appointments free?", answer: "Follow-up appointments depend on the doctor and service package." },
  { question: "Can I book recurring appointments?", answer: "Yes, recurring appointments can be scheduled via your profile." },
];

const FAQProfessional = () => {
  const [query, setQuery] = useState("");
  const [matchedFAQs, setMatchedFAQs] = useState([]);
  const [unanswered, setUnanswered] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("unansweredQuestions")) || [];
    setUnanswered(saved);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setSubmitted(false);

    if (!query) return;

    const matches = faqs.filter(faq =>
      faq.question.toLowerCase().includes(query.toLowerCase())
    );

    if (matches.length > 0) {
      setMatchedFAQs(matches);
    } else {
      setMatchedFAQs([]);
      const saved = JSON.parse(localStorage.getItem("unansweredQuestions")) || [];
      if (!saved.includes(query)) {
        saved.push(query);
        localStorage.setItem("unansweredQuestions", JSON.stringify(saved));
        setUnanswered(saved);
      }
      setSubmitted(true);
    }
  };

  return (
    <section className="relative py-28 px-6 md:px-12 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4"
        >
          Frequently Asked Questions
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-600 text-lg max-w-2xl mx-auto"
        >
          Search through our FAQs or type your question. If it’s new, our admin will answer it soon.
        </motion.p>
      </div>

      {/* Search Input */}
      <form
        onSubmit={handleSearch}
        className="flex flex-col md:flex-row max-w-2xl mx-auto gap-4 mb-12"
      >
        <input
          type="text"
          placeholder="Type your question..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 px-5 py-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
        />
        <button
          type="submit"
          className="px-6 py-4 rounded-2xl bg-gradient-to-r from-blue-900/80 to-indigo-900/70 cursor-pointer text-white font-bold hover:bg-blue-700 transition-all"
        >
          Search
        </button>
      </form>

      {/* Matched FAQs */}
      <div className="max-w-4xl mx-auto grid gap-6">
        {matchedFAQs.length > 0 &&
          matchedFAQs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-gray-900 font-semibold text-lg mb-2">{faq.question}</h3>
              <p className="text-gray-700">{faq.answer}</p>
            </motion.div>
          ))}

        {submitted && matchedFAQs.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg text-center text-gray-700"
          >
            Thank you for your question! Our admin will answer it soon.
          </motion.div>
        )}
      </div>

      {/* Pending Questions */}
      {unanswered.length > 0 && (
        <div className="mt-12 max-w-3xl mx-auto text-center">
          <h4 className="text-gray-500 text-sm">Pending questions for admin review:</h4>
          <ul className="mt-2 space-y-2">
            {unanswered.map((q, i) => (
              <li key={i} className="text-gray-400 italic text-sm">{q}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};

export default FAQProfessional;
