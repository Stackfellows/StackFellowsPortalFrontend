import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck, UserCircle, Layout } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';
import api from '../utils/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const role = searchParams.get('role') || 'student'; // Default to student if not specified

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            let response;
            if (role === 'admin') {
                response = await api.post('/auth/admin-login', { email, password });
                const { data } = response;
                localStorage.setItem('token', data.token);
                localStorage.setItem('isAdmin', 'true');
                localStorage.setItem('role', 'admin');
                navigate('/admin/dashboard');
            } else {
                response = await api.post('/auth/student-login', { cnic: email, password });
                const { data } = response;
                localStorage.setItem('token', data.token);
                localStorage.setItem('role', 'student');
                localStorage.setItem('studentId', data.studentId);
                localStorage.setItem('studentName', data.studentName);
                localStorage.setItem('batchId', data.batchId);
                navigate('/student/dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid credentials or connection error.');
        }
    };

    return (
        <div className="min-h-screen relative flex items-center justify-center p-6 overflow-hidden bg-gray-900">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-600/20 rounded-full blur-[120px]"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px]"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 max-w-5xl w-full grid lg:grid-cols-2 bg-white/5 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden"
            >
                {/* Left Side: Branding & Info */}
                <div className="hidden lg:flex flex-col justify-between p-12 bg-linear-to-br from-purple-600/20 to-pink-600/20 border-r border-white/10">
                    <div>
                        <Link to="/" className="flex items-center gap-3 mb-10 sm:mb-12">
                            <div className="bg-white p-2 rounded-xl shadow-lg">
                                <img src="/stack-svg.png" alt="Logo" className="h-6 sm:h-8 w-auto" />
                            </div>
                            <span className="text-white font-black tracking-tighter text-lg sm:text-xl">STACK FELLOWS</span>
                        </Link>

                        <div className="space-y-8 mt-20">
                            <div className="space-y-2">
                                <span className="text-purple-400 text-xs font-bold uppercase tracking-[0.3em]">Welcome Back</span>
                                <h1 className="text-4xl font-black text-white leading-tight">
                                    {role === 'admin' ? 'Administrative' : 'Student'} <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Access Portal</span>
                                </h1>
                            </div>
                            <p className="text-white/60 text-lg leading-relaxed max-w-xs">
                                Manage your journey and stay updated with your progress.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-white/40 text-sm">
                            <ShieldCheck className="w-5 h-5 text-purple-500" />
                            Secure End-to-End Encryption
                        </div>
                    </div>
                </div>

                {/* Right Side: Login Form */}
                <div className="p-8 lg:p-12 bg-white flex flex-col justify-center">
                    <div className="lg:hidden flex justify-center mb-8">
                        <img src="/stack-svg.png" alt="Logo" className="h-12 w-auto" />
                    </div>

                    <div className="mb-6 lg:mb-10 text-center lg:text-left">
                        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">
                            {role === 'admin' ? 'Admin Sign In' : 'Student Login'}
                        </h2>
                        <p className="text-gray-500 text-sm font-medium">Enter your credentials to continue</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <AnimatePresence mode="wait">
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="bg-red-50 text-red-600 p-4 rounded-xl text-xs font-bold border border-red-100 flex items-center gap-3"
                                >
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse"></div>
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Identity Number / CNIC</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-purple-600 transition-colors" />
                                    <input
                                        type="text"
                                        placeholder="00000-0000000-0"
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-purple-600 focus:ring-4 focus:ring-purple-600/5 outline-none transition-all font-medium text-gray-900"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Secure Password</label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-purple-600 transition-colors" />
                                    <input
                                        type="password"
                                        placeholder="••••••••••••"
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:bg-white focus:border-purple-600 focus:ring-4 focus:ring-purple-600/5 outline-none transition-all font-medium text-gray-900"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between py-2">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500" />
                                <span className="text-xs font-bold text-gray-500 group-hover:text-gray-700 transition-colors uppercase tracking-wider">Keep me signed in</span>
                            </label>
                            <button type="button" className="text-xs font-black text-purple-600 hover:text-purple-700 uppercase tracking-wider">Forgot?</button>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-5 bg-gray-900 hover:bg-black text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-gray-900/20 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3"
                        >
                            Authorize Access <ArrowRight className="w-4 h-4" />
                        </button>

                        <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest pt-4">
                            By continuing, you agree to our Terms of Service.
                        </p>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
