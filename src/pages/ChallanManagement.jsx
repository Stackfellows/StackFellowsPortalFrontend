import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { CheckCircle, XCircle, Eye, Trash2, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../utils/api';

const ChallanManagement = () => {
    const [challans, setChallans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchChallans();
    }, []);

    const fetchChallans = async () => {
        try {
            const res = await api.get('/challans');
            setChallans(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            console.log(`Attempting to update challan ${id} to status: ${status}`);
            const res = await api.put(`/challans/${id}/status`, { status });
            setChallans(prev => prev.map(c => c._id === id ? res.data : c));
        } catch (err) {
            console.error('Update status error:', err);
            alert(`Error updating status: ${err.response?.data?.message || err.message}`);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this challan?')) return;
        try {
            await api.delete(`/challans/${id}`);
            setChallans(prev => prev.filter(c => c._id !== id));
        } catch (err) {
            alert('Error deleting challan');
        }
    };

    const filtered = challans.filter(c =>
        c.challanNumber?.toLowerCase().includes(search.toLowerCase()) ||
        c.studentName?.toLowerCase().includes(search.toLowerCase()) ||
        c.courseName?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AdminLayout title="Challan Management">
            <div className="space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                    {[
                        { label: 'Total Challans', value: challans.length, color: 'bg-blue-50 text-blue-700' },
                        { label: 'Paid', value: challans.filter(c => c.status === 'Paid').length, color: 'bg-purple-50 text-green-700' },
                        { label: 'Unpaid', value: challans.filter(c => c.status === 'Unpaid').length, color: 'bg-red-50 text-red-700' },
                    ].map((s, i) => (
                        <div key={i} className={`${s.color} p-4 rounded-2xl text-center`}>
                            <p className="text-3xl font-semibold">{s.value}</p>
                            <p className="text-sm font-medium mt-1">{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6b21a8]/20 text-sm"
                        placeholder="Search by challan no, student, or course..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                {/* Table */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-gray-500 text-xs font-medium uppercase tracking-wider">
                                <tr>
                                    <th className="px-5 py-4">Challan #</th>
                                    <th className="px-5 py-4">Student</th>
                                    <th className="px-5 py-4">Course</th>
                                    <th className="px-5 py-4">Batch</th>
                                    <th className="px-5 py-4">Fee</th>
                                    <th className="px-5 py-4">Deadline</th>
                                    <th className="px-5 py-4">Status</th>
                                    <th className="px-5 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {loading ? (
                                    <tr><td colSpan={8} className="text-center py-10 text-gray-400">Loading...</td></tr>
                                ) : filtered.length === 0 ? (
                                    <tr><td colSpan={8} className="text-center py-10 text-gray-400">No challans found.</td></tr>
                                ) : (
                                    filtered.map(c => (
                                        <motion.tr
                                            key={c._id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="hover:bg-gray-50 transition-colors"
                                        >
                                            <td className="px-5 py-4 font-mono font-medium text-[#6b21a8] text-xs">{c.challanNumber}</td>
                                            <td className="px-5 py-4 font-medium text-gray-800">{c.studentName}</td>
                                            <td className="px-5 py-4 text-gray-600">{c.courseName}</td>
                                            <td className="px-5 py-4 text-gray-500">{c.batchName || 'N/A'}</td>
                                            <td className="px-5 py-4 font-medium text-gray-800">Rs. {c.fee?.toLocaleString()}</td>
                                            <td className="px-5 py-4 text-red-500 text-xs font-medium">{c.paymentDeadline}</td>
                                            <td className="px-5 py-4">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${c.status === 'Paid' ? 'bg-purple-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                                    {c.status}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 text-right space-x-1">
                                                {c.status === 'Unpaid' ? (
                                                    <button
                                                        type="button"
                                                        onClick={() => updateStatus(c._id, 'Paid')}
                                                        title="Mark as Paid"
                                                        className="p-1.5 bg-purple-50 text-green-600 rounded-lg hover:bg-purple-100 transition-colors"
                                                    >
                                                        <CheckCircle className="w-4 h-4" />
                                                    </button>
                                                ) : (
                                                    <button
                                                        type="button"
                                                        onClick={() => updateStatus(c._id, 'Unpaid')}
                                                        title="Mark as Unpaid"
                                                        className="p-1.5 bg-amber-50 text-amber-600 rounded-lg hover:bg-amber-100 transition-colors"
                                                    >
                                                        <XCircle className="w-4 h-4" />
                                                    </button>
                                                )}
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(c._id)}
                                                    className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default ChallanManagement;
