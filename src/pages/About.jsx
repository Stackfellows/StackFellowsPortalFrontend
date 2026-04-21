import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Users, Target, Award, Rocket, Zap, Globe, ShieldCheck, ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const stats = [
  { icon: Users, value: "5,000+", label: "Students Trained", color: "text-indigo-600", bg: "bg-indigo-50" },
  { icon: Award, value: "50+", label: "Industry Awards", color: "text-amber-600", bg: "bg-amber-50" },
  { icon: Rocket, value: "100+", label: "Live Projects", color: "text-purple-600", bg: "bg-purple-50" },
  { icon: Globe, value: "15+", label: "Countries Reached", color: "text-emerald-600", bg: "bg-emerald-50" },
];

const values = [
  {
    icon: Zap,
    title: "Industry-First Curriculum",
    desc: "Our syllabus is designed by working engineers, not academics — updated every semester to match global hiring standards.",
    color: "bg-indigo-600",
  },
  {
    icon: ShieldCheck,
    title: "Verified Mentors",
    desc: "Learn from verified professionals with 5–15 years of real-world experience in MERN, AI, and Cloud engineering.",
    color: "bg-slate-900",
  },
  {
    icon: Target,
    title: "Career-Focused Outcomes",
    desc: "Every module is mapped to a career milestone. We measure our success by your job placement, not just course completion.",
    color: "bg-purple-600",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>About Stack Fellows | Leading IT Training Institute in Lahore</title>
        <meta name="description" content="Discover Stack Fellows, your partner in tech excellence. We provide hands-on training in modern technologies, bridging the gap between academia and industry." />
        <meta name="keywords" content="Stack Fellows mission, best IT training institute Lahore, tech leadership education, hands-on web development training" />
      </Helmet>

      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-[60vh] sm:min-h-[65vh] flex items-center justify-center bg-slate-950 overflow-hidden pt-28 pb-20">
        {/* Background blobs */}
        <div className="absolute top-1/3 -left-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
            </span>
            <span className="text-indigo-400 text-[10px] font-bold uppercase tracking-widest">Who We Are</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tighter leading-none mb-6"
          >
            BUILDING THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              TECH ELITE.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-base sm:text-xl font-medium leading-relaxed max-w-2xl mx-auto mb-10"
          >
            Stack Fellows is a premier tech incubator empowering the next generation of engineers, developers, and innovators for the global market.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link to="/admission">
              <button className="px-8 py-4 bg-indigo-600 text-white font-bold uppercase tracking-widest text-[11px] rounded-2xl hover:bg-white hover:text-slate-950 transition-all shadow-2xl shadow-indigo-600/20 inline-flex items-center gap-3 group">
                Join the Program <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </div>

        {/* Bottom wave */}
        <svg className="absolute bottom-0 left-0 w-full text-white z-10" preserveAspectRatio="none" viewBox="0 0 1440 60">
          <path fill="currentColor" d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </section>

      {/* ── STATS ── */}
      <section className="py-16 sm:py-20 bg-white relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
              >
                <div className={`w-12 h-12 ${s.bg} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <s.icon className={`w-6 h-6 ${s.color}`} />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tighter">{s.value}</h3>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 sm:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-indigo-600 font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Mission</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tighter leading-tight mb-6">
                BRIDGING THE GAP <br />
                <span className="text-indigo-600">BETWEEN ACADEMIA<br />& INDUSTRY.</span>
              </h2>
              <p className="text-slate-500 text-base sm:text-lg font-medium leading-relaxed mb-6">
                At Stack Fellows, we believe education is the most powerful tool to transform lives. We bridge the gap between university learning and what top companies actually demand from engineers.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Our training emphasizes real-world projects, clean code standards, and deployment — ensuring graduates are day-one productive at any company, local or international.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-indigo-600/5 rounded-[3rem] -z-10" />
              <div className="space-y-4">
                {values.map((v, i) => (
                  <div key={i} className="flex items-start gap-4 bg-white rounded-2xl p-5 sm:p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                    <div className={`w-10 h-10 ${v.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <v.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm tracking-tight mb-1">{v.title}</h3>
                      <p className="text-slate-500 text-xs leading-relaxed">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 sm:py-20 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(79,70,229,0.15),transparent_60%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tighter mb-6">
              READY TO BUILD YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">GLOBAL CAREER?</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg font-medium mb-10 max-w-xl mx-auto">
              Join hundreds of students who have already taken the leap. Applications for the next batch are now open.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/admission">
                <button className="px-8 py-4 bg-indigo-600 text-white font-bold uppercase tracking-widest text-[11px] rounded-2xl hover:bg-white hover:text-slate-950 transition-all shadow-2xl shadow-indigo-600/20 inline-flex items-center gap-3 group w-full sm:w-auto justify-center">
                  Apply Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link to="/courses">
                <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-[11px] rounded-2xl hover:bg-white/10 transition-all w-full sm:w-auto justify-center flex items-center gap-3">
                  View Courses
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
