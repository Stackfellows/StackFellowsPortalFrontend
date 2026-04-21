import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, ArrowRight, MessageSquare, Clock } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const contactInfo = [
  {
    icon: Phone,
    label: "Call Us",
    lines: ["+92 309 1499394"],
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-100",
  },
  {
    icon: Mail,
    label: "Email Us",
    lines: ["info@stackfellows.com", "support@stackfellows.com"],
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-100",
  },
  {
    icon: MapPin,
    label: "Office",
    lines: ["Lahore, Punjab", "Pakistan"],
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
  },
  {
    icon: Clock,
    label: "Working Hours",
    lines: ["Mon – Sat: 9am – 8pm", "Sun: Closed"],
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Contact Stack Fellows | Reach Out for Tech Training & Inquiries</title>
        <meta name="description" content="Have questions? Contact Stack Fellows for inquiries about our web development courses, admissions, and corporate training in Lahore." />
        <meta name="keywords" content="contact stack fellows, web development course inquiry, IT training Lahore, learn coding Pakistan" />
      </Helmet>

      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-[55vh] flex items-center justify-center bg-slate-950 overflow-hidden pt-28 pb-20">
        <div className="absolute top-1/3 -left-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid-contact" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-contact)" />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <MessageSquare className="w-3 h-3 text-indigo-400" />
            <span className="text-indigo-400 text-[10px] font-bold uppercase tracking-widest">Get In Touch</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tighter leading-none mb-6"
          >
            LET'S BUILD <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              SOMETHING GREAT.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg font-medium leading-relaxed max-w-xl mx-auto"
          >
            Have questions about courses, admissions, or partnerships? We respond within 24 hours.
          </motion.p>
        </div>

        <svg className="absolute bottom-0 left-0 w-full text-white z-10" preserveAspectRatio="none" viewBox="0 0 1440 60">
          <path fill="currentColor" d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </section>

      {/* ── CONTACT INFO CARDS ── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {contactInfo.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`group bg-white rounded-3xl border ${item.border} p-5 sm:p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500`}
              >
                <div className={`w-11 h-11 ${item.bg} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{item.label}</p>
                {item.lines.map((line, j) => (
                  <p key={j} className="text-slate-900 font-semibold text-sm leading-snug">{line}</p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORM + MAP ── */}
      <section className="pb-20 sm:pb-28 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-start">

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8">
                <span className="text-indigo-600 font-bold uppercase tracking-[0.3em] text-[10px] mb-3 block">Send A Message</span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tighter leading-tight">
                  WE'D LOVE TO <br /><span className="text-indigo-600">HEAR FROM YOU.</span>
                </h2>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 rounded-3xl p-10 sm:p-12 text-center"
                >
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-extrabold text-green-800 mb-2">Message Sent!</h3>
                  <p className="text-green-600 text-sm font-medium">We'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: "Full Name", key: "name", type: "text", placeholder: "Ahmed Raza" },
                      { label: "Email Address", key: "email", type: "email", placeholder: "you@example.com" },
                    ].map((field) => (
                      <div key={field.key} className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{field.label}</label>
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          required
                          value={formData[field.key]}
                          onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                          className="w-full h-14 px-5 bg-white border border-slate-200 rounded-2xl text-sm font-medium text-slate-900 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 outline-none transition-all"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Subject</label>
                    <input
                      type="text"
                      placeholder="Course inquiry, admission, partnership..."
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full h-14 px-5 bg-white border border-slate-200 rounded-2xl text-sm font-medium text-slate-900 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Message</label>
                    <textarea
                      placeholder="Write your message here..."
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-medium text-slate-900 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-slate-950 text-white font-bold uppercase tracking-widest text-[11px] rounded-2xl hover:bg-indigo-600 transition-all shadow-xl shadow-slate-900/10 flex items-center justify-center gap-3 group"
                  >
                    Send Message <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Map / Info Side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Google Map Embed */}
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-sm" style={{ height: "320px" }}>
                <iframe
                  title="Stack Fellows Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d435846.79899208496!2d73.87!3d31.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe6ccc7e2462!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1680000000000!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Quick Info */}
              <div className="bg-slate-900 rounded-3xl p-8">
                <h3 className="text-white font-extrabold text-lg tracking-tight mb-2">Stack Fellows HQ</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  We are based in Lahore, Pakistan — training the next generation of global software engineers. Come visit us or reach out online.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Response Time", value: "< 24 Hours" },
                    { label: "Support Days", value: "Mon – Sat" },
                    { label: "Batches / Year", value: "4 Batches" },
                    { label: "Students Trained", value: "5,000+" },
                  ].map((item, i) => (
                    <div key={i} className="bg-white/5 rounded-2xl p-4 border border-white/10">
                      <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{item.label}</p>
                      <p className="text-white font-extrabold text-sm mt-1">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
