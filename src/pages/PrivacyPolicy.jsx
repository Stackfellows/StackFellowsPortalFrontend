import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Database, UserCheck, Bell } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const sections = [
  {
    icon: Database,
    title: "Information We Collect",
    color: "bg-indigo-600",
    content: [
      "Personal identification information (name, email, phone number) when you register or apply for a course.",
      "Payment and billing information processed securely via trusted third-party gateways.",
      "Technical data including IP address, browser type, device info, and pages visited on our platform.",
      "Communication records when you contact our support team via email or contact forms.",
    ],
  },
  {
    icon: Eye,
    title: "How We Use Your Information",
    color: "bg-purple-600",
    content: [
      "To process admissions, course enrollments, and payment transactions securely.",
      "To communicate important updates, announcements, and course materials.",
      "To improve our website, platform features, and educational content.",
      "To analyze user behavior (anonymously) to enhance the learning experience.",
      "To send marketing communications — only if you have opted in.",
    ],
  },
  {
    icon: Lock,
    title: "Data Security",
    color: "bg-slate-900",
    content: [
      "All data is encrypted in transit using SSL/TLS protocols.",
      "We implement industry-standard security measures to protect your personal data.",
      "Access to personal data is strictly limited to authorized Stack Fellows staff only.",
      "We conduct regular security audits and vulnerability assessments.",
    ],
  },
  {
    icon: UserCheck,
    title: "Your Rights",
    color: "bg-amber-600",
    content: [
      "You have the right to access, update, or delete your personal information at any time.",
      "You may opt out of marketing emails by using the unsubscribe link in our communications.",
      "You can request a copy of all data we hold about you by contacting info@stackfellows.com.",
      "You have the right to withdraw consent for data processing at any time.",
    ],
  },
  {
    icon: Bell,
    title: "Cookies",
    color: "bg-emerald-600",
    content: [
      "We use essential cookies to ensure our platform operates correctly.",
      "Analytics cookies help us understand how visitors interact with our site.",
      "You can control or disable cookies through your browser settings at any time.",
      "Disabling cookies may affect some platform functionality.",
    ],
  },
  {
    icon: Shield,
    title: "Third-Party Services",
    color: "bg-pink-600",
    content: [
      "We may share data with trusted third-party services (payment processors, analytics tools) strictly to operate our platform.",
      "These third-parties are obligated to handle your data securely and in accordance with applicable law.",
      "We do not sell, rent, or trade your personal information to any third party for commercial purposes.",
    ],
  },
];

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Privacy Policy | Stack Fellows</title>
        <meta name="description" content="Read the Stack Fellows Privacy Policy to understand how we collect, use, and protect your personal information." />
      </Helmet>

      <Navbar />

      {/* Hero */}
      <section className="relative bg-slate-950 pt-28 pb-20 overflow-hidden">
        <div className="absolute top-1/2 -left-20 w-80 h-80 bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <Shield className="w-3 h-3 text-indigo-400" />
            <span className="text-indigo-400 text-[10px] font-bold uppercase tracking-widest">Legal Document</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold text-white tracking-tighter leading-none mb-6"
          >
            PRIVACY <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">POLICY.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed"
          >
            Last updated: April 18 2026 · Stack Fellows is committed to protecting your personal data and respecting your privacy rights.
          </motion.p>
        </div>
        <svg className="absolute bottom-0 left-0 w-full text-white z-10" preserveAspectRatio="none" viewBox="0 0 1440 60">
          <path fill="currentColor" d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </section>

      {/* Content */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-10">
            {sections.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-100"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-10 h-10 ${s.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                    <s.icon className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">{s.title}</h2>
                </div>
                <ul className="space-y-3">
                  {s.content.map((point, j) => (
                    <li key={j} className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            <div className="bg-slate-900 rounded-3xl p-8 sm:p-10 text-center">
              <h3 className="text-white font-extrabold text-lg mb-3">Questions About This Policy?</h3>
              <p className="text-slate-400 text-sm mb-4">Contact our data protection team at any time.</p>
              <a href="mailto:info@stackfellows.com" className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white text-[11px] font-bold uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all">
                info@stackfellows.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
