import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";
import { experience } from "../data/portfolioData";
import { SectionHeader } from "./About";

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="py-24 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Experience"
          title="Work Experience"
          subtitle="Hands-on industry experience applying AI/ML to real-world problems."
        />

        <div ref={ref} className="max-w-3xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/60 via-primary-500/20 to-transparent" />

          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative pl-16 pb-10 last:pb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-3.5 top-1 w-5 h-5 rounded-full bg-primary-600 border-2 border-gray-950 shadow-lg shadow-primary-500/30 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-primary-300" />
              </div>

              {/* Card */}
              <div className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-300 text-xs font-medium mb-2">
                      <FiBriefcase size={11} /> {exp.type}
                    </span>
                    <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                    <p className="text-primary-400 font-medium">{exp.company}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="flex items-center gap-1.5 text-gray-500 text-xs justify-end">
                      <FiCalendar size={12} /> {exp.period}
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-500 text-xs justify-end">
                      <FiMapPin size={12} /> {exp.location}
                    </div>
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 text-gray-400 text-sm leading-relaxed">
                      <span className="text-primary-400 mt-0.5 flex-shrink-0">▹</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}

          {/* "Currently studying" entry */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative pl-16"
          >
            <div className="absolute left-3.5 top-1 w-5 h-5 rounded-full bg-accent-500 border-2 border-gray-950 shadow-lg shadow-accent-500/30 animate-pulse-slow" />
            <div className="glass-card p-5 border-accent-500/20">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎓</span>
                <div>
                  <p className="text-white font-medium text-sm">B.E. in AI & Machine Learning</p>
                  <p className="text-gray-500 text-xs">Osmania University · Currently Pursuing · CGPA 8.6</p>
                </div>
                <span className="ml-auto px-2.5 py-1 bg-accent-500/10 border border-accent-500/30 rounded-full text-accent-400 text-xs font-medium">Active</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
