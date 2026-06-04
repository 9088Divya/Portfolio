import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { achievements } from "../data/portfolioData";
import { SectionHeader } from "./About";

export default function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="achievements" className="py-24 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Achievements"
          title="Awards & Recognition"
          subtitle="Milestones that reflect dedication to innovation and excellence."
        />

        <div ref={ref} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 hover:border-primary-500/30 hover:-translate-y-1 transition-all duration-300 text-center"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${a.color} flex items-center justify-center text-3xl mx-auto mb-5 shadow-lg`}>
                {a.icon}
              </div>
              <h3 className="text-white font-bold text-base mb-3">{a.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{a.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
