import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Users,
  Award,
  Code,
  CheckCircle,
  Smartphone,
  Globe,
  Clock,
  Search,
  Filter,
  Play,
  Zap,
  Shield,
  Target,
  Sparkles,
  Star,
  Linkedin,
  Twitter,
  ExternalLink,
  Github,
  Layers,
  Activity,
  Cpu,
  Palette,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../utils/cn";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Button from "../components/Button";
import ProblemSolution from "../components/ProblemSolution";
import api from "../utils/api";
import SEO from "../components/SEO";
import FeedbackMarquee from "../components/FeedbackMarquee";
import ReviewVideoPopup from "../components/ReviewVideoPopup";
import VideoReviewSection from "../components/VideoReviewSection";

// --- Premium SVG Animation Components ---

const AnimatedBlob = ({ className, color, delay = 0 }) => (
  <motion.div
    animate={{
      scale: [1, 1.2, 1],
      x: [0, 30, 0],
      y: [0, 50, 0],
      rotate: [0, 180, 360],
    }}
    transition={{
      duration: 20,
      repeat: Infinity,
      delay,
      ease: "linear",
    }}
    className={cn(
      "absolute rounded-full blur-[100px] opacity-20",
      color,
      className,
    )}
  />
);

const TechPattern = () => (
  <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none overflow-hidden">
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  </div>
);

const GlobalAnimation = () => {
  const snippets = [
    'const stack = "fellows";',
    "function grow() { }",
    'import { AI } from "future";',
    "await deploy();",
    "git push origin master",
    "npm run build",
    "<h1>Hello World</h1>",
    'console.log("Success");',
    "() => { return true; }",
    "useState();",
    "# MERN STACK",
    "# AI & ML",
    "# UI / UX DESIGN",
    "# DATA SCIENCE",
    "# CYBER SECURITY",
    "# BLOCKCHAIN",
    "# CLOUD COMPUTING",
  ];

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.06]">
      {Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%",
            opacity: 0,
            rotate: Math.random() * 20 - 10,
          }}
          animate={{
            y: ["-20%", "120%"],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: Math.random() * 4 + 6,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "linear",
          }}
          className={cn(
            "absolute font-mono text-[9px] sm:text-[11px] whitespace-nowrap",
            i % 2 === 0 ? "text-indigo-500 font-bold" : "text-purple-400",
          )}
        >
          {snippets[i % snippets.length]}
        </motion.div>
      ))}
    </div>
  );
};

const Home = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [reviews, setReviews] = useState([]);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    guestName: "",
    content: "",
    rating: 5,
    courseName: "",
  });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Certificate Verification State
  const [verifyId, setVerifyId] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [verifyResult, setVerifyResult] = useState(null);
  const [verifyError, setVerifyError] = useState("");
  const [showVerifyModal, setShowVerifyModal] = useState(false);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await api.get("/courses");
        setCourses(response.data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchReviews = async () => {
      try {
        const res = await api.get("/reviews");
        setReviews(res.data);
      } catch (err) {
        console.error("Error fetching reviews:", err);
      }
    };

    fetchCourses();
    fetchReviews();
  }, []);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewSubmitting(true);
    try {
      await api.post("/reviews", reviewForm);
      setReviewSuccess(true);
      setTimeout(() => {
        setIsReviewModalOpen(false);
        setReviewSuccess(false);
        setReviewForm({
          guestName: "",
          content: "",
          rating: 5,
          courseName: "",
        });
      }, 3000);
    } catch (err) {
      console.error("Error submitting review:", err);
      alert("Failed to submit review");
    } finally {
      setReviewSubmitting(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!verifyId.trim()) return;
    setVerifying(true);
    setVerifyError("");
    setVerifyResult(null);
    try {
      const res = await api.get(`/students/verify/${verifyId.trim()}`);
      setVerifyResult(res.data);
      setShowVerifyModal(true);
    } catch (err) {
      setVerifyError(err.response?.data?.message || "Invalid Certificate ID. Please try again.");
      setShowVerifyModal(true);
    } finally {
      setVerifying(false);
    }
  };

  const categories = [
    "All",
    "Development",
    "Design",
    "Data Science",
    "AI & ML",
  ];

  return (
    <div className="min-h-screen bg-white relative">
      <GlobalAnimation />
      <SEO
        title="Stack Fellows | Modern Tech Education for International Careers"
        description="Master AI, Full Stack Development, and Modern Tech Skills at Stack Fellows. Premier tech incubator providing industry-led programs and global career placement."
        keywords="Stack Fellows, tech incubator, AI courses, Full Stack Development, MERN stack, professional IT training Lahore"
        canonical="https://skill.stackfellows.com"
      />

      <Navbar />

      {/* --- HERO SECTION: INTERNATIONAL BRAND STYLE --- */}
      <section className="relative min-h-screen flex items-center justify-center pt-28 pb-32 overflow-hidden bg-slate-950">
        {/* Mesh Gradient Background */}
        <div className="absolute inset-0 z-0 mesh-bg opacity-60"></div>
        <div className="absolute inset-0 noise z-1"></div>

        {/* Animated Background Elements */}
        <AnimatedBlob
          className="w-96 h-96 top-1/4 -left-20"
          color="bg-indigo-600"
        />
        <AnimatedBlob
          className="w-[500px] h-[500px] bottom-1/4 -right-20"
          color="bg-purple-600"
          delay={2}
        />
        <AnimatedBlob
          className="w-80 h-80 top-1/2 left-1/2"
          color="bg-pink-600"
          delay={5}
        />

        <TechPattern />

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full pt-10 sm:pt-0">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span className="text-indigo-400 text-[10px] font-bold uppercase tracking-widest">
                Enrolling for Batch 06
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-5xl mx-auto"
            >
              <span className="text-indigo-500 font-black uppercase tracking-[0.4em] text-[10px] sm:text-xs mb-6 sm:mb-8 block">
                Premier Tech Incubator
              </span>
              <h1 className="text-4xl sm:text-7xl md:text-8xl font-extrabold text-white leading-[1.1] sm:leading-none tracking-tighter mb-8 sm:mb-10">
                BUILD FOR THE <br className="hidden sm:block" />
                <span className="text-shine">GLOBAL MARKET.</span>
              </h1>
              <p className="text-slate-400 text-sm sm:text-xl font-medium leading-relaxed max-w-2xl mx-auto mb-10 sm:mb-12 px-2 sm:px-0">
                We don't just teach code. We build engineers for international
                high-growth companies. Join the elite 1% of the tech workforce.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                <Link to="/admission" className="w-full sm:w-auto">
                  <button className="w-full px-8 sm:px-10 py-4 sm:py-5 bg-indigo-600 text-white font-bold uppercase tracking-widest text-[10px] sm:text-xs rounded-2xl hover:bg-white hover:text-slate-950 transition-all shadow-2xl shadow-indigo-600/20">
                    Join Accelerator
                  </button>
                </Link>
                <button className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-[10px] sm:text-xs rounded-2xl hover:bg-white/10 transition-all backdrop-blur-md">
                  View Pathways
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative SVG lines */}
        <svg
          className="absolute bottom-0 left-0 w-full h-24 text-white z-20"
          preserveAspectRatio="none"
          viewBox="0 0 1440 320"
        >
          <path
            fill="currentColor"
            fillOpacity="1"
            d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,144C672,139,768,181,864,197.3C960,213,1056,203,1152,186.7C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </section>

      {/* --- TRUSTED BY SECTION --- */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-100 overflow-hidden relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8 sm:mb-10">
            Trusted by Global Tech Leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
            {["Google", "Microsoft", "Meta", "Amazon", "OpenAI"].map((logo) => (
              <span
                key={logo}
                className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tighter"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* --- STUDENT FEEDBACK MARQUEE --- */}
      <FeedbackMarquee />

      {/* --- COURSES SECTION: SOPHISTICATED GRID --- */}
      <section id="courses" className="py-24 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-16 sm:mb-24 gap-8">
            <div className="max-w-2xl">
              <span className="text-indigo-600 font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs mb-3 sm:mb-4 block">
                Specialized Tracks
              </span>
              <h2 className="text-4xl sm:text-6xl font-extrabold text-slate-900 leading-none tracking-tighter uppercase italic">
                ENGINEERING <br className="hidden sm:block" />
                PATHWAYS.
              </h2>
            </div>

            {/* Search & Categories */}
            <div className="flex flex-col gap-6 items-center w-full lg:w-auto">
              <div className="relative w-full max-w-xl group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                <input
                  type="text"
                  placeholder="Search specialized domains..."
                  className="w-full h-16 pl-16 pr-6 bg-slate-50 rounded-2xl border border-slate-100 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 transition-all outline-none font-bold text-slate-700"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all",
                      activeCategory === cat
                        ? "bg-slate-900 text-white shadow-xl"
                        : "bg-slate-100 text-slate-500 hover:bg-slate-200",
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {loading ? (
              <div className="col-span-full py-20 text-center">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-slate-400 font-bold tracking-widest uppercase text-[10px]">
                  Loading curriculum...
                </p>
              </div>
            ) : (
              courses
                .filter(
                  (c) =>
                    (activeCategory === "All" ||
                      c.category === activeCategory) &&
                    c.title.toLowerCase().includes(searchTerm.toLowerCase()),
                )
                .map((course, idx) => (
                  <motion.div
                    key={course._id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group relative"
                  >
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-4xl opacity-0 group-hover:opacity-20 transition-opacity blur-lg"></div>
                    <div className="relative bg-white rounded-4xl border border-slate-100 overflow-hidden shadow-sm group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500">
                      <div className="aspect-[16/10] relative overflow-hidden">
                        <img
                          src={
                            course.image ||
                            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2070"
                          }
                          alt={course.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-lg text-[10px] font-bold uppercase tracking-widest text-slate-900 shadow-lg">
                            {course.category || "Featured"}
                          </span>
                        </div>
                      </div>
                      <div className="p-8">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                              <Star
                                key={i}
                                className="w-3 h-3 fill-amber-400 text-amber-400"
                              />
                            ))}
                          </div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {course.duration}
                          </span>
                        </div>
                        <h3 className="text-xl font-extrabold text-slate-900 mb-3 tracking-tight group-hover:text-indigo-600 transition-colors uppercase leading-tight line-clamp-2 min-h-[3rem]">
                          {course.title}
                        </h3>
                        <div className="pt-6 border-t border-slate-50 mt-6 flex gap-4">
                          <Link to={`/course/${course._id}`} className="flex-1">
                            <button className="w-full py-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">
                              Details
                            </button>
                          </Link>
                          <Link
                            to={`/admission?courseId=${course._id}&courseName=${encodeURIComponent(course.title)}`}
                            className="flex-1"
                          >
                            <button className="w-full py-4 bg-slate-900 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-slate-900/10">
                              Apply Now
                            </button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
            )}
          </div>
        </div>
      </section>

      {/* --- FEATURES BENTO BOX SECTION --- */}
      <section className="py-24 sm:py-32 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start lg:items-end mb-16 sm:mb-24">
            <div className="flex-1">
              <span className="text-indigo-600 font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs mb-3 sm:mb-4 block">
                The Stack Edge
              </span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tighter leading-[1.1] sm:leading-none">
                RETHINKING TECH <br className="hidden sm:block" />
                EDUCATION.
              </h2>
            </div>
            <p className="flex-1 text-slate-500 text-base sm:text-lg font-medium leading-relaxed max-w-2xl">
              We've built a platform that mirrors the high-intensity environment
              of top Silicon Valley startups. No fluff, just pure engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Bento Item 1 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-white rounded-4xl sm:rounded-5xl p-8 sm:p-10 border border-slate-200 shadow-sm relative overflow-hidden group"
            >
              <div className="relative z-10 max-w-md">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white mb-6 sm:mb-8 shadow-xl shadow-indigo-200">
                  <Zap className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
                  Rapid Skill Acquisition
                </h3>
                <p className="text-slate-500 text-sm sm:text-base font-medium leading-relaxed">
                  Our curriculum is compressed but deep. Master the entire MERN
                  stack and AI integration in a fraction of the traditional
                  time.
                </p>
              </div>
              <div className="absolute right-[-10%] bottom-[-10%] w-48 h-48 sm:w-64 sm:h-64 bg-slate-50 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
              <Sparkles className="absolute right-6 bottom-6 sm:right-10 sm:bottom-10 w-16 h-16 sm:w-24 sm:h-24 text-indigo-50/50 group-hover:text-indigo-100 transition-colors" />
            </motion.div>

            {/* Bento Item 2 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-slate-900 rounded-4xl sm:rounded-5xl p-8 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-6 sm:mb-8">
                <Shield className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-4 tracking-tight">
                Elite Mentorship
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
                Learn directly from CTOs and Lead Engineers with 10+ years of
                experience in the global market.
              </p>
              <div className="mt-8 sm:mt-10 flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-slate-900 bg-slate-800"
                  >
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 50}`}
                      alt="avatar"
                    />
                  </div>
                ))}
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white text-[9px] sm:text-[10px] font-bold">
                  +12
                </div>
              </div>
            </motion.div>

            {/* Bento Item 3 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-indigo-600 rounded-4xl sm:rounded-5xl p-8 sm:p-10 border border-indigo-700 shadow-2xl relative overflow-hidden group"
            >
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-4 tracking-tight">
                Global Networking
              </h3>
              <p className="text-white/80 text-xs sm:text-sm font-medium leading-relaxed">
                We connect you with hiring managers at companies across Europe,
                USA, and UAE.
              </p>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.2),transparent)]"></div>
              <Globe className="absolute right-[-15px] bottom-[-15px] sm:right-[-20px] sm:bottom-[-20px] w-24 h-24 sm:w-32 sm:h-32 text-white/10 group-hover:rotate-12 transition-transform duration-1000" />
            </motion.div>

            {/* Bento Item 4 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-white rounded-4xl sm:rounded-5xl p-8 sm:p-10 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-8 sm:gap-10"
            >
              <div className="flex-1">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
                  Job-Ready Portfolio
                </h3>
                <p className="text-slate-500 font-medium leading-relaxed text-xs sm:text-sm">
                  Graduates leave with 5+ production-grade projects that prove
                  their ability to build complex, scalable systems.
                </p>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-3 sm:gap-4 w-full sm:w-auto mt-4 sm:mt-0">
                {/* Box 1: Architecture */}
                <div className="aspect-square bg-indigo-50 rounded-2xl sm:rounded-3xl border border-indigo-100 p-4 flex flex-col items-center justify-center overflow-hidden relative group/item">
                  <Layers className="w-8 h-8 text-indigo-600 mb-2 group-hover/item:scale-110 transition-transform" />
                  <span className="text-[8px] font-bold text-indigo-400 uppercase tracking-widest text-center">
                    Cloud Arch
                  </span>
                  <div className="absolute top-1 left-1 flex gap-0.5">
                    <div className="w-1 h-1 rounded-full bg-indigo-200"></div>
                    <div className="w-1 h-1 rounded-full bg-indigo-200"></div>
                  </div>
                </div>
                {/* Box 2: UI/UX */}
                <div className="aspect-square bg-purple-50 rounded-2xl sm:rounded-3xl border border-purple-100 p-4 flex flex-col items-center justify-center overflow-hidden relative group/item">
                  <Palette className="w-8 h-8 text-purple-600 mb-2 group-hover/item:rotate-12 transition-transform" />
                  <span className="text-[8px] font-bold text-purple-400 uppercase tracking-widest text-center">
                    Design Ops
                  </span>
                  <div className="absolute top-1 right-2 w-2 h-2 rounded-full border border-purple-200"></div>
                </div>
                {/* Box 3: Data */}
                <div className="aspect-square bg-emerald-50 rounded-2xl sm:rounded-3xl border border-emerald-100 p-4 flex flex-col items-center justify-center overflow-hidden relative group/item">
                  <motion.div
                    animate={{ height: ["40%", "60%", "40%"] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-2 right-2 w-8 bg-emerald-200/50 rounded-t-lg"
                  ></motion.div>
                  <Activity className="w-8 h-8 text-emerald-600 mb-2 group-hover/item:translate-y-[-2px] transition-transform" />
                  <span className="text-[8px] font-bold text-emerald-400 uppercase tracking-widest text-center">
                    Real-Time
                  </span>
                </div>
                {/* Box 4: AI/Speed */}
                <div className="aspect-square bg-amber-50 rounded-2xl sm:rounded-3xl border border-amber-100 p-4 flex flex-col items-center justify-center overflow-hidden relative group/item">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 border-2 border-dashed border-amber-200/50 rounded-full scale-75 opacity-50"
                  ></motion.div>
                  <Cpu className="w-8 h-8 text-amber-600 mb-2 z-10" />
                  <span className="text-[8px] font-bold text-amber-400 uppercase tracking-widest text-center z-10">
                    AI Engines
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- ELITE FACULTY SECTION: PROFESSIONAL PORTFOLIO --- */}
      <section className="py-24 sm:py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-indigo-600 font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">
              Meet the Architects
            </span>
            <h2 className="text-4xl sm:text-6xl font-extrabold text-slate-900 leading-none tracking-tighter mb-8 italic">
              OUR ELITE{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                FACULTY.
              </span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-medium leading-relaxed">
              Crafting the next generation of engineers with guidance from
              world-class industry leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 max-w-5xl mx-auto">
            {[
              {
                name: "Khadija Rehan",
                role: "Full Stack Developer Expert",
                bio: "Specializing in scalable MERN applications and enterprise-grade system architecture with a focus on performance and clean code.",
                image: "/khatja.jpeg",
                linkedin:
                  "https://www.linkedin.com/in/khadija-rehan-182553373/",
                portfolio: "https://khadijarehan.netlify.app/",
                skills: ["Architecture", "MERN", "Advanced JS"],
                bg: "bg-indigo-50/30",
              },
              {
                name: "M Asad Ullah",
                role: "Full Stack Dev & SEO Strategist",
                bio: "An expert at the intersection of technical engineering and digital growth, ensuring products are not just fast, but also visible globally.",
                image: "/aaaaaaad.jpeg",
                linkedin: "https://www.linkedin.com/in/asad-ali-05207539b",
                portfolio: "https://devasad.stackfellows.com",
                skills: ["MERN", "SEO", "Cloud Growth"],
                bg: "bg-slate-50/50",
              },
            ].map((mentor, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group relative"
              >
                <div className="absolute -inset-4 bg-slate-50/50 rounded-[3rem] scale-95 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-700 -z-10"></div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
                  {/* Image Card */}
                  <div className="lg:col-span-2 relative">
                    <div
                      className="aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-slate-200"
                      style={{ aspectRatio: "4/5" }}
                    >
                      <img
                        src={mentor.image}
                        alt={mentor.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                      />
                    </div>
                    {/* Social Links Panel */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      <a
                        href={mentor.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <button className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center text-slate-900 shadow-xl hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-110">
                          <Linkedin className="w-4 h-4" />
                        </button>
                      </a>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="lg:col-span-3">
                    <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-3">
                      {mentor.role}
                    </p>
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 tracking-tighter">
                      {mentor.name}
                    </h3>
                    <p className="text-slate-500 text-sm sm:text-base font-medium leading-relaxed mb-6 italic">
                      "{mentor.bio}"
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {mentor.skills.map((skill, si) => (
                        <span
                          key={si}
                          className="px-4 py-2 bg-slate-50 text-[10px] font-bold text-slate-600 uppercase tracking-widest rounded-lg border border-slate-100 group-hover:bg-white group-hover:border-indigo-100 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <a
                      href={mentor.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button className="px-6 py-3 bg-slate-950 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-indigo-600 transition-all flex items-center gap-3">
                        View Portfolio <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- STUDENT REVIEWS SECTION: DYNAMIC CAROUSEL --- */}
      {reviews.length > 0 && (
        <section className="py-24 sm:py-32 bg-slate-950 relative overflow-hidden">
          <div className="mesh-bg absolute inset-0 opacity-20 pointer-events-none"></div>
          <div className="noise absolute inset-0 opacity-10 pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1 text-center lg:text-left">
                <span className="text-indigo-400 font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">
                  Student Stories
                </span>
                <h2 className="text-4xl sm:text-6xl font-extrabold text-white leading-none tracking-tighter mb-8">
                  THE IMPACT OF <br />
                  <span className="text-shine">STACK FELLOWS.</span>
                </h2>
                <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-xl mb-10">
                  Hear from the students who have transformed their lives and
                  careers through our specialized tech tracks.
                </p>

                <button
                  onClick={() => setIsReviewModalOpen(true)}
                  className="px-8 py-4 bg-indigo-600 text-white font-bold uppercase tracking-widest text-[10px] rounded-2xl hover:bg-white hover:text-slate-950 transition-all shadow-xl shadow-indigo-600/20 mb-10 group"
                >
                  Share Your Story{" "}
                  <ArrowRight className="inline-block w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>

                <div className="flex gap-4 justify-center lg:justify-start">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="w-12 h-12 rounded-full border-4 border-slate-900 bg-slate-800 flex items-center justify-center overflow-hidden"
                      >
                        <img
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 100}`}
                          alt="avatar"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className="w-3 h-3 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <p className="text-[10px] font-bold text-white uppercase tracking-widest mt-1">
                      4.9/5 Student Satisfaction
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex-1 w-full relative">
                <div className="relative h-[400px] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={reviewIndex}
                      initial={{ opacity: 0, x: 50, scale: 0.9 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -50, scale: 0.9 }}
                      transition={{ duration: 0.6, ease: "anticipate" }}
                      className="w-full max-w-xl bg-white/5 backdrop-blur-3xl p-6 sm:p-12 rounded-3xl sm:rounded-[3.5rem] border border-white/10 shadow-2xl relative overflow-hidden group"
                    >
                      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 opacity-10 blur-3xl group-hover:opacity-20 transition-opacity"></div>

                      <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-8">
                          <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center overflow-hidden border border-white/20">
                            <img
                              src={
                                reviews[reviewIndex].profileImage ||
                                `https://api.dicebear.com/7.x/avataaars/svg?seed=${reviews[reviewIndex].studentName}`
                              }
                              alt={reviews[reviewIndex].studentName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                              {reviews[reviewIndex].studentName}
                            </h4>
                            <p className="text-indigo-400 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                              {reviews[reviewIndex].courseName}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-1 mb-6">
                          {Array.from({
                            length: reviews[reviewIndex].rating,
                          }).map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>

                        <p className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed italic mb-8">
                          "{reviews[reviewIndex].content}"
                        </p>

                        <div className="flex items-center justify-between pt-8 border-t border-white/5">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                            Alumni Review
                          </span>
                          <div className="flex gap-4">
                            <button
                              onClick={() =>
                                setReviewIndex(
                                  (prev) =>
                                    (prev - 1 + reviews.length) %
                                    reviews.length,
                                )
                              }
                              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all active:scale-95"
                            >
                              <ArrowRight className="w-4 h-4 rotate-180" />
                            </button>
                            <button
                              onClick={() =>
                                setReviewIndex(
                                  (prev) => (prev + 1) % reviews.length,
                                )
                              }
                              className="w-10 h-10 rounded-full bg-white text-slate-950 flex items-center justify-center hover:scale-110 transition-all active:scale-95 shadow-xl shadow-white/10"
                            >
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Background decorative dots */}
                  <div className="absolute -z-10 w-full h-full grid grid-cols-6 grid-rows-6 opacity-20 pointer-events-none">
                    {Array.from({ length: 36 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-1 h-1 bg-white rounded-full place-self-center"
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* --- PROBLEM SOLUTION SECTION --- */}
      <ProblemSolution />

      {/* --- VIDEO REVIEW SECTION --- */}
      <VideoReviewSection />

      {/* --- CERTIFICATE VERIFICATION SECTION --- */}
      <section className="py-20 bg-indigo-50 border-y border-indigo-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="bg-white rounded-[3rem] p-8 sm:p-16 shadow-2xl border border-indigo-100 flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <span className="text-indigo-600 font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Credential Verify</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tighter mb-6 italic uppercase">
                VERIFY YOUR <br />
                <span className="text-indigo-600">CERTIFICATION.</span>
              </h2>
              <p className="text-slate-500 font-medium text-sm sm:text-base mb-8 max-w-md">
                Enter your unique Certificate ID provided by Stack Fellows to verify your credentials and view your academic achievements.
              </p>
            </div>
            <div className="flex-1 w-full max-w-md">
              <form onSubmit={handleVerify} className="space-y-4">
                <div className="relative group">
                  <Award className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400 group-focus-within:text-indigo-600 transition-colors" />
                  <input
                    type="text"
                    placeholder="SF-CERT-XXX-XXXXXX"
                    value={verifyId}
                    onChange={(e) => setVerifyId(e.target.value)}
                    className="w-full h-16 pl-16 pr-6 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 transition-all outline-none font-bold text-slate-800 tracking-wider"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={verifying}
                  className="w-full h-16 bg-slate-900 text-white font-black uppercase tracking-[0.3em] text-xs rounded-2xl hover:bg-indigo-600 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-slate-900/10 disabled:opacity-50"
                  id="verify_btn"
                >
                  {verifying ? "Verifying..." : "Verify Now"}
                </button>
              </form>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-200/20 blur-[100px] rounded-full"></div>
      </section>

      {/* --- VERIFICATION MODAL --- */}
      <AnimatePresence>
        {showVerifyModal && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowVerifyModal(false)}
              className="absolute inset-0 bg-slate-900/90 backdrop-blur-md"
            ></motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[3.5rem] overflow-hidden shadow-2xl"
            >
              {/* Header */}
              <div className="bg-slate-950 px-10 py-8 relative">
                <div className="absolute inset-0 opacity-10 mesh-bg"></div>
                <div className="relative z-10 flex justify-between items-center">
                  <div>
                    <h3 className="text-white font-black italic tracking-widest text-xl">STACK FELLOWS</h3>
                    <p className="text-indigo-400 text-[10px] font-bold tracking-[0.2em] uppercase">Verification Portal</p>
                  </div>
                  <button onClick={() => setShowVerifyModal(false)} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {verifyError ? (
                <div className="p-12 text-center">
                  <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-100">
                    <X className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-2 uppercase tracking-tight">Verification Failed</h4>
                  <p className="text-slate-500 font-medium mb-8">{verifyError}</p>
                  <button onClick={() => setShowVerifyModal(false)} className="px-8 py-4 bg-slate-900 text-white rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-indigo-600 transition-colors">
                    Try Again
                  </button>
                </div>
              ) : verifyResult && (
                <div className="p-8 sm:p-12">
                  <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start mb-10">
                    <div className="w-28 h-28 rounded-3xl overflow-hidden border-4 border-indigo-600 shadow-2xl rotate-3">
                      <img src={verifyResult.picture} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="text-center sm:text-left pt-2 font-serif">
                       <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                          <Shield className="w-4 h-4 text-emerald-600" />
                          <span className="text-emerald-700 font-medium uppercase text-[9px] tracking-[0.2em]">Official Government Verified Record</span>
                       </div>
                       <h4 className="text-2xl font-semibold text-slate-900 tracking-tight mb-1 uppercase">{verifyResult.studentName}</h4>
                       <p className="text-slate-500 font-medium text-xs tracking-wider">{verifyResult.courseId?.title || verifyResult.courseSelection}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-10 font-serif">
                    <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
                      <p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest mb-1">Batch Name</p>
                      <p className="text-sm font-semibold text-slate-900">{verifyResult.batchName || 'N/A'}</p>
                    </div>
                    <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
                      <p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest mb-1">Credential ID</p>
                      <p className="text-sm font-medium text-indigo-600 font-mono">{verifyResult.certificateId}</p>
                    </div>
                    <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
                      <p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest mb-1">Issue Date</p>
                      <p className="text-sm font-semibold text-slate-900">{verifyResult.completionDate || 'N/A'}</p>
                    </div>
                    <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
                      <p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest mb-1">Verification Status</p>
                      <div className="flex items-center gap-1.5 pt-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter">Official Record Verified</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 font-serif">
                    {verifyResult.certificateImage ? (
                      <a 
                        href={verifyResult.certificateImage} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1"
                      >
                        <button className="w-full py-4 bg-slate-900 text-white rounded-xl font-medium uppercase tracking-[0.2em] text-[10px] hover:bg-indigo-600 transition-all shadow-xl shadow-slate-900/10 flex items-center justify-center gap-2">
                           <Award className="w-4 h-4" /> View & Download Certificate
                        </button>
                      </a>
                    ) : (
                      <button disabled className="flex-1 py-4 bg-slate-200 text-slate-400 rounded-xl font-medium uppercase tracking-[0.2em] text-[10px] cursor-not-allowed flex items-center justify-center gap-2">
                         <Award className="w-4 h-4" /> Certificate Not Issued Yet
                      </button>
                    )}
                    <button onClick={() => setShowVerifyModal(false)} className="flex-1 py-4 bg-white text-slate-600 rounded-xl font-medium uppercase tracking-[0.2em] text-[10px] hover:bg-slate-50 transition-all border border-slate-200">
                       Close Details
                    </button>
                  </div>
                </div>
              )}
              
              {/* Footer Stamp */}
              <div className="text-center pb-8 opacity-30">
                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.5em]">Digitally Signed & Secured by Stack Fellows Labs</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />

      {/* --- REVIEW SUBMISSION MODAL --- */}
      <AnimatePresence>
        {isReviewModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !reviewSubmitting && setIsReviewModalOpen(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            ></motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[3rem] p-10 sm:p-12 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-600 to-purple-600"></div>

              {reviewSuccess ? (
                <div className="text-center py-10">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    Review Received!
                  </h3>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    Thank you for sharing your journey. Our team will review and
                    feature it shortly!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold text-slate-900 tracking-tight italic">
                      SHARE YOUR <span className="text-indigo-600">VOICE.</span>
                    </h3>
                    <button
                      type="button"
                      onClick={() => setIsReviewModalOpen(false)}
                      className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                    >
                      <X className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                          Full Name
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="John Doe"
                          className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all"
                          value={reviewForm.guestName}
                          onChange={(e) =>
                            setReviewForm((prev) => ({
                              ...prev,
                              guestName: e.target.value,
                            }))
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                          Course Taken
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. MERN Stack"
                          className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all"
                          value={reviewForm.courseName}
                          onChange={(e) =>
                            setReviewForm((prev) => ({
                              ...prev,
                              courseName: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                        Your Story
                      </label>
                      <textarea
                        required
                        placeholder="Tell us about your experience..."
                        className="w-full min-h-[120px] px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all resize-none"
                        value={reviewForm.content}
                        onChange={(e) =>
                          setReviewForm((prev) => ({
                            ...prev,
                            content: e.target.value,
                          }))
                        }
                      ></textarea>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                        Rating
                      </label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() =>
                              setReviewForm((prev) => ({
                                ...prev,
                                rating: star,
                              }))
                            }
                            className="transition-transform active:scale-90"
                          >
                            <Star
                              className={`w-8 h-8 ${star <= reviewForm.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={reviewSubmitting}
                    className="w-full py-4 bg-slate-900 text-white font-bold uppercase tracking-widest text-[10px] rounded-2xl hover:bg-indigo-600 transition-all shadow-xl shadow-slate-900/10 flex items-center justify-center gap-2"
                  >
                    {reviewSubmitting ? (
                      "Submitting..."
                    ) : (
                      <>
                        Post Testimonial <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <ReviewVideoPopup />
    </div>
  );
};

export default Home;
