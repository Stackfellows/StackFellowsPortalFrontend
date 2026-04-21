import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout'; // Reusing the layout for consistency
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, CalendarCheck, FileText, CheckCircle, Clock, Star, Send, MessageSquare } from 'lucide-react';
import api from '../utils/api';
import { Link, useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';

const StudentDashboard = () => {
    const navigate = useNavigate();
    const studentName = localStorage.getItem('studentName') || 'Student';
    const studentId = localStorage.getItem('studentId');
    const batchId = localStorage.getItem('batchId');

    const [stats, setStats] = useState({
        totalAssignments: 0,
        completedAssignments: 0,
        attendanceRate: 0,
        totalClasses: 0
    });

    const [recentNotifications, setRecentNotifications] = useState([]);

    const [reviewForm, setReviewForm] = useState({
        content: '',
        rating: 5
    });
    const [reviewSubmitting, setReviewSubmitting] = useState(false);
    const [reviewSuccess, setReviewSuccess] = useState(false);

    const [loading, setLoading] = useState(true);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const isValidBatch = batchId && batchId !== 'null' && batchId !== 'undefined';
            
            const promises = [
                isValidBatch ? api.get(`/assignments?batchId=${batchId}`) : Promise.resolve({ data: [] }),
                api.get(`/submissions?studentId=${studentId}`),
                api.get(`/students/${studentId}`),
                api.get('/notifications')
            ];

            const [aRes, sRes, profileRes, nRes] = await Promise.all(promises);
            
            const assignments = aRes.data || [];
            const submissions = sRes.data || [];
            const student = profileRes.data || {};
            const notifications = (nRes.data || []).slice(0, 3); // Latest 3
            
            const attendanceData = student.attendance || [];
            const presentCount = attendanceData.filter(s => s.status === 'Present' || s.status === 'Late').length;
            const totalClasses = attendanceData.length;
            const attendanceRate = totalClasses > 0 ? Math.round((presentCount / totalClasses) * 100) : 0;

            setStats({
                totalAssignments: assignments.length,
                completedAssignments: submissions.length,
                attendanceRate,
                totalClasses
            });
            setRecentNotifications(notifications);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async (id) => {
        try {
            await api.patch(`/notifications/${id}/read`);
            setRecentNotifications(recentNotifications.map(n => 
                n._id === id ? { ...n, readBy: [...(n.readBy || []), studentId] } : n
            ));
        } catch (error) {
            console.error('Error marking as read:', error);
        }
    };

    useEffect(() => {
        if (!studentId || studentId === 'null' || studentId === 'undefined') {
            setLoading(false);
            return;
        }
        fetchDashboardData();
    }, []);

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        setReviewSubmitting(true);
        try {
            await api.post('/reviews', reviewForm);
            setReviewSuccess(true);
            setReviewForm({ content: '', rating: 5 });
            setTimeout(() => setReviewSuccess(false), 5000);
        } catch (error) {
            console.error('Error submitting review:', error);
            alert('Failed to submit review');
        } finally {
            setReviewSubmitting(false);
        }
    };


    return (
        <AdminLayout title={`Welcome, ${studentName}`}>
            {loading ? (
                <div className="flex items-center gap-2 text-gray-500 py-10">
                    <Clock className="w-5 h-5 animate-spin text-indigo-600" />
                    <span className="font-bold uppercase tracking-widest text-[10px]">Syncing your academic record...</span>
                </div>
            ) : (
                <div className="space-y-8 sm:space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Assignments Stat */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between group hover:shadow-md transition-shadow"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                    <FileText className="w-6 h-6" />
                                </div>
                                <Link to="/student/assignments" className="text-xs font-bold text-purple-600 hover:text-purple-800 uppercase tracking-widest">View All</Link>
                            </div>
                            <div>
                                <h3 className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Assignments Progress</h3>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <span className="text-3xl font-bold text-gray-900 leading-none">{stats.completedAssignments}</span>
                                    <span className="text-gray-400 font-medium text-sm">/ {stats.totalAssignments} COMPLETED</span>
                                </div>
                                <div className="w-full h-2 bg-gray-100 rounded-full mt-4 overflow-hidden">
                                    <div
                                        className="h-full bg-linear-to-r from-purple-500 to-indigo-500 rounded-full"
                                        style={{ width: `${stats.totalAssignments > 0 ? (stats.completedAssignments / stats.totalAssignments) * 100 : 0}%` }}
                                    ></div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Attendance Stat */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between group hover:shadow-md transition-shadow"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                                    <CalendarCheck className="w-6 h-6" />
                                </div>
                                <Link to="/student/attendance" className="text-xs font-bold text-green-600 hover:text-green-800 uppercase tracking-widest">Details</Link>
                            </div>
                            <div>
                                <h3 className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Attendance Rate</h3>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <span className="text-3xl font-bold text-gray-900 leading-none">{stats.attendanceRate}%</span>
                                </div>
                                <div className="w-full h-2 bg-gray-100 rounded-full mt-4 overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${stats.attendanceRate >= 80 ? 'bg-green-500' : stats.attendanceRate >= 60 ? 'bg-amber-500' : 'bg-red-500'}`}
                                        style={{ width: `${stats.attendanceRate}%` }}
                                    ></div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Batch Status Card */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-linear-to-br from-indigo-600 to-purple-700 p-6 rounded-2xl shadow-xl flex flex-col justify-between text-white relative overflow-hidden"
                        >
                            <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
                                <BookOpen className="w-32 h-32" />
                            </div>
                            <div>
                                <h3 className="font-bold text-indigo-200 uppercase tracking-widest text-[10px]">Enrollment Status</h3>
                                <div className="mt-3 text-2xl font-bold flex items-center gap-2">
                                    <CheckCircle className="w-6 h-6 text-green-400" />
                                    Active Student
                                </div>
                            </div>
                            <div className="mt-6 pt-4 border-t border-white/10">
                                <p className="text-xs font-medium text-indigo-100 leading-relaxed italic">Keep pushing forward. Your consistency defines your success at Stack Fellows.</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* NEW: RECENT ANNOUNCEMENTS */}
                    {recentNotifications.length > 0 && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
                                    <Bell className="w-4 h-4 text-indigo-600" /> Recent Announcements
                                </h3>
                                <Link to="/student/notifications" className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline">View Notification Center</Link>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {recentNotifications.map((notif, idx) => (
                                    <motion.div 
                                        key={notif._id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex gap-4 items-start group hover:border-indigo-100 transition-all cursor-pointer"
                                        onClick={() => navigate('/student/notifications')}
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-indigo-600 shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                            <Bell className="w-5 h-5" />
                                        </div>
                                        <div className="overflow-hidden flex-1">
                                            <div className="flex justify-between items-start">
                                                <h4 className="font-bold text-slate-800 text-sm truncate mb-1">{notif.title}</h4>
                                                {!notif.readBy?.includes(studentId) && (
                                                    <button 
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            markAsRead(notif._id);
                                                        }}
                                                        className="text-[8px] font-black p-1 text-indigo-600 hover:bg-indigo-50 rounded uppercase tracking-widest"
                                                    >
                                                        Mark Read
                                                    </button>
                                                )}
                                            </div>
                                            <p className="text-xs text-slate-500 line-clamp-1">{notif.message}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* REVIEW SUBMISSION SECTION */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-100 border border-gray-100 overflow-hidden"
                    >
                        <div className="flex flex-col lg:flex-row">
                            <div className="lg:w-1/3 bg-linear-to-br from-indigo-600 to-purple-800 p-8 sm:p-12 text-white flex flex-col justify-between">
                                <div>
                                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-md">
                                        <MessageSquare className="w-7 h-7 text-indigo-200" />
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl font-black mb-6 leading-tight tracking-tight">SHARE YOUR <br /><span className="text-indigo-300">STORY.</span></h3>
                                    <p className="text-indigo-100 text-sm font-medium leading-relaxed opacity-80">
                                        Your feedback drives our mission. Tell us How Stack Fellows transformed your career path.
                                    </p>
                                </div>
                                <div className="mt-12">
                                    <div className="flex gap-1 mb-3">
                                        {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                                    </div>
                                    <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-[0.3em]">Become a Star Alumni</p>
                                </div>
                            </div>

                            <div className="lg:w-2/3 p-8 sm:p-12">
                                {reviewSuccess ? (
                                    <div className="h-full flex flex-col items-center justify-center text-center py-10">
                                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-green-100/50">
                                            <CheckCircle className="w-10 h-10" />
                                        </div>
                                        <h3 className="text-2xl font-black text-gray-900 mb-2">Review Received!</h3>
                                        <p className="text-gray-500 font-medium max-w-xs mx-auto">Thank you for sharing your experience. We'll feature the best stories on our showcase!</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleReviewSubmit} className="space-y-8">
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Satisfaction Level</label>
                                            <div className="flex gap-3">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button
                                                        key={star}
                                                        type="button"
                                                        onClick={() => setReviewForm(prev => ({ ...prev, rating: star }))}
                                                        className="transition-all hover:scale-125 active:scale-90"
                                                    >
                                                        <Star 
                                                            className={`w-8 h-8 sm:w-10 sm:h-10 ${star <= reviewForm.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-100'}`} 
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Your Detailed Feedback</label>
                                            <textarea
                                                required
                                                placeholder="Describe your journey, the mentorship, and your results..."
                                                className="w-full min-h-[180px] p-6 bg-slate-50 border border-slate-100 rounded-3xl text-sm font-medium text-gray-700 outline-none focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 transition-all resize-none"
                                                value={reviewForm.content}
                                                onChange={(e) => setReviewForm(prev => ({ ...prev, content: e.target.value }))}
                                            ></textarea>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={reviewSubmitting}
                                            className="w-full h-16 bg-slate-950 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-4 hover:bg-indigo-600 transition-all shadow-2xl shadow-slate-900/20 active:translate-y-1"
                                        >
                                            {reviewSubmitting ? 'Transmitting Data...' : <><Send className="w-5 h-5 mb-0.5" /> Submit to Showcase</>}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AdminLayout>
    );
};

export default StudentDashboard;
