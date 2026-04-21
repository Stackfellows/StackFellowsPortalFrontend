import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Plus, Search, FileText, Calendar, Trash2 } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';

const Assignments = () => {
    const [assignments, setAssignments] = useState([]);
    const [batches, setBatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form fields
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [batchId, setBatchId] = useState('');
    const [dueDate, setDueDate] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [aRes, bRes] = await Promise.all([
                api.get('/assignments'),
                api.get('/batches')
            ]);
            setAssignments(aRes.data);
            setBatches(bRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateAssignment = async (e) => {
        e.preventDefault();
        try {
            await api.post('/assignments', {
                title,
                description,
                batchId,
                dueDate
            });
            alert('Assignment created successfully');
            setIsModalOpen(false);
            fetchData();
            // Reset form
            setTitle('');
            setDescription('');
            setBatchId('');
            setDueDate('');
        } catch (error) {
            alert(error.response?.data?.message || 'Error creating assignment');
        }
    };

    const handleDeleteAssignment = async (id) => {
        if (!window.confirm('Are you sure you want to delete this assignment?')) return;
        try {
            await api.delete(`/assignments/${id}`);
            fetchData();
        } catch (error) {
            alert('Failed to delete assignment');
        }
    };

    return (
        <AdminLayout title="Assignment Management">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                        <Input placeholder="Search assignments..." className="pl-10 h-9" />
                    </div>
                    <Button onClick={() => setIsModalOpen(true)} className="h-9 flex items-center gap-2 bg-[#6b21a8] hover:bg-[#581c87] text-white">
                        <Plus className="w-4 h-4" /> New Assignment
                    </Button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-500 text-xs font-medium uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Title</th>
                                <th className="px-6 py-4">Batch</th>
                                <th className="px-6 py-4">Due Date</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-10 text-center text-gray-500">
                                        Loading assignments...
                                    </td>
                                </tr>
                            ) : assignments.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-10 text-center text-gray-500">
                                        No assignments found. Create one.
                                    </td>
                                </tr>
                            ) : (
                                assignments.map((assignment) => (
                                    <tr key={assignment._id} className="hover:bg-purple-50/30 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            {assignment.title}
                                            <div className="text-xs text-gray-400 font-normal">{assignment.description}</div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {assignment.batchId?.batchName || 'Unknown Batch'}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500 flex items-center gap-2">
                                            <Calendar className="w-4 h-4" />
                                            {assignment.dueDate ? new Date(assignment.dueDate).toLocaleDateString() : 'No Due Date'}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => handleDeleteAssignment(assignment._id)}
                                                className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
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
                                    <FileText className="w-5 h-5" />
                                    Create New Assignment
                                </h2>
                                <button onClick={() => setIsModalOpen(false)} className="opacity-70 hover:opacity-100 transition-opacity">
                                    &times;
                                </button>
                            </div>
                            <form onSubmit={handleCreateAssignment} className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                                    <Input
                                        value={title}
                                        onChange={e => setTitle(e.target.value)}
                                        placeholder="e.g., Build a To-Do App"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                    <textarea
                                        value={description}
                                        onChange={e => setDescription(e.target.value)}
                                        className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-[#6b21a8] transition-colors bg-gray-50"
                                        rows="3"
                                        placeholder="Details or instructions..."
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Batch *</label>
                                    <select
                                        className="w-full h-11 px-4 rounded-xl border border-gray-200 outline-none focus:border-[#6b21a8] transition-colors bg-gray-50"
                                        value={batchId}
                                        onChange={e => setBatchId(e.target.value)}
                                        required
                                    >
                                        <option value="">Select Batch</option>
                                        {batches.map(b => (
                                            <option key={b._id} value={b._id}>{b.batchName}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Due Date *</label>
                                    <Input
                                        type="date"
                                        value={dueDate}
                                        onChange={e => setDueDate(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="pt-4 flex justify-end gap-3">
                                    <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                                    <Button type="submit" className="bg-[#6b21a8] hover:bg-[#581c87] text-white">Create</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </AdminLayout>
    );
};

export default Assignments;
