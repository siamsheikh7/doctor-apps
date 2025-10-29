import React from "react";
import { motion } from "framer-motion";
import { Target, Eye, Heart } from "lucide-react";

const MissionVisionSection = () => {
  const cards = [
    {
      id: 1,
      title: "Our Mission",
      icon: <Target className="w-10 h-10 text-blue-600" />,
      description:
        "To provide easy access to quality healthcare and make appointment booking simple, fast, and stress-free for patients everywhere.",
    },
    {
      id: 2,
      title: "Our Vision",
      icon: <Eye className="w-10 h-10 text-green-600" />,
      description:
        "To be the most trusted digital healthcare platform, connecting patients with the right doctors at the right time.",
    },
    {
      id: 3,
      title: "Our Values",
      icon: <Heart className="w-10 h-10 text-pink-600" />,
      description:
        "We stand for compassion, trust, and innovation — putting patients at the heart of everything we do.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Mission & Vision
        </h2>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Learn more about what drives us and how we are working to improve
          healthcare access for everyone.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-4">{card.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              {card.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">{card.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default MissionVisionSection;
