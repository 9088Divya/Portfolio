import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { TypeAnimation } from "react-type-animation";
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowDown } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" }
});

const stats = [
  { value: "96%", label: "Peak Model Accuracy" },
  { value: "6+", label: "AI/ML Projects" },
  { value: "3", label: "Certifications" },
  { value: "8.6", label: "CGPA" }
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden grid-bg"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div {...fadeUp(0.1)}>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-300 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse-slow" />
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            {...fadeUp(0.2)}
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white leading-tight mb-4"
          >
            Hi, I'm{" "}
            <span className="gradient-text">{personalInfo.name}</span>
          </motion.h1>

          {/* Animated role */}
          <motion.div {...fadeUp(0.3)} className="text-2xl sm:text-3xl font-semibold text-gray-300 mb-6 h-10">
            <TypeAnimation
              sequence={personalInfo.roles.flatMap((r) => [r, 2000])}
              wrapper="span"
              cursor
              repeat={Infinity}
              className="text-primary-400"
            />
          </motion.div>

          {/* Summary */}
          <motion.p {...fadeUp(0.4)} className="text-gray-400 text-lg leading-relaxed max-w-2xl mb-8">
            AI/ML Engineering student building intelligent systems — from{" "}
            <span className="text-primary-300 font-medium">computer vision</span> and{" "}
            <span className="text-primary-300 font-medium">deep learning</span> to{" "}
            <span className="text-primary-300 font-medium">full-stack web apps</span>.
            Models achieving 88–96% accuracy, deployed on AWS.
          </motion.p>

          {/* CTA buttons */}
          <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-4 mb-12">
            <Link to="projects" smooth duration={600} offset={-64}>
              <button className="btn-primary text-base px-8 py-3.5">
                View Projects
              </button>
            </Link>
            <Link to="contact" smooth duration={600} offset={-64}>
              <button className="btn-outline text-base px-8 py-3.5">
                <FiMail size={16} /> Contact Me
              </button>
            </Link>
            <a href="#" className="btn-outline text-base px-8 py-3.5" onClick={(e) => e.preventDefault()}>
              <FiDownload size={16} /> Resume
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div {...fadeUp(0.6)} className="flex items-center gap-4 mb-16">
            <span className="text-gray-500 text-sm">Find me on</span>
            <div className="flex gap-3">
              {[
                { href: personalInfo.github, icon: <FiGithub size={20} />, label: "GitHub" },
                { href: personalInfo.linkedin, icon: <FiLinkedin size={20} />, label: "LinkedIn" },
                { href: `mailto:${personalInfo.email}`, icon: <FiMail size={20} />, label: "Email" }
              ].map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-primary-400 hover:bg-primary-500/10 hover:border-primary-500/40 transition-all duration-300 hover:scale-110"
                >
                  {icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {stats.map(({ value, label }) => (
              <div key={label} className="glass-card p-4 text-center">
                <div className="text-2xl font-bold gradient-text mb-1">{value}</div>
                <div className="text-xs text-gray-500">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-gray-600 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <FiArrowDown className="text-gray-600" size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
