import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiGithub, FiExternalLink, FiZap } from "react-icons/fi";
import { projects } from "../data/portfolioData";
import { SectionHeader } from "./About";

const categories = ["All", "Computer Vision", "Deep Learning", "Healthcare AI", "Healthcare AI + Cloud", "Full-Stack"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Projects"
          title="Featured Projects"
          subtitle="AI/ML systems, deep learning models, and full-stack applications built from scratch."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                filter === cat
                  ? "bg-primary-600 text-white shadow-lg shadow-primary-500/25"
                  : "bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="glass-card overflow-hidden hover:border-primary-500/30 hover:-translate-y-2 transition-all duration-300 group flex flex-col"
              >
                {/* Card header */}
                <div className={`bg-gradient-to-br ${project.color} p-6 relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-10 grid-bg" />
                  <div className="relative flex items-start justify-between">
                    <span className="text-4xl">{project.icon}</span>
                    {project.accuracy && (
                      <div className="text-right">
                        <div className="text-2xl font-bold text-white">{project.accuracy}</div>
                        <div className="text-white/70 text-xs">{project.accuracyLabel}</div>
                      </div>
                    )}
                  </div>
                  <div className="relative mt-3">
                    <span className="inline-block px-2.5 py-0.5 bg-black/20 rounded-full text-white/80 text-xs font-medium mb-2">
                      {project.category} · {project.year}
                    </span>
                    <h3 className="text-white font-bold text-base leading-tight">{project.title}</h3>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* Key features */}
                  <div className="mb-4">
                    <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-2">Key Features</p>
                    <ul className="space-y-1">
                      {project.features.slice(0, 3).map((f) => (
                        <li key={f} className="flex items-center gap-2 text-gray-400 text-xs">
                          <FiZap size={10} className="text-primary-400 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mt-auto">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all text-sm font-medium"
                    >
                      <FiGithub size={15} /> GitHub
                    </a>
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary-600/20 border border-primary-500/30 text-primary-300 hover:bg-primary-600/30 transition-all text-sm font-medium"
                      >
                        <FiExternalLink size={15} /> Live Demo
                      </a>
                    ) : (
                      <span className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-800/50 border border-gray-700/30 text-gray-600 text-sm font-medium cursor-not-allowed">
                        <FiExternalLink size={15} /> Demo Soon
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
