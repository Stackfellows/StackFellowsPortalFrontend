import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Search, Filter, ExternalLink, CheckCircle, Clock, MessageSquare, Award, User, BookOpen } from 'lucide-react';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';
import Button from '../components/Button';
import Input from '../components/Input';

const AdminSubmissions = () => {
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [gradingModal, setGradingModal] = useState(null); // stores submission object being graded
    const [gradeForm, setGradeForm] = useState({ grade: '', feedback: '' });

    useEffect(() => {
        fetchSubmissions();
    }, []);

    const fetchSubmissions = async () => {
        try {
            setLoading(true);
            const response = await api.get('/submissions');
            setSubmissions(response.data);
        } catch (error) {
            console.error('Error fetching submissions:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenGradingModal = (submission) => {
        setGradingModal(submission);
        setGradeForm({
            grade: submission.grade || '',
            feedback: submission.feedback || ''
        });
    };

    const handleGradeSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/submissions/${gradingModal._id}`, gradeForm);
            alert('Submission graded successfully!');
            setGradingModal(null);
            fetchSubmissions();
        } catch (error) {
            alert('Error grading submission: ' + (error.response?.data?.message || error.message));
        }
    };

    const filteredSubmissions = submissions.filter(s => {
        const matchesSearch = 
            s.studentId?.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.assignmentId?.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (s.studentId?.rollNumber && s.studentId.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()));
        
        const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <AdminLayout title="Assignment Submissions">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Header Controls */}
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50/50">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                            placeholder="Search by student or assignment..."
                            className="pl-10 h-10 ring-0 focus:ring-0 border-gray-200"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <Filter className="text-gray-400 w-4 h-4" />
                        <select
                            className="h-10 px-4 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-purple-500 outline-none bg-white font-medium"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="Submitted">Pending Review</option>
                            <option value="Graded">Graded</option>
                            <option value="Late">Late</option>
                        </select>
                    </div>
                </div>

                {/* Submissions Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50/50 text-gray-500 text-[10px] font-bold uppercase tracking-widest border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4">Student</th>
                                <th className="px-6 py-4">Assignment</th>
                                <th className="px-6 py-4">Submitted At</th>
                                <th className="px-6 py-4">Link</th>
                                <th className="px-6 py-4">Grade</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                <tr><td colSpan="6" className="px-6 py-10 text-center text-gray-400">Loading submissions...</td></tr>
                            ) : filteredSubmissions.length === 0 ? (
                                <tr><td colSpan="6" className="px-6 py-10 text-center text-gray-400">No submissions found matching filters.</td></tr>
                            ) : (
                                filteredSubmissions.map((sub) => (
                                    <tr key={sub._id} className="hover:bg-purple-50/30 transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs">
                                                    {sub.studentId?.studentName.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-gray-800">{sub.studentId?.studentName}</p>
                                                    <p className="text-[10px] text-gray-500">{sub.studentId?.rollNumber}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="text-xs font-semibold text-gray-700">{sub.assignmentId?.title}</p>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                                <Clock className="w-3.5 h-3.5" />
                                                {new Date(sub.createdAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <a 
                                                href={sub.submissionLink} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-[10px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-2.5 py-1 rounded-lg transition-colors"
                                            >
                                                View Work <ExternalLink className="w-3 h-3" />
                                            </a>
                                        </td>
                                        <td className="px-6 py-5">
                                            {sub.status === 'Graded' ? (
                                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-lg">
                                                    <Award className="w-3 h-3" /> {sub.grade}
                                                </span>
                                            ) : (
                                                <span className="text-[10px] font-bold text-amber-500 bg-amber-50 px-2.5 py-1 rounded-lg lowercase tracking-widest">
                                                    Pending
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <button 
                                                onClick={() => handleOpenGradingModal(sub)}
                                                className="bg-white border border-gray-200 text-gray-700 hover:bg-slate-900 hover:text-white px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all shadow-sm"
                                            >
                                                {sub.status === 'Graded' ? 'Edit Grade' : 'Grade Now'}
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Grading Modal */}
            <AnimatePresence>
                {gradingModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm">
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden border border-white/20"
                        >
                            <div className="bg-slate-950 p-8 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600 opacity-20 blur-3xl"></div>
                                <div className="relative z-10">
                                    <h2 className="text-2xl font-bold tracking-tight mb-2">Review Submission</h2>
                                    <p className="text-slate-400 text-sm font-medium">Grading work for {gradingModal.studentId?.studentName}</p>
                                </div>
                            </div>

                            <form onSubmit={handleGradeSubmit} className="p-8 space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Assignment</p>
                                        <p className="text-xs font-bold text-gray-800 truncate">{gradingModal.assignmentId?.title}</p>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Roll Number</p>
                                        <p className="text-xs font-bold text-gray-800">{gradingModal.studentId?.rollNumber}</p>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Grade / Marks (0-100)</label>
                                    <div className="relative">
                                        <Award className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-500" />
                                        <Input
                                            type="text"
                                            placeholder="e.g. 95/100 or A+"
                                            className="pl-12 h-14 rounded-2xl border-gray-100 ring-0 bg-gray-50"
                                            value={gradeForm.grade}
                                            onChange={(e) => setGradeForm({ ...gradeForm, grade: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Feedback for Student</label>
                                    <div className="relative">
                                        <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-indigo-500 mt-1" />
                                        <textarea
                                            placeholder="Excellent work on the UI..."
                                            className="w-full min-h-[120px] pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-3xl text-sm font-medium text-gray-800 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500/20 transition-all"
                                            value={gradeForm.feedback}
                                            onChange={(e) => setGradeForm({ ...gradeForm, feedback: e.target.value })}
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 pt-2">
                                    <button 
                                        type="button"
                                        onClick={() => setGradingModal(null)}
                                        className="flex-1 h-14 bg-gray-100 text-gray-600 rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit"
                                        className="flex-[2] h-14 bg-slate-950 text-white rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-slate-900/10"
                                    >
                                        Save Results
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </AdminLayout>
    );
};

export default AdminSubmissions;
