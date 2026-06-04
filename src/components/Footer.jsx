import React from "react";
import { Link } from "react-scroll";
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";

const navLinks = ["about", "skills", "experience", "projects", "achievements", "certifications", "contact"];

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold gradient-text mb-2">JD</div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              AI/ML Engineer & Data Scientist building intelligent, data-driven solutions.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link}
                  to={link}
                  smooth
                  duration={600}
                  offset={-64}
                  className="text-gray-500 hover:text-primary-400 text-sm cursor-pointer transition-colors capitalize"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Connect</h4>
            <div className="flex gap-3">
              {[
                { href: personalInfo.github, icon: <FiGithub size={18} />, label: "GitHub" },
                { href: personalInfo.linkedin, icon: <FiLinkedin size={18} />, label: "LinkedIn" },
                { href: `mailto:${personalInfo.email}`, icon: <FiMail size={18} />, label: "Email" }
              ].map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-primary-400 hover:bg-primary-500/10 hover:border-primary-500/40 transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
            <p className="text-gray-600 text-xs mt-4">{personalInfo.email}</p>
            <p className="text-gray-600 text-xs">{personalInfo.phone}</p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Juluru Divya. All rights reserved.
          </p>
          <p className="text-gray-700 text-xs">Built with React · Tailwind CSS · Framer Motion</p>
          <Link to="hero" smooth duration={600}>
            <button
              aria-label="Back to top"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-primary-600 hover:bg-primary-500 text-white transition-all hover:scale-110"
            >
              <FiArrowUp size={16} />
            </button>
          </Link>
        </div>
      </div>
    </footer>
  );
}
