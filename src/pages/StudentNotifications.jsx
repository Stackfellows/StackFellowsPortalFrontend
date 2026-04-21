import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Bell, Info, CheckCircle, Calendar, FileText, Award } from 'lucide-react';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

const StudentNotifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNotifications();
    }, []);

    const fetchNotifications = async () => {
        try {
            setLoading(true);
            const res = await api.get('/notifications');
            setNotifications(res.data);
        } catch (error) {
            console.error('Error fetching notifications:', error);
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async (id) => {
        try {
            await api.patch(`/notifications/${id}/read`);
            setNotifications(notifications.map(n => 
                n._id === id ? { ...n, readBy: [...(n.readBy || []), studentId] } : n
            ));
        } catch (error) {
            console.error('Error marking as read:', error);
        }
    };

    const studentId = localStorage.getItem('studentId');

    return (
        <AdminLayout title="Notification Center">
            <div className="max-w-4xl mx-auto pb-20">
                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/20 overflow-hidden">
                    <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm border border-slate-100">
                                <Bell className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-800">Your Inbox</h3>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">System announcements & updates</p>
                            </div>
                        </div>
                        <div className="text-right">
                           <span className="bg-indigo-600 text-white font-bold px-4 py-1.5 rounded-full text-xs tracking-widest">
                               {notifications.filter(n => !n.readBy?.includes(studentId)).length} NEW
                           </span>
                        </div>
                    </div>

                    <div className="divide-y divide-slate-50">
                        {loading ? (
                            <div className="p-20 text-center animate-pulse">
                                <div className="w-16 h-16 bg-slate-100 rounded-full mx-auto mb-6"></div>
                                <div className="h-4 w-48 bg-slate-100 mx-auto rounded-full mb-2"></div>
                                <div className="h-3 w-32 bg-slate-50 mx-auto rounded-full"></div>
                            </div>
                        ) : notifications.length === 0 ? (
                            <div className="p-20 text-center">
                                <CheckCircle className="w-16 h-16 text-emerald-100 mx-auto mb-6" />
                                <h4 className="text-xl font-bold text-slate-800 mb-2">You're all caught up!</h4>
                                <p className="text-slate-400 font-medium">No new notifications at this time.</p>
                            </div>
                        ) : (
                            <AnimatePresence>
                                {notifications.map((notif, index) => {
                                    const isRead = notif.readBy?.includes(studentId);
                                    return (
                                        <motion.div 
                                            key={notif._id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className={cn(
                                                "p-8 transition-all hover:bg-slate-50/30 group relative",
                                                !isRead && "bg-indigo-50/20"
                                            )}
                                        >
                                            {!isRead && (
                                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600"></div>
                                            )}
                                            
                                            <div className="flex gap-6">
                                                <div className={cn(
                                                    "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border",
                                                    notif.type === 'General' ? "bg-blue-50 text-blue-600 border-blue-100" :
                                                    notif.type === 'Assignment' ? "bg-amber-50 text-amber-600 border-amber-100" :
                                                    notif.type === 'Schedule' ? "bg-purple-50 text-purple-600 border-purple-100" :
                                                    "bg-emerald-50 text-emerald-600 border-emerald-100"
                                                )}>
                                                    {notif.type === 'General' && <Info className="w-6 h-6" />}
                                                    {notif.type === 'Assignment' && <FileText className="w-6 h-6" />}
                                                    {notif.type === 'Schedule' && <Calendar className="w-6 h-6" />}
                                                    {notif.type === 'Achievement' && <Award className="w-6 h-6" />}
                                                </div>
                                                
                                                <div className="flex-1">
                                                    <div className="flex justify-between items-start mb-3">
                                                        <div>
                                                           <h4 className={cn(
                                                               "text-lg font-bold tracking-tight mb-0.5 transition-colors",
                                                               isRead ? "text-slate-700" : "text-slate-900 group-hover:text-indigo-600"
                                                           )}>
                                                               {notif.title}
                                                           </h4>
                                                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                              Sent {new Date(notif.createdAt).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
                                                           </p>
                                                        </div>
                                                        {!isRead && (
                                                            <button 
                                                                onClick={() => markAsRead(notif._id)}
                                                                className="text-[9px] font-black bg-white border border-slate-200 text-indigo-600 px-3 py-1 rounded-lg uppercase tracking-widest hover:border-indigo-600 hover:bg-indigo-50 transition-all"
                                                            >
                                                               Mark Read
                                                            </button>
                                                        )}
                                                    </div>
                                                    <p className={cn(
                                                        "text-sm leading-relaxed",
                                                        isRead ? "text-slate-500" : "text-slate-600 font-medium"
                                                    )}>
                                                        {notif.message}
                                                    </p>
                                                    
                                                    <div className="mt-6 flex items-center justify-between">
                                                       <div className="px-3 py-1 bg-slate-100 rounded-lg text-[9px] font-black text-slate-500 uppercase tracking-widest">
                                                          REF: {notif._id.substring(notif._id.length - 8).toUpperCase()}
                                                       </div>
                                                       {isRead && (
                                                            <div className="flex items-center gap-1.5 text-emerald-600">
                                                                <CheckCircle className="w-3.5 h-3.5" />
                                                                <span className="text-[9px] font-black uppercase tracking-widest">Seen</span>
                                                            </div>
                                                       )}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        )}
                    </div>
                    
                    <div className="p-6 bg-slate-900 text-center">
                       <p className="text-[8px] font-black text-slate-500 uppercase tracking-[0.4em]">Official Communication Channel • Stack Fellows Labs</p>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default StudentNotifications;
