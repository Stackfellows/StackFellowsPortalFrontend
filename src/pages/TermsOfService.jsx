import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { FileText, ShieldCheck, AlertTriangle, CreditCard, BookOpen, Ban, Scale, RefreshCw } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const sections = [
  {
    icon: BookOpen,
    title: "Acceptance of Terms",
    color: "bg-indigo-600",
    content: [
      "By accessing or using the Stack Fellows platform, website, or any services, you agree to be bound by these Terms of Service.",
      "If you do not agree with any part of these terms, you may not use our platform or enroll in any courses.",
      "These terms apply to all visitors, students, and other users of our platform.",
      "We reserve the right to update or modify these terms at any time. Continued use constitutes acceptance of updated terms.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Eligibility",
    color: "bg-purple-600",
    content: [
      "You must be at least 16 years old to register and use our platform.",
      "By enrolling, you confirm that the information you provide is accurate and complete.",
      "Stack Fellows reserves the right to refuse service to anyone at our sole discretion.",
      "Corporate accounts require a designated account administrator who accepts responsibility for all users under the account.",
    ],
  },
  {
    icon: CreditCard,
    title: "Payments & Refunds",
    color: "bg-emerald-600",
    content: [
      "All course fees must be paid in full before accessing course materials, unless a payment plan has been agreed upon.",
      "Payments are processed securely via trusted third-party payment gateways.",
      "Refund requests must be submitted within 7 days of enrollment and before accessing more than 20% of the course content.",
      "Stack Fellows reserves the right to deny refund requests that do not meet the eligibility criteria.",
      "For internship programs, no refunds will be issued once the internship placement process has begun.",
    ],
  },
  {
    icon: FileText,
    title: "Intellectual Property",
    color: "bg-slate-900",
    content: [
      "All course content, videos, materials, and resources are the exclusive intellectual property of Stack Fellows.",
      "You may not reproduce, distribute, or create derivative works from our content without prior written permission.",
      "Students retain ownership of original projects they build during courses, but Stack Fellows may showcase them in portfolios with attribution.",
      "The Stack Fellows brand, logo, and name are registered trademarks and may not be used without explicit authorization.",
    ],
  },
  {
    icon: Ban,
    title: "Prohibited Conduct",
    color: "bg-red-600",
    content: [
      "Sharing your account credentials or course access with third parties is strictly prohibited.",
      "You may not record, download, or redistribute any course materials without written consent.",
      "Any form of harassment, discrimination, or abusive behavior toward staff or fellow students will result in immediate termination.",
      "Using our platform for illegal activities or violating any applicable laws is strictly forbidden.",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Limitation of Liability",
    color: "bg-amber-600",
    content: [
      "Stack Fellows provides educational content 'as is' and does not guarantee specific career outcomes or employment.",
      "We are not liable for any indirect, incidental, or consequential damages arising from your use of our platform.",
      "Our total liability to any student for any claim shall not exceed the amount paid for the relevant course or service.",
      "We do not guarantee uninterrupted access to the platform and may perform maintenance at any time.",
    ],
  },
  {
    icon: RefreshCw,
    title: "Modifications & Termination",
    color: "bg-pink-600",
    content: [
      "Stack Fellows reserves the right to modify, suspend, or discontinue any service at any time without prior notice.",
      "We may terminate or suspend your account for violation of these terms without liability.",
      "Upon termination, your right to access course materials will immediately cease.",
      "Provisions relating to intellectual property, limitation of liability, and dispute resolution survive termination.",
    ],
  },
  {
    icon: Scale,
    title: "Governing Law",
    color: "bg-cyan-600",
    content: [
      "These Terms of Service are governed by the laws of the Islamic Republic of Pakistan.",
      "Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts of Lahore, Punjab.",
      "We encourage amicable resolution of any disputes before pursuing legal action.",
      "For any legal inquiries, contact us at info@stackfellows.com.",
    ],
  },
];

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Terms of Service | Stack Fellows</title>
        <meta name="description" content="Read the Stack Fellows Terms of Service before enrolling in our courses or using our platform." />
      </Helmet>

      <Navbar />

      {/* Hero */}
      <section className="relative bg-slate-950 pt-28 pb-20 overflow-hidden">
        <div className="absolute top-1/3 -left-20 w-80 h-80 bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <FileText className="w-3 h-3 text-indigo-400" />
            <span className="text-indigo-400 text-[10px] font-bold uppercase tracking-widest">Legal Document</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold text-white tracking-tighter leading-none mb-6"
          >
            TERMS OF <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">SERVICE.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed"
          >
            Last updated: April 2025 · Please read these terms carefully before enrolling in any Stack Fellows course or program.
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
              <h3 className="text-white font-extrabold text-lg mb-3">Questions About Our Terms?</h3>
              <p className="text-slate-400 text-sm mb-4">We're happy to clarify any part of these terms for you.</p>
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

export default TermsOfService;
