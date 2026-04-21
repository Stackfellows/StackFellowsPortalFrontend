import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Globe, Briefcase, Facebook, Instagram, MapPin, Phone, Github, ArrowUpRight } from 'lucide-react';

const Footer = () => {
    const socialLinks = [
        { Icon: Instagram, link: "https://www.instagram.com/stackfellows_grow_it/", label: 'Instagram' },
        { Icon: Facebook, link: "https://web.facebook.com/profile.php?id=61578054973191", label: 'Facebook' },
        { Icon: Github, link: "https://github.com/Stackfellows", label: 'Github' },
        { Icon: Mail, link: "mailto:info@stackfellows.com", label: 'Email' }
    ];

    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Admission', path: '/admission' },
        { name: 'Student Portal', path: '/login' },
        { name: 'Contact', path: '/contact' }
    ];

    const services = [
        { name: 'Full Stack Development', path: '/#courses' },
        { name: 'AI & Data Science', path: '/#courses' },
        { name: 'UI/UX Design', path: '/#courses' },
        { name: 'Digital Marketing', path: '/#courses' }
    ];

    return (
        <footer className="bg-slate-950 text-slate-400 pt-32 pb-12 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-indigo-950/20 to-transparent pointer-events-none"></div>
            
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 sm:gap-16 lg:gap-8 mb-16 sm:mb-24">
                    
                    {/* Brand Info */}
                    <div className="sm:col-span-2 lg:col-span-4 space-y-6 sm:space-y-8">
                        <Link to="/" className="inline-block">
                            <div className="bg-white p-2 rounded-xl sm:rounded-2xl shadow-xl shadow-white/5">
                                <img
                                    src="/stack-svg.png"
                                    alt="Stack Fellows"
                                    className="h-6 sm:h-8 w-auto"
                                />
                            </div>
                        </Link>
                        <p className="text-base sm:text-lg font-medium leading-relaxed max-w-xs text-slate-300">
                            Forging the future of tech through high-intensity mentorship and engineering excellence.
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map(({ Icon, link, label }, i) => (
                                <a
                                    key={i}
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all hover:-translate-y-1"
                                >
                                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.3em] mb-6 sm:mb-8">Navigation</h4>
                        <ul className="space-y-3 sm:space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="hover:text-white transition-colors text-xs sm:text-sm font-semibold flex items-center gap-2 group">
                                        {link.name}
                                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Expertise */}
                    <div className="lg:col-span-3">
                        <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.3em] mb-6 sm:mb-8">Our Expertise</h4>
                        <ul className="space-y-3 sm:space-y-4">
                            {services.map((item) => (
                                <li key={item.name}>
                                    <Link to={item.path} className="hover:text-white transition-colors text-xs sm:text-sm font-semibold flex items-center gap-2 group">
                                        {item.name}
                                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="lg:col-span-3">
                        <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.3em] mb-6 sm:mb-8">Global Access</h4>
                        <ul className="space-y-4 sm:space-y-6">
                            <li className="flex items-center gap-4">
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                                    <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-400" />
                                </div>
                                <div>
                                    <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-0.5 sm:mb-1">Presence</p>
                                    <a href="https://www.stackfellows.com" target="_blank" className="text-xs sm:text-sm font-bold text-slate-200">stackfellows.com</a>
                                </div>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                                    <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-400" />
                                </div>
                                <div>
                                    <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-0.5 sm:mb-1">Inquiry</p>
                                    <a href="mailto:info@stackfellows.com" className="text-xs sm:text-sm font-bold text-slate-200">info@stackfellows.com</a>
                                </div>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                                    <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-400" />
                                </div>
                                <div>
                                    <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-0.5 sm:mb-1">Talk to us</p>
                                    <span className="text-xs sm:text-sm font-bold text-slate-200">+92 3091499394</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        &copy; {new Date().getFullYear()} Stack Fellows. All Rights Reserved.
                    </p>
                    <div className="flex gap-8">
                        <Link to="/privacy-policy" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms-of-service" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
