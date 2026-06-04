import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skills } from "../data/portfolioData";
import { SectionHeader } from "./About";

const icons = {
  code: "💻", brain: "🧠", chart: "📊", web: "🌐", cloud: "☁️", cpu: "⚙️", people: "🤝"
};

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="skills" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Technical Skills"
          title="What I Work With"
          subtitle="A full-stack AI/ML skillset spanning model development to production deployment."
        />

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="glass-card p-5 hover:border-primary-500/30 hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center text-xl shadow-lg`}>
                  {icons[skill.icon]}
                </div>
                <h3 className="text-white font-semibold text-sm leading-tight">{skill.category}</h3>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-0.5 text-xs bg-gray-800/80 text-gray-300 border border-gray-700/50 rounded-md group-hover:border-primary-700/40 group-hover:text-gray-200 transition-all duration-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
