import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Plus, Search, Layers, Calendar, Clock, Trash2 } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';

const BatchManagement = () => {
    const [batches, setBatches] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form fields
    const [batchName, setBatchName] = useState('');
    const [courseId, setCourseId] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [schedule, setSchedule] = useState('Saturday & Sunday');
    const [numberOfClasses, setNumberOfClasses] = useState(4);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [bRes, cRes] = await Promise.all([
                api.get('/batches'),
                api.get('/courses')
            ]);
            setBatches(bRes.data);
            setCourses(cRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateBatch = async (e) => {
        e.preventDefault();
        try {
            await api.post('/batches', {
                batchName,
                courseId,
                startDate,
                endDate,
                schedule,
                numberOfClasses: Number(numberOfClasses)
            });
            alert('Batch created successfully');
            setIsModalOpen(false);
            fetchData();
            // Reset form
            setBatchName('');
            setCourseId('');
            setStartDate('');
            setEndDate('');
            setNumberOfClasses(4);
        } catch (error) {
            alert(error.response?.data?.message || 'Error creating batch');
        }
    };

    const handleDeleteBatch = async (id) => {
        if (window.confirm('Are you sure you want to delete this batch? All students must be reassigned manually.')) {
            try {
                await api.delete(`/batches/${id}`);
                setBatches(batches.filter(b => b._id !== id));
            } catch (error) {
                alert('Error deleting batch');
            }
        }
    };

    return (
        <AdminLayout title="Batch Management">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                        <Input placeholder="Search batches..." className="pl-10 h-9" />
                    </div>
                    <Button onClick={() => setIsModalOpen(true)} className="h-9 flex items-center gap-2 bg-[#6b21a8] hover:bg-[#581c87] text-white">
                        <Plus className="w-4 h-4" /> New Batch
                    </Button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-500 text-xs font-medium uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Batch Name</th>
                                <th className="px-6 py-4">Course</th>
                                <th className="px-6 py-4">Dates</th>
                                <th className="px-6 py-4">Schedule</th>
                                <th className="px-6 py-4">Classes</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {batches.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center text-gray-500">
                                        No batches found. Create one.
                                    </td>
                                </tr>
                            ) : (
                                batches.map((batch) => (
                                    <tr key={batch._id} className="hover:bg-purple-50/30 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            {batch.batchName}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {batch.courseName}
                                        </td>
                                        <td className="px-6 py-4 text-xs text-gray-500 space-y-1">
                                            <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {batch.startDate}</div>
                                            <div className="flex items-center gap-1 text-red-500"><Calendar className="w-3 h-3" /> {batch.endDate}</div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {batch.schedule}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="bg-purple-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">{batch.numberOfClasses} Classes</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => handleDeleteBatch(batch._id)}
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
                                    <Layers className="w-5 h-5" />
                                    Create New Batch
                                </h2>
                                <button onClick={() => setIsModalOpen(false)} className="opacity-70 hover:opacity-100 transition-opacity">
                                    &times;
                                </button>
                            </div>
                            <form onSubmit={handleCreateBatch} className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Batch Name *</label>
                                    <Input
                                        value={batchName}
                                        onChange={e => setBatchName(e.target.value)}
                                        placeholder="e.g., MERN-01"
                                        required
                                    />
                                    <p className="text-xs text-gray-400 mt-1">Avoid spaces if possible. This determines the Roll Number prefix (e.g., MERN01-001).</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Course *</label>
                                    <select
                                        className="w-full h-11 px-4 rounded-xl border border-gray-200 outline-none focus:border-[#6b21a8] transition-colors bg-gray-50"
                                        value={courseId}
                                        onChange={e => setCourseId(e.target.value)}
                                        required
                                    >
                                        <option value="">Select Course</option>
                                        {courses.map(c => (
                                            <option key={c._id} value={c._id}>{c.title}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
                                        <Input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">End Date *</label>
                                        <Input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} required />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Schedule *</label>
                                        <Input value={schedule} onChange={e => setSchedule(e.target.value)} placeholder="e.g. Saturday & Sunday" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Number of Classes *</label>
                                        <Input type="number" min="1" max="100" value={numberOfClasses} onChange={e => setNumberOfClasses(e.target.value)} required />
                                    </div>
                                </div>

                                <div className="pt-4 flex justify-end gap-3">
                                    <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                                    <Button type="submit" className="bg-[#6b21a8] hover:bg-[#581c87] text-white">Create Batch</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </AdminLayout>
    );
};

export default BatchManagement;
