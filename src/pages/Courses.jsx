import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, Clock, ArrowRight, Play, BookOpen, Layers, Target, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../utils/api';
import { cn } from '../utils/cn';

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Web Development', 'App Development', 'Design', 'Marketing', 'AI & Data'];

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                setLoading(true);
                const response = await api.get('/courses');
                setCourses(response.data);
            } catch (error) {
                console.error('Error fetching courses:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
        window.scrollTo(0, 0);
    }, []);

    const filteredCourses = courses.filter(c =>
        (activeCategory === 'All' || c.category === activeCategory) &&
        (c.title.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* --- PREMIUM HERO SECTION --- */}
            <section className="relative pt-32 pb-24 sm:pt-56 sm:pb-40 mesh-bg overflow-hidden">
                <div className="noise absolute inset-0 opacity-10"></div>

                {/* Decorative Glowing Orbs */}
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>

                {/* Floating Elements (Parallax) */}
                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-40 left-[10%] hidden lg:block opacity-20"
                >
                    <BookOpen className="w-20 h-20 text-indigo-400" />
                </motion.div>
                <motion.div
                    animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-40 right-[15%] hidden lg:block opacity-20"
                >
                    <Target className="w-24 h-24 text-purple-400" />
                </motion.div>
                <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-60 right-[10%] hidden lg:block opacity-10"
                >
                    <Layers className="w-32 h-32 text-pink-400" />
                </motion.div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="flex flex-col items-center text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl mb-12 shadow-2xl"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                            </span>
                            <span className="text-white/80 text-[10px] font-bold uppercase tracking-[0.3em] font-sans">Curriculum 2026 Edition</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="text-5xl sm:text-7xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-8 uppercase"
                        >
                            BEYOND THE<br />
                            <span className="text-shine">LIMITS.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-16 font-medium leading-relaxed"
                        >
                            Master the most in-demand technologies with our globally recognized curriculum. Engineered for the next generation of tech leaders.
                        </motion.p>

                        {/* Premium Search Command Palette */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="relative w-full max-w-2xl group"
                        >
                            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl opacity-20 group-focus-within:opacity-100 blur-xl transition-all duration-500"></div>
                            <div className="relative">
                                <Search className="absolute left-7 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-500 group-focus-within:text-white transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Search your future domain..."
                                    className="w-full h-18 sm:h-22 pl-18 pr-8 bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-3xl text-white placeholder:text-slate-600 focus:outline-none transition-all font-bold text-xl shadow-2xl"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-2">
                                    <kbd className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] text-slate-500 font-bold uppercase tracking-widest">CMD</kbd>
                                    <kbd className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] text-slate-500 font-bold uppercase tracking-widest">K</kbd>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- CONTENT SECTION --- */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    {/* Filters */}
                    <div className="flex flex-wrap justify-center gap-2 mb-16">
                        {categories.map((cat, idx) => (
                            <motion.button
                                key={cat}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05 }}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all",
                                    activeCategory === cat
                                        ? "bg-slate-900 text-white shadow-xl"
                                        : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                                )}
                            >
                                {cat}
                            </motion.button>
                        ))}
                    </div>

                    {/* Results Count */}
                    <div className="mb-10 flex items-center justify-between">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                            Found {filteredCourses.length} specialization{filteredCourses.length !== 1 ? 's' : ''}
                        </p>
                    </div>

                    {/* Course Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {loading ? (
                            <div className="col-span-full py-20 text-center">
                                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                <p className="text-slate-400 font-bold tracking-widest uppercase text-[10px]">Assembling catalog...</p>
                            </div>
                        ) : filteredCourses.length === 0 ? (
                            <div className="col-span-full py-32 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                                <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-slate-900 mb-2">No programs found</h3>
                                <p className="text-slate-500 max-w-xs mx-auto">We couldn't find any courses matching "{searchTerm}". Try adjusting your search or filters.</p>
                            </div>
                        ) : (
                            filteredCourses.map((course, idx) => (
                                <motion.div
                                    key={course._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group relative"
                                >
                                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-[2.5rem] opacity-0 group-hover:opacity-20 transition-opacity blur-lg"></div>
                                    <div className="relative bg-white rounded-4xl border border-slate-100 overflow-hidden shadow-sm group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500">
                                        <div className="aspect-[16/10] relative overflow-hidden">
                                            <img
                                                src={course.image || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2070'}
                                                alt={course.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                            />
                                            <div className="absolute top-4 left-4">
                                                <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-lg text-[10px] font-bold uppercase tracking-widest text-slate-900 shadow-lg">
                                                    {course.category || 'Featured'}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-8">
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="flex gap-1">
                                                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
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
                                                    <button className="w-full py-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">Details</button>
                                                </Link>
                                                <Link to={`/admission?courseId=${course._id}&courseName=${encodeURIComponent(course.title)}`} className="flex-1">
                                                    <button className="w-full py-4 bg-slate-900 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-slate-900/10">Apply Now</button>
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

            <Footer />
        </div>
    );
};

export default Courses;
