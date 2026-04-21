import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight, Layout, ShieldCheck, UserCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Courses', path: '/courses' },
        { name: 'Admission', path: '/admission' },
        { name: 'Contact', path: '/contact' },
    ];

    const isHome = location.pathname === '/';

    return (
        <div className="fixed w-full z-[100] px-2 sm:px-8 py-4 sm:py-6 transition-all duration-500 flex justify-center pointer-events-none">
            <nav className={cn(
                "w-full max-w-7xl px-3 sm:px-6 py-2 rounded-xl sm:rounded-3xl transition-all duration-500 flex justify-between items-center pointer-events-auto border",
                scrolled
                    ? "bg-white/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-slate-100 py-3"
                    : isHome 
                        ? "bg-white/5 backdrop-blur-md border-white/10 py-4"
                        : "bg-white/80 backdrop-blur-xl border-slate-100 py-4 shadow-sm"
            )}>
                <Link to="/" className="flex items-center gap-2 sm:gap-3 group flex-shrink-0">
                    <div className="bg-white p-1 sm:p-2 rounded-lg sm:rounded-xl shadow-lg group-hover:scale-105 transition-transform">
                        <img
                            src="/stack-svg.png"
                            alt="Stack Fellows Logo"
                            className="h-4 sm:h-8 w-auto px-1"
                        />
                    </div>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-4 lg:gap-8">
                    <div className="flex items-center gap-2 lg:gap-4 px-4 py-1.5 rounded-full bg-slate-900/5 dark:bg-white/5 border border-slate-900/5 dark:border-white/5">
                        {navLinks.map((link) => {
                            const isHash = link.path.includes('#');
                            const isActive = location.pathname === link.path || (isHome && isHash && location.hash === link.path.split('#')[1]);
                            
                            const handleClick = (e) => {
                                if (isHash) {
                                    e.preventDefault();
                                    const hash = link.path.split('#')[1];
                                    if (location.pathname !== '/') {
                                        window.location.href = '/#' + hash;
                                    } else {
                                        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
                                    }
                                }
                            };
                            return (
                                <Link
                                    key={link.name}
                                    to={isHash ? '/' : link.path}
                                    onClick={handleClick}
                                    className={cn(
                                        "text-[10px] lg:text-[11px] font-bold uppercase tracking-widest transition-all duration-300 px-3 py-1.5 rounded-full relative",
                                        isActive 
                                            ? "text-indigo-600 bg-white shadow-sm"
                                            : scrolled || !isHome ? "text-slate-600 hover:text-slate-900" : "text-white/70 hover:text-white"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-2">
                        <Link to="/login?role=student">
                            <motion.button
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className={cn(
                                    "px-4 py-2 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all flex items-center gap-2",
                                    scrolled || !isHome
                                        ? "text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200"
                                        : "text-white bg-white/10 hover:bg-white/20 border border-white/20"
                                )}
                            >
                                <UserCircle className="w-3.5 h-3.5" /> Portal
                            </motion.button>
                        </Link>
                        <Link to="/login?role=admin">
                            <motion.button
                                whileHover={{ y: -2, boxShadow: "0 15px 30px -10px rgba(79, 70, 229, 0.4)" }}
                                whileTap={{ scale: 0.98 }}
                                className="bg-slate-950 text-white px-5 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest shadow-xl shadow-slate-900/10 flex items-center gap-2 hover:bg-indigo-600 transition-all border border-slate-800"
                            >
                                <ShieldCheck className="w-3.5 h-3.5" /> Admin
                            </motion.button>
                        </Link>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button
                    className={cn(
                        "md:hidden p-2 rounded-xl transition-all", 
                        scrolled || !isHome ? "text-slate-900 bg-slate-50" : "text-white bg-white/10"
                    )}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        className="absolute top-24 left-4 right-4 md:hidden bg-white rounded-3xl shadow-3xl overflow-hidden border border-slate-100 p-6 z-[101] pointer-events-auto"
                    >
                        <div className="flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className="px-6 py-4 rounded-2xl hover:bg-slate-50 text-slate-900 font-bold uppercase tracking-[0.2em] text-xs flex justify-between items-center group transition-all"
                                >
                                    {link.name}
                                    <ChevronRight className="w-4 h-4 text-indigo-600 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            ))}
                            <div className="flex flex-col gap-3 mt-4 pt-6 border-t border-slate-100">
                                <Link to="/login?role=student" onClick={() => setIsOpen(false)}>
                                    <button className="w-full bg-slate-50 text-slate-900 border border-slate-200 py-4 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3">
                                        <UserCircle className="w-4 h-4" /> Student Portal
                                    </button>
                                </Link>
                                <Link to="/login?role=admin" onClick={() => setIsOpen(false)}>
                                    <button className="w-full bg-slate-950 text-white py-4 rounded-2xl font-bold uppercase tracking-widest text-xs shadow-xl shadow-slate-900/20 flex items-center justify-center gap-3">
                                        <ShieldCheck className="w-4 h-4" /> Admin Access
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Navbar;
