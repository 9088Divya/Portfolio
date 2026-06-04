import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiCalendar, FiAward } from "react-icons/fi";
import { certifications } from "../data/portfolioData";
import { SectionHeader } from "./About";

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certifications" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Certifications"
          title="Licenses & Certifications"
          subtitle="Continuous learning through industry-recognized programs."
        />

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 hover:border-primary-500/30 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-2xl mb-4 shadow-lg`}>
                {cert.icon}
              </div>

              <div className="flex items-start gap-2 mb-2">
                <FiAward size={14} className="text-primary-400 mt-0.5 flex-shrink-0" />
                <h3 className="text-white font-semibold text-sm leading-snug">{cert.name}</h3>
              </div>

              <p className="text-primary-400 text-sm font-medium mb-3">{cert.issuer}</p>

              <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                <FiCalendar size={11} />
                {cert.date}
              </div>

              <div className="mt-4 pt-4 border-t border-white/5">
                <span className="inline-flex items-center gap-1.5 text-xs text-accent-400">
                  <span className="w-1.5 h-1.5 bg-accent-400 rounded-full" />
                  Verified Certificate
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
