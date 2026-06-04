import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";
import { SectionHeader } from "./About";

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null); // null | "sending" | "sent" | "error"

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate send — wire up EmailJS with your service/template/public key
    setTimeout(() => setStatus("sent"), 1500);
  };

  const contacts = [
    { icon: <FiMail size={18} />, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: <FiPhone size={18} />, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: <FiMapPin size={18} />, label: "Location", value: personalInfo.location, href: null },
    { icon: <FiGithub size={18} />, label: "GitHub", value: "github.com/9088Divya", href: personalInfo.github },
    { icon: <FiLinkedin size={18} />, label: "LinkedIn", value: "juluru-divya", href: personalInfo.linkedin }
  ];

  return (
    <section id="contact" className="py-24 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Contact"
          title="Get In Touch"
          subtitle="Have an opportunity or just want to say hi? I'd love to hear from you."
        />

        <div ref={ref} className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Left – info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-white mb-2">Let's work together</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              I'm actively looking for AI/ML Engineer, Data Scientist, or Software Engineering roles. Whether you're a recruiter, collaborator, or fellow builder — reach out!
            </p>

            <div className="space-y-4">
              {contacts.map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 glass-card p-4 hover:border-primary-500/30 transition-all duration-200">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/15 flex items-center justify-center text-primary-400 flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">{label}</p>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="text-white text-sm font-medium hover:text-primary-300 transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-white text-sm font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right – form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="glass-card p-6">
              {status === "sent" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-accent-500/20 flex items-center justify-center text-3xl mb-4">✅</div>
                  <h3 className="text-white font-bold text-lg mb-2">Message Sent!</h3>
                  <p className="text-gray-400 text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                  <button onClick={() => { setStatus(null); setForm({ name: "", email: "", subject: "", message: "" }); }} className="mt-6 btn-outline text-sm py-2 px-5">
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { name: "name", label: "Full Name", type: "text", placeholder: "Your name" },
                      { name: "email", label: "Email Address", type: "email", placeholder: "your@email.com" }
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block text-gray-400 text-xs mb-1.5">{field.label}</label>
                        <input
                          required
                          type={field.type}
                          name={field.name}
                          placeholder={field.placeholder}
                          value={form[field.name]}
                          onChange={handleChange}
                          className="w-full bg-gray-800/50 border border-gray-700/60 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-primary-500/60 focus:bg-gray-800 transition-all"
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-gray-400 text-xs mb-1.5">Subject</label>
                    <input
                      required
                      type="text"
                      name="subject"
                      placeholder="Job opportunity / Collaboration / Other"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full bg-gray-800/50 border border-gray-700/60 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-primary-500/60 focus:bg-gray-800 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-xs mb-1.5">Message</label>
                    <textarea
                      required
                      name="message"
                      rows={5}
                      placeholder="Tell me about the opportunity..."
                      value={form.message}
                      onChange={handleChange}
                      className="w-full bg-gray-800/50 border border-gray-700/60 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-primary-500/60 focus:bg-gray-800 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary w-full justify-center text-sm py-3 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === "sending" ? (
                      <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                    ) : (
                      <><FiSend size={15} /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
