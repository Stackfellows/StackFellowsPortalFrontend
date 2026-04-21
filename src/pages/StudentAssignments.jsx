import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { Search, FileText, Calendar, Upload, CheckCircle, Clock } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';

const StudentAssignments = () => {
    const [assignments, setAssignments] = useState([]);
    const [mySubmissions, setMySubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [selectedAssignment, setSelectedAssignment] = useState(null);
    const [submissionLink, setSubmissionLink] = useState('');

    const studentId = localStorage.getItem('studentId');
    const batchId = localStorage.getItem('batchId');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const isValidBatch = batchId && batchId !== 'null' && batchId !== 'undefined';
            
            const promises = [
                isValidBatch ? api.get(`/assignments?batchId=${batchId}`) : Promise.resolve({ data: [] }),
                api.get(`/submissions?studentId=${studentId}`)
            ];
            
            const [aRes, sRes] = await Promise.all(promises);
            setAssignments(aRes.data);
            setMySubmissions(sRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenSubmit = (assignment) => {
        setSelectedAssignment(assignment);
        setSubmissionLink('');
        setIsModalOpen(true);
    };

    const handleSubmitAssignment = async (e) => {
        e.preventDefault();
        try {
            await api.post('/submissions', {
                assignmentId: selectedAssignment._id,
                studentId,
                submissionLink
            });
            alert('Assignment submitted successfully');
            setIsModalOpen(false);
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Error submitting assignment');
        }
    };

    const isSubmitted = (assignmentId) => {
        return mySubmissions.some(sub => sub.assignmentId?._id === assignmentId);
    };

    const getSubmissionInfo = (assignmentId) => {
        return mySubmissions.find(sub => sub.assignmentId?._id === assignmentId);
    };

    return (
        <div className="flex bg-gray-50 min-h-screen">
            <Sidebar />
            <div className="flex-1 overflow-x-hidden">
                <main className="p-8">
                    <div className="mb-8 flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">My Assignments</h1>
                            <p className="text-gray-500 mt-2">View and submit your course assignments.</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-50">
                            <div className="relative w-full md:w-96">
                                <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                                <Input placeholder="Search assignments..." className="pl-10 h-9" />
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 text-gray-500 text-xs font-medium uppercase tracking-wider">
                                    <tr>
                                        <th className="px-6 py-4">Assignment</th>
                                        <th className="px-6 py-4">Due Date</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {loading ? (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-10 text-center text-gray-500">
                                                <div className="flex flex-col items-center gap-2">
                                                    <Clock className="w-5 h-5 animate-spin text-purple-600" />
                                                    Loading assignments...
                                                </div>
                                            </td>
                                        </tr>
                                    ) : assignments.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-20 text-center">
                                                <div className="max-w-xs mx-auto">
                                                    <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center text-amber-500 mx-auto mb-4">
                                                        <FileText className="w-8 h-8" />
                                                    </div>
                                                    <h3 className="text-lg font-bold text-gray-800 mb-1">No Assignments Found</h3>
                                                    <p className="text-gray-500 text-sm">
                                                        {batchId && batchId !== 'null' 
                                                            ? "Your batch doesn't have any assignments posted yet." 
                                                            : "You haven't been assigned to a batch yet. Please contact administration for activation."}
                                                    </p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : (
                                        assignments.map((assignment) => {
                                            const submitted = isSubmitted(assignment._id);
                                            const subInfo = getSubmissionInfo(assignment._id);
                                            return (
                                                <tr key={assignment._id} className="hover:bg-purple-50/30 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="font-medium text-gray-800">{assignment.title}</div>
                                                        <div className="text-xs text-gray-500 max-w-md truncate">{assignment.description}</div>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-500 flex items-center gap-2">
                                                        <Calendar className="w-4 h-4" />
                                                        {assignment.dueDate ? new Date(assignment.dueDate).toLocaleDateString() : 'No Due Date'}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        {submitted ? (
                                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                                                                <CheckCircle className="w-3.5 h-3.5" /> Submitted
                                                            </span>
                                                        ) : (
                                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                                                                Pending
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        {submitted ? (
                                                            <a
                                                                href={subInfo?.submissionLink}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                className="text-[#6b21a8] hover:text-[#581c87] text-sm font-medium transition-colors"
                                                            >
                                                                View Submission
                                                            </a>
                                                        ) : (
                                                            <Button
                                                                onClick={() => handleOpenSubmit(assignment)}
                                                                className="h-8 px-4 text-xs flex items-center gap-1.5 bg-[#6b21a8] hover:bg-[#581c87] text-white mx-auto md:ml-auto md:mr-0"
                                                            >
                                                                <Upload className="w-3.5 h-3.5" /> Submit
                                                            </Button>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
                        >
                            <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-[#6b21a8] text-white">
                                <h2 className="text-xl font-medium flex items-center gap-2">
                                    <Upload className="w-5 h-5" />
                                    Submit Assignment
                                </h2>
                                <button onClick={() => setIsModalOpen(false)} className="opacity-70 hover:opacity-100 transition-opacity">
                                    &times;
                                </button>
                            </div>
                            <form onSubmit={handleSubmitAssignment} className="p-6 space-y-4">
                                <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                                    <h3 className="font-semibold text-[#6b21a8]">{selectedAssignment?.title}</h3>
                                    <p className="text-sm text-gray-600 mt-1">{selectedAssignment?.description}</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Submission Link (GitHub, Drive, etc) *</label>
                                    <Input
                                        type="url"
                                        value={submissionLink}
                                        onChange={e => setSubmissionLink(e.target.value)}
                                        placeholder="https://..."
                                        required
                                    />
                                </div>

                                <div className="pt-4 flex justify-end gap-3">
                                    <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                                    <Button type="submit" className="bg-[#6b21a8] hover:bg-[#581c87] text-white">Submit Work</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default StudentAssignments;
