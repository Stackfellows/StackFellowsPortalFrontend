import React, { useState, useEffect, useRef } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Download, Users, BookOpen, TrendingUp, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../utils/api';

const Reports = () => {
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [challans, setChallans] = useState([]);
    const [loading, setLoading] = useState(true);
    const reportRef = useRef();

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const [s, c, ch] = await Promise.all([
                    api.get('/students'),
                    api.get('/courses'),
                    api.get('/challans'),
                ]);
                setStudents(s.data);
                setCourses(c.data);
                setChallans(ch.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAll();
    }, []);

    const handleExportPDF = async () => {
        try {
            const { default: jsPDF } = await import('jspdf');
            const { default: html2canvas } = await import('html2canvas');
            const canvas = await html2canvas(reportRef.current, { scale: 2, backgroundColor: '#ffffff' });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Stack-Fellows-Report-${new Date().toISOString().split('T')[0]}.pdf`);
        } catch (err) {
            alert('PDF error: ' + err.message);
        }
    };

    // Batch-wise count
    const batchStats = {};
    students.forEach(s => {
        const key = s.batchName || 'No Batch';
        batchStats[key] = (batchStats[key] || 0) + 1;
    });

    // Course-wise count
    const courseStats = {};
    students.forEach(s => {
        const key = s.courseSelection || 'Unassigned';
        courseStats[key] = (courseStats[key] || 0) + 1;
    });

    // Monthly enrollment (last 6 months)
    const monthlyStats = {};
    students.forEach(s => {
        const date = new Date(s.createdAt);
        const key = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
        monthlyStats[key] = (monthlyStats[key] || 0) + 1;
    });
    const monthlyEntries = Object.entries(monthlyStats).slice(-6);
    const maxMonthly = Math.max(...monthlyEntries.map(([,v]) => v), 1);

    const totalFeeCollected = challans
        .filter(c => c.status === 'Paid')
        .reduce((sum, c) => sum + (c.fee || 0), 0);

    const totalFeePending = challans
        .filter(c => c.status === 'Unpaid')
        .reduce((sum, c) => sum + (c.fee || 0), 0);

    return (
        <AdminLayout title="Reports & Analytics">
            <div className="space-y-6">
                <div className="flex justify-end">
                    <button
                        onClick={handleExportPDF}
                        className="flex items-center gap-2 bg-[#6b21a8] hover:bg-[#581c87] text-white px-5 py-2.5 rounded-xl font-medium text-sm transition-colors"
                    >
                        <Download className="w-4 h-4" /> Export PDF Report
                    </button>
                </div>

                <div ref={reportRef} className="space-y-6 bg-gray-50 p-4 rounded-3xl">
                    {/* Header on PDF */}
                    <div className="bg-[#6b21a8] text-white p-6 rounded-2xl">
                        <h2 className="text-xl font-semibold">Stack Fellows — System Report</h2>
                        <p className="text-white/70 text-sm mt-1">Generated: {new Date().toLocaleDateString('en-PK')}</p>
                    </div>

                    {/* Summary cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { label: 'Total Students', value: students.length, icon: Users, color: 'bg-blue-50 text-blue-700' },
                            { label: 'Total Courses', value: courses.length, icon: BookOpen, color: 'bg-purple-50 text-purple-700' },
                            { label: 'Fee Collected', value: `Rs. ${totalFeeCollected.toLocaleString()}`, icon: TrendingUp, color: 'bg-purple-50 text-green-700' },
                            { label: 'Fee Pending', value: `Rs. ${totalFeePending.toLocaleString()}`, icon: FileText, color: 'bg-red-50 text-red-700' },
                        ].map((s, i) => (
                            <div key={i} className={`${s.color} p-5 rounded-2xl`}>
                                <s.icon className="w-5 h-5 mb-2 opacity-70" />
                                <p className="text-sm font-medium">{s.label}</p>
                                <p className="text-2xl font-semibold mt-1">{s.value}</p>
                            </div>
                        ))}
                    </div>

                    {/* Monthly enrollment chart */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100">
                        <h3 className="text-lg font-medium text-gray-800 mb-6">Monthly Enrollments</h3>
                        {monthlyEntries.length === 0 ? (
                            <p className="text-gray-400 text-center py-8">No data yet.</p>
                        ) : (
                            <div className="flex items-end gap-4 h-40">
                                {monthlyEntries.map(([month, count], i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                        <span className="text-xs font-medium text-gray-600">{count}</span>
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${(count / maxMonthly) * 100}%` }}
                                            className="w-full bg-[#6b21a8] rounded-t-lg min-h-[4px]"
                                        />
                                        <span className="text-xs text-gray-400 font-medium">{month}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Course-wise table */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100">
                        <h3 className="text-lg font-medium text-gray-800 mb-4">Course-Wise Enrollment</h3>
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-500 text-xs font-medium uppercase tracking-wider">
                                <tr>
                                    <th className="px-4 py-3 text-left">Course</th>
                                    <th className="px-4 py-3 text-center">Students</th>
                                    <th className="px-4 py-3 text-center">% of Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {Object.entries(courseStats).map(([course, count], i) => (
                                    <tr key={i}>
                                        <td className="px-4 py-3 font-medium text-gray-700">{course}</td>
                                        <td className="px-4 py-3 text-center font-medium">{count}</td>
                                        <td className="px-4 py-3 text-center text-gray-500">
                                            {Math.round((count / students.length) * 100)}%
                                        </td>
                                    </tr>
                                ))}
                                {Object.keys(courseStats).length === 0 && (
                                    <tr><td colSpan={3} className="text-center text-gray-400 py-6">No enrollments yet.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Batch-wise table */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100">
                        <h3 className="text-lg font-medium text-gray-800 mb-4">Batch-Wise Enrollment</h3>
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-500 text-xs font-medium uppercase tracking-wider">
                                <tr>
                                    <th className="px-4 py-3 text-left">Batch</th>
                                    <th className="px-4 py-3 text-center">Students</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {Object.entries(batchStats).map(([batch, count], i) => (
                                    <tr key={i}>
                                        <td className="px-4 py-3 font-medium text-gray-700">{batch}</td>
                                        <td className="px-4 py-3 text-center font-medium">{count}</td>
                                    </tr>
                                ))}
                                {Object.keys(batchStats).length === 0 && (
                                    <tr><td colSpan={2} className="text-center text-gray-400 py-6">No batch data yet.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Reports;
