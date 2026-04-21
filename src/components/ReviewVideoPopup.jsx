import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, ShieldCheck } from 'lucide-react';

const ReviewVideoPopup = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 4000);
        return () => clearTimeout(timer);
    }, []);

    const closePopup = () => setIsVisible(false);

    return (
        <AnimatePresence>
            {isVisible && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-md"
                    style={{ padding: '16px' }}
                    onClick={closePopup}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 30 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full bg-[#0f172a] border border-white/10 shadow-2xl overflow-hidden"
                        style={{
                            maxWidth: '420px',
                            borderRadius: '24px',
                        }}
                    >
                        {/* Top accent line */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-600 z-20" />

                        {/* Close Button */}
                        <button
                            onClick={closePopup}
                            className="absolute top-3 right-3 z-30 w-8 h-8 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"
                        >
                            <X className="w-4 h-4" />
                        </button>

                        {/* Video — compact 16/9 */}
                        <div className="relative w-full bg-black" style={{ aspectRatio: '16/9' }}>
                            <video
                                src="/review.mp4"
                                className="absolute inset-0 w-full h-full object-cover"
                                autoPlay
                                muted
                                loop
                                playsInline
                                controls
                            />
                            {/* Bottom fade */}
                            <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#0f172a] to-transparent pointer-events-none z-10" />
                        </div>

                        {/* Bottom Content */}
                        <div className="px-5 pt-4 pb-5">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-3">
                                <ShieldCheck className="w-3 h-3 text-indigo-400" />
                                <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest">Verified Student Review</span>
                            </div>

                            <h2 className="text-base font-extrabold text-white tracking-tight leading-snug mb-1">
                                Real Stories, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Real Success.</span>
                            </h2>
                            <p className="text-slate-500 text-xs leading-relaxed mb-4">
                                See how Stack Fellows students are landing real tech jobs.
                            </p>

                            {/* Buttons */}
                            <div className="flex gap-2">
                                <button
                                    onClick={closePopup}
                                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-1.5"
                                >
                                    <Play className="w-3.5 h-3.5 fill-current" /> Watch
                                </button>
                                <button
                                    onClick={closePopup}
                                    className="flex-1 py-3 bg-white/5 border border-white/10 text-slate-400 hover:text-white font-bold text-[10px] uppercase tracking-widest rounded-xl transition-all"
                                >
                                    Dismiss
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ReviewVideoPopup;
