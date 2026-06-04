import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiMapPin, FiMail, FiPhone, FiGithub, FiLinkedin } from "react-icons/fi";
import { personalInfo, education } from "../data/portfolioData";

function SectionHeader({ label, title, subtitle }) {
  return (
    <div className="text-center mb-14">
      <span className="inline-block px-4 py-1.5 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-400 text-sm font-medium mb-4">
        {label}
      </span>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}

export { SectionHeader };

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-24 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="About Me"
          title="Who I Am"
          subtitle="Passionate about building intelligent systems that solve real-world problems."
        />

        <div ref={ref} className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left – bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            {/* Avatar placeholder */}
            <div className="relative mb-8 inline-block">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary-600 to-purple-700 flex items-center justify-center text-5xl font-bold text-white shadow-2xl shadow-primary-500/30">
                JD
              </div>
              <span className="absolute -bottom-2 -right-2 w-8 h-8 bg-accent-500 rounded-lg flex items-center justify-center text-sm">✓</span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-4">
              Juluru Divya
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              {personalInfo.summary}
            </p>

            <div className="space-y-3">
              {[
                { icon: <FiMapPin size={16} />, text: personalInfo.location },
                { icon: <FiMail size={16} />, text: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: <FiPhone size={16} />, text: personalInfo.phone },
                { icon: <FiGithub size={16} />, text: "github.com/9088Divya", href: personalInfo.github },
                { icon: <FiLinkedin size={16} />, text: "linkedin.com/in/juluru-divya", href: personalInfo.linkedin }
              ].map(({ icon, text, href }) => (
                <div key={text} className="flex items-center gap-3 text-gray-400">
                  <span className="text-primary-400 flex-shrink-0">{icon}</span>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-primary-300 transition-colors text-sm">
                      {text}
                    </a>
                  ) : (
                    <span className="text-sm">{text}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right – education */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h3 className="text-xl font-semibold text-white mb-6">Education</h3>
            <div className="space-y-5">
              {education.map((edu, i) => (
                <div key={i} className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center text-primary-400 font-bold flex-shrink-0 text-lg">
                      🎓
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                        <h4 className="text-white font-semibold text-sm leading-tight">{edu.degree}</h4>
                        <span className="text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded-md flex-shrink-0">{edu.period}</span>
                      </div>
                      <p className="text-primary-400 text-sm mb-1">{edu.school}</p>
                      <p className="text-gray-500 text-xs mb-3">{edu.location}</p>
                      {edu.gpa && (
                        <span className="inline-block px-2.5 py-0.5 bg-accent-500/10 border border-accent-500/30 rounded-full text-accent-400 text-xs font-medium mb-3">
                          CGPA: {edu.gpa}
                        </span>
                      )}
                      {edu.coursework.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {edu.coursework.map((c) => (
                            <span key={c} className="tag text-xs">{c}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
