import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Menu, X, Bell } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { AnimatePresence, motion } from 'framer-motion';
import api from '../utils/api';

const AdminLayout = ({ children, title }) => {
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const [unreadCount, setUnreadCount] = useState(0);
    const role = localStorage.getItem('role');
    const studentId = localStorage.getItem('studentId');

    useEffect(() => {
        const fetchUnread = async () => {
            try {
                const res = await api.get('/notifications');
                const notifications = res.data;
                if (role === 'student' && studentId) {
                    const unread = notifications.filter(n => !n.readBy?.includes(studentId)).length;
                    setUnreadCount(unread);
                } else if (role === 'admin') {
                    // For admin, maybe show total? or just icon. 
                    // Let's just show icon for admin or no count.
                    setUnreadCount(0);
                }
            } catch (error) {
                console.error('Error fetching unread count:', error);
            }
        };
        fetchUnread();
        const interval = setInterval(fetchUnread, 60000); // Check every minute
        return () => clearInterval(interval);
    }, [role, studentId]);

    return (
        <div className="flex min-h-screen bg-gray-50 relative">
            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsSidebarOpen(false)}
                        className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
                    />
                )}
            </AnimatePresence>

            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

            <main className="flex-1 p-3 sm:p-6 lg:p-8 w-full overflow-x-hidden">
                <header className="flex justify-between items-center mb-6 md:mb-8 bg-white/50 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="p-2 -ml-1 sm:-ml-2 rounded-xl hover:bg-gray-200 lg:hidden text-gray-700 bg-white shadow-sm border border-gray-100"
                        >
                            <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
                        </button>
                        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 truncate max-w-[150px] sm:max-w-none">{title}</h2>
                    </div>
                    <div className="flex items-center gap-2 md:gap-4">
                        <button 
                            onClick={() => navigate(role === 'student' ? '/student/notifications' : '/admin/notifications')}
                            className="relative p-2.5 bg-gray-50 text-gray-500 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-all border border-gray-100 group"
                        >
                            <Bell className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                            {unreadCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                                    {unreadCount}
                                </span>
                            )}
                        </button>
                        <button
                            onClick={handleLogout}
                            className="hidden sm:flex items-center gap-2 px-3 sm:px-4 py-2 bg-red-50 text-red-600 rounded-xl font-medium text-xs sm:text-sm hover:bg-red-100 transition-colors border border-red-100"
                        >
                            <LogOut className="w-4 h-4" />
                            Logout
                        </button>
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-linear-to-r from-purple-600 to-pink-500 flex items-center justify-center text-white font-bold shadow-lg shadow-purple-500/20">
                            A
                        </div>
                    </div>
                </header>
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
