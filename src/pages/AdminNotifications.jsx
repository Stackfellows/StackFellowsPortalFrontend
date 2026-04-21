import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Bell, Send, Trash2, Users, User, Layers, Info } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

const AdminNotifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [batches, setBatches] = useState([]);
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const [formData, setFormData] = useState({
        title: '',
        message: '',
        type: 'General',
        targetType: 'All',
        targetBatch: '',
        targetStudent: ''
    });

    // View Seen List Modal State
    const [viewSeenModal, setViewSeenModal] = useState({
        open: false,
        title: '',
        students: []
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [nRes, bRes, sRes] = await Promise.all([
                api.get('/notifications'),
                api.get('/batches'),
                api.get('/students')
            ]);
            setNotifications(nRes.data);
            setBatches(bRes.data);
            setStudents(sRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        try {
            await api.post('/notifications', formData);
            alert('Notification sent successfully');
            setFormData({
                title: '',
                message: '',
                type: 'General',
                targetType: 'All',
                targetBatch: '',
                targetStudent: ''
            });
            fetchData();
        } catch (error) {
            alert('Error sending notification');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this notification for all students?')) {
            try {
                await api.delete(`/notifications/${id}`);
                fetchData();
            } catch (error) {
                alert('Error deleting notification');
            }
        }
    };

    return (
        <AdminLayout title="System Notifications">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Compose Form */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-8">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                                <Send className="w-6 h-6" />
                            </div>
                            <h2 className="text-xl font-bold text-slate-800">Compose Notice</h2>
                        </div>

                        <form onSubmit={handleSend} className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Notice Title</label>
                                <Input 
                                    placeholder="Announcement Title" 
                                    value={formData.title}
                                    onChange={e => setFormData({...formData, title: e.target.value})}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Message Body</label>
                                <textarea 
                                    className="w-full min-h-[120px] px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all resize-none"
                                    placeholder="Write your announcement details here..."
                                    value={formData.message}
                                    onChange={e => setFormData({...formData, message: e.target.value})}
                                    required
                                ></textarea>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                                    <select 
                                        className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all"
                                        value={formData.type}
                                        onChange={e => setFormData({...formData, type: e.target.value})}
                                    >
                                        <option value="General">General</option>
                                        <option value="Assignment">Assignment</option>
                                        <option value="Schedule">Schedule</option>
                                        <option value="Achievement">Achievement</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Target Audience</label>
                                    <select 
                                        className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all"
                                        value={formData.targetType}
                                        onChange={e => setFormData({...formData, targetType: e.target.value})}
                                    >
                                        <option value="All">Everyone</option>
                                        <option value="Batch">Specific Batch</option>
                                        <option value="Student">Individual Student</option>
                                    </select>
                                </div>
                            </div>

                            {formData.targetType === 'Batch' && (
                                <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Select Batch</label>
                                    <select 
                                        className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all"
                                        value={formData.targetBatch}
                                        onChange={e => setFormData({...formData, targetBatch: e.target.value})}
                                        required
                                    >
                                        <option value="">Select a Batch</option>
                                        {batches.map(b => (
                                            <option key={b._id} value={b._id}>{b.batchName} ({b.courseName})</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            {formData.targetType === 'Student' && (
                                <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Select Student</label>
                                    <select 
                                        className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all"
                                        value={formData.targetStudent}
                                        onChange={e => setFormData({...formData, targetStudent: e.target.value})}
                                        required
                                    >
                                        <option value="">Search Student</option>
                                        {students.map(s => (
                                            <option key={s._id} value={s._id}>{s.studentName} - {s.rollNumber || 'Unassigned'}</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <Button type="submit" className="w-full h-14 bg-[#6b21a8] hover:bg-[#581c87] text-white rounded-2xl flex items-center justify-center gap-3 font-bold uppercase tracking-widest text-[10px]">
                                Blast Notification <Send className="w-4 h-4" />
                            </Button>
                        </form>
                    </div>
                </div>

                {/* Sent List */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-slate-50/50">
                            <div className="flex items-center gap-3">
                                <Bell className="w-5 h-5 text-indigo-600" />
                                <h3 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Sent History</h3>
                            </div>
                            <span className="bg-indigo-100 text-indigo-700 font-bold px-3 py-1 rounded-full text-[10px] tracking-widest">
                                {notifications.length} DISPATCHES
                            </span>
                        </div>

                        <div className="divide-y divide-gray-50 max-h-[800px] overflow-y-auto">
                            {loading ? (
                                <div className="p-12 text-center text-slate-400">Loading history...</div>
                            ) : notifications.length === 0 ? (
                                <div className="p-12 text-center">
                                    <Info className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                                    <p className="text-slate-400 font-medium">No system notifications sent yet.</p>
                                </div>
                            ) : (
                                notifications.map(notif => (
                                    <div key={notif._id} className="p-8 hover:bg-slate-50/50 transition-colors group">
                                        <div className="flex justify-between items-start gap-4 mb-4">
                                            <div className="flex items-start gap-4">
                                                <div className={cn(
                                                    "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                                                    notif.type === 'General' ? "bg-blue-50 text-blue-600" :
                                                    notif.type === 'Assignment' ? "bg-amber-50 text-amber-600" :
                                                    notif.type === 'Schedule' ? "bg-indigo-50 text-indigo-600" :
                                                    "bg-emerald-50 text-emerald-600"
                                                )}>
                                                    <Bell className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-slate-900 text-lg mb-1">{notif.title}</h4>
                                                    <div className="flex flex-wrap items-center gap-3">
                                                        <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                                           {notif.targetType === 'All' && <Users className="w-3 h-3" />}
                                                           {notif.targetType === 'Batch' && <Layers className="w-3 h-3" />}
                                                           {notif.targetType === 'Student' && <User className="w-3 h-3" />}
                                                           Target: {notif.targetType}
                                                        </span>
                                                        <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                                                        <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">
                                                            {new Date(notif.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button 
                                                onClick={() => handleDelete(notif._id)}
                                                className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-red-500 transition-all"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                        <p className="text-slate-600 leading-relaxed text-sm ml-16 line-clamp-2">{notif.message}</p>
                                        
                                           <button 
                                                onClick={() => setViewSeenModal({
                                                    open: true,
                                                    title: notif.title,
                                                    students: notif.readBy || []
                                                })}
                                                className="mt-6 ml-16 flex items-center gap-2 hover:bg-white px-2 py-1 rounded-lg transition-colors"
                                           >
                                               <div className="flex -space-x-2">
                                                  {(notif.readBy || []).slice(0, 3).map((student, i) => (
                                                      <div key={i} className="w-6 h-6 rounded-full bg-linear-to-r from-indigo-500 to-purple-500 border-2 border-white flex items-center justify-center text-[8px] text-white font-bold">
                                                          {student.studentName?.charAt(0) || 'S'}
                                                      </div>
                                                  ))}
                                                  {(notif.readBy || []).length > 3 && (
                                                      <div className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[8px] text-slate-500 font-bold">
                                                          +{(notif.readBy || []).length - 3}
                                                      </div>
                                                  )}
                                               </div>
                                               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                   {notif.readBy?.length || 0} Students Seen
                                               </span>
                                           </button>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* View Seen Modal */}
            <AnimatePresence>
                {viewSeenModal.open && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setViewSeenModal({ ...viewSeenModal, open: false })}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        ></motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl"
                        >
                            <div className="p-6 bg-slate-50 border-b border-gray-100 flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-slate-800 text-sm uppercase tracking-widest">Read Receipts</h3>
                                    <p className="text-[10px] text-slate-400 font-medium truncate max-w-[200px]">{viewSeenModal.title}</p>
                                </div>
                                <button onClick={() => setViewSeenModal({ ...viewSeenModal, open: false })} className="p-2 hover:bg-white rounded-xl text-slate-400 transition-colors">&times;</button>
                            </div>
                            <div className="max-h-[400px] overflow-y-auto p-4 space-y-2">
                                {viewSeenModal.students.length === 0 ? (
                                    <div className="p-8 text-center text-slate-400 text-sm italic">No one has seen this yet.</div>
                                ) : (
                                    viewSeenModal.students.map((student, i) => (
                                        <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-bold">
                                                {student.studentName?.charAt(0)}
                                            </div>
                                            <span className="text-sm font-bold text-slate-700">{student.studentName}</span>
                                            <div className="ml-auto w-2 h-2 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/20"></div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </AdminLayout>
    );
};

export default AdminNotifications;
