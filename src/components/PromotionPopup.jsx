import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Rocket, ArrowRight, Clock, Users, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const PromotionPopup = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [courseData, setCourseData] = useState(null);
    const [loading, setLoading] = useState(true);

    const COURSE_ID = '69ac5d6a5b784a17315886a3';

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await api.get(`/courses/${COURSE_ID}`);
                setCourseData(response.data);
            } catch (error) {
                console.error('Error fetching course for popup:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();

        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 2000); // Show popup after 2 seconds

        return () => clearTimeout(timer);
    }, []);

    const closePopup = () => setIsVisible(false);

    if (loading && isVisible) return null;

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 30 }}
                        className="relative max-w-[95%] sm:max-w-xl w-full bg-[#0a0a0c] rounded-3xl sm:rounded-[3rem] overflow-hidden shadow-[0_32px_120px_-15px_rgba(147,51,234,0.4)] border border-white/10"
                    >
                        {/* Status Bar */}
                        <div className="absolute top-0 left-0 w-full h-1.5 bg-linear-to-r from-purple-600 via-pink-500 to-purple-600 z-30" />

                        {/* Close Button */}
                        <button
                            onClick={closePopup}
                            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-40 p-2 sm:p-2.5 rounded-full bg-black/60 text-white hover:bg-white/20 transition-all backdrop-blur-xl border border-white/10"
                        >
                            <X className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>

                        {/* Banner Section */}
                        <div className="relative h-48 sm:h-64 md:h-72 overflow-hidden">
                            <div className="absolute inset-0 bg-linear-to-b from-transparent via-gray-900/40 to-[#0a0a0c] z-10" />
                            <img
                                src="/assets/images/antigravity_ad.png"
                                alt="FSWD With AI Antigravity"
                                className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000"
                            />

                            {/* Tags Overlay */}
                            <div className="absolute top-4 left-4 sm:top-8 sm:left-8 z-20 flex flex-col gap-2 sm:gap-3">
                                <motion.div
                                    animate={{ x: [-2, 2, -2] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="bg-purple-600 text-white px-3 py-1 sm:px-4 sm:py-1.5 rounded-lg font-bold text-[8px] sm:text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-lg w-fit"
                                >
                                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full animate-pulse" /> Live Now
                                </motion.div>
                                <div className="bg-[#C9A227] text-white px-3 py-1.5 sm:px-5 sm:py-2 rounded-lg sm:rounded-xl font-black text-[10px] sm:text-xs uppercase tracking-tighter shadow-2xl border border-white/20 w-fit">
                                    🏆 Limited Time FREE
                                </div>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="px-6 sm:px-10 pb-6 sm:pb-10 pt-2 text-center relative z-20">
                            <div className="flex justify-center gap-4 mb-4 sm:mb-6">
                                <div className="flex items-center gap-1.5 sm:gap-2 text-purple-400 text-[8px] sm:text-[10px] font-bold uppercase tracking-widest">
                                    <Clock className="w-3 sm:h-3.5 sm:w-3.5" /> {courseData?.duration || '6 Months'}
                                </div>
                                <div className="flex items-center gap-1.5 sm:gap-2 text-pink-400 text-[8px] sm:text-[10px] font-bold uppercase tracking-widest">
                                    <Users className="w-3 sm:h-3.5 sm:w-3.5" /> Limited Seats
                                </div>
                            </div>

                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 font-serif leading-tight">
                                Master <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-500">Antigravity AI</span> <br className="hidden sm:block" />
                                in Web Development
                            </h2>

                            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 sm:mb-8 max-w-md mx-auto">
                                Skip the ordinary. Join the elite league of developers using AI-driven workflows to build the future 10x faster.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                <Link to={`/course/${COURSE_ID}`} onClick={closePopup}>
                                    <button className="w-full py-3 sm:py-4 px-4 sm:px-6 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl sm:rounded-2xl border border-white/10 transition-all flex items-center justify-center gap-2 text-[10px] sm:text-xs uppercase tracking-widest group">
                                        <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" /> View Details
                                    </button>
                                </Link>
                                <Link to="/admission" onClick={closePopup}>
                                    <button className="w-full py-3 sm:py-4 px-4 sm:px-6 bg-linear-to-r from-purple-600 to-pink-500 text-white font-bold rounded-xl sm:rounded-2xl shadow-xl shadow-purple-600/30 hover:shadow-purple-600/50 transition-all flex items-center justify-center gap-2 text-[10px] sm:text-xs uppercase tracking-widest hover:-translate-y-1">
                                        Join Free <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    </button>
                                </Link>
                            </div>

                            <button
                                onClick={closePopup}
                                className="mt-4 sm:mt-6 text-gray-500 hover:text-white text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.2em] transition-colors"
                            >
                                Dismiss Advertisement
                            </button>
                        </div>

                        {/* Background Glows */}
                        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-purple-600/30 rounded-full blur-[120px] z-0 pointer-events-none" />
                        <div className="absolute -top-32 -right-32 w-80 h-80 bg-pink-600/20 rounded-full blur-[120px] z-0 pointer-events-none" />
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default PromotionPopup;
